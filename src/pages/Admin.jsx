import { useEffect, useState } from "react";
import { FaArrowLeft, FaCheck, FaEdit, FaLock, FaPlus, FaSignOutAlt, FaTrash } from "react-icons/fa";
import { apiRequest } from "../utils/api.js";
import "../styles/admin.css";

const blankItem = { name: "", category: "", description: "", price: "", veg: false, image: "", signature: false, sample: false };

async function adminRequest(path, password, options = {}) {
  return apiRequest(path, {
    ...options,
    headers: { Authorization: `Bearer ${password}`, ...(options.headers || {}) },
  });
}

export default function Admin() {
  const [password, setPassword] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [items, setItems] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [tab, setTab] = useState("menu");
  const [editingId, setEditingId] = useState(null);
  const [itemForm, setItemForm] = useState(blankItem);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const loadDashboard = async (secret) => {
    const [menu, inbox] = await Promise.all([
      adminRequest("/admin/menu", secret),
      adminRequest("/admin/enquiries", secret),
    ]);
    setItems(menu.items);
    setEnquiries(inbox.enquiries);
  };

  const signIn = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await loadDashboard(inputPassword);
      setPassword(inputPassword);
      setInputPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const refresh = async () => {
    setError("");
    try {
      await loadDashboard(password);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (password) refresh();
    // Refresh is intentionally triggered only when the in-memory admin session changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [password]);

  const updateItemField = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setItemForm((current) => ({ ...current, [key]: value }));
  };

  const resetEditor = () => {
    setEditingId(null);
    setItemForm(blankItem);
  };

  const saveItem = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const payload = { ...itemForm, price: itemForm.price === "" ? null : Number(itemForm.price) };
      const result = await adminRequest(editingId ? `/admin/menu/${editingId}` : "/admin/menu", password, {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      setNotice(editingId ? "Menu item updated." : "Menu item added.");
      resetEditor();
      await refresh();
      if (result.item) setItems((current) => current.some((item) => item.id === result.item.id) ? current : [...current, result.item]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setItemForm({ ...item, price: item.price ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteItem = async (item) => {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    setError("");
    setNotice("");
    try {
      await adminRequest(`/admin/menu/${item.id}`, password, { method: "DELETE" });
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      if (editingId === item.id) resetEditor();
      setNotice("Menu item deleted.");
    } catch (err) {
      setError(err.message);
    }
  };

  const updateStatus = async (enquiry, status) => {
    setError("");
    try {
      await adminRequest(`/admin/enquiries/${enquiry.id}`, password, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setEnquiries((current) => current.map((entry) => entry.id === enquiry.id ? { ...entry, status } : entry));
    } catch (err) {
      setError(err.message);
    }
  };

  if (!password) {
    return (
      <main className="admin-shell admin-login">
        <form className="admin-login__card" onSubmit={signIn}>
          <a className="admin-back" href="/"><FaArrowLeft /> View restaurant site</a>
          <div className="admin-mark"><FaLock /></div>
          <p className="eyebrow">HOTEL FOOD INN</p>
          <h1>Staff dashboard</h1>
          <p className="admin-muted">Sign in with the admin password configured on the backend.</p>
          <label className="admin-label" htmlFor="admin-password">Admin password</label>
          <input id="admin-password" className="admin-input" type="password" autoComplete="current-password" value={inputPassword} onChange={(event) => setInputPassword(event.target.value)} required />
          {error && <p className="admin-error" role="alert">{error}</p>}
          <button className="admin-button admin-button--primary" type="submit" disabled={busy}>{busy ? "Checking…" : "Sign in"}</button>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div><a className="admin-back" href="/"><FaArrowLeft /> Restaurant site</a><p className="eyebrow">HOTEL FOOD INN · STAFF</p><h1>Control desk</h1></div>
        <button className="admin-button admin-button--quiet" onClick={() => { setPassword(""); setItems([]); setEnquiries([]); }}><FaSignOutAlt /> Sign out</button>
      </header>
      <section className="admin-summary" aria-label="Dashboard summary">
        <div><span>Menu items</span><strong>{items.length}</strong></div>
        <div><span>Open enquiries</span><strong>{enquiries.filter((entry) => entry.status !== "resolved").length}</strong></div>
      </section>

      <nav className="admin-tabs" aria-label="Admin sections">
        <button className={tab === "menu" ? "is-active" : ""} onClick={() => setTab("menu")}>Menu management</button>
        <button className={tab === "enquiries" ? "is-active" : ""} onClick={() => setTab("enquiries")}>Enquiries <span>{enquiries.length}</span></button>
      </nav>

      {error && <p className="admin-alert admin-alert--error" role="alert">{error}</p>}
      {notice && <p className="admin-alert admin-alert--success" role="status"><FaCheck /> {notice}</p>}

      {tab === "menu" ? (
        <div className="admin-columns">
          <form className="admin-card admin-editor" onSubmit={saveItem}>
            <div className="admin-card__heading"><div><p className="eyebrow">MENU EDITOR</p><h2>{editingId ? "Edit dish" : "Add a dish"}</h2></div>{editingId && <button className="admin-button admin-button--quiet" type="button" onClick={resetEditor}>Cancel</button>}</div>
            <label className="admin-label" htmlFor="dish-name">Dish name</label>
            <input id="dish-name" className="admin-input" value={itemForm.name} onChange={updateItemField("name")} maxLength="100" required />
            <div className="admin-form-grid">
              <div><label className="admin-label" htmlFor="dish-category">Category</label><input id="dish-category" className="admin-input" value={itemForm.category} onChange={updateItemField("category")} maxLength="60" required /></div>
              <div><label className="admin-label" htmlFor="dish-price">Price in rupees</label><input id="dish-price" className="admin-input" type="number" min="0" max="100000" value={itemForm.price} onChange={updateItemField("price")} placeholder="Blank means ask us" /></div>
            </div>
            <label className="admin-label" htmlFor="dish-description">Description</label>
            <textarea id="dish-description" className="admin-input" rows="3" maxLength="500" value={itemForm.description} onChange={updateItemField("description")} />
            <label className="admin-label" htmlFor="dish-image">Image URL or existing filename</label>
            <input id="dish-image" className="admin-input" value={itemForm.image} onChange={updateItemField("image")} placeholder="e.g. chicken-curry.jpg" />
            <p className="admin-hint">For a new local image, add it to src/assets/images and rebuild the site.</p>
            <div className="admin-checks">
              <label><input type="checkbox" checked={itemForm.veg} onChange={updateItemField("veg")} /> Vegetarian item</label>
              <label><input type="checkbox" checked={itemForm.signature} onChange={updateItemField("signature")} /> Show in signature dishes</label>
              <label><input type="checkbox" checked={itemForm.sample} onChange={updateItemField("sample")} /> Mark as sample</label>
            </div>
            <button className="admin-button admin-button--primary" type="submit" disabled={busy}><FaPlus /> {busy ? "Saving…" : editingId ? "Save changes" : "Add menu item"}</button>
          </form>

          <section className="admin-card">
            <div className="admin-card__heading"><div><p className="eyebrow">CURRENT MENU</p><h2>{items.length} dishes</h2></div><button className="admin-button admin-button--quiet" onClick={refresh}>Refresh</button></div>
            <div className="admin-list">
              {items.map((item) => (
                <article className="admin-menu-row" key={item.id}>
                  <div className="admin-menu-row__copy"><strong>{item.name}</strong><span>{item.category} · {item.price == null ? "Ask us" : `₹${item.price}`}{item.sample ? " · Sample" : ""}</span></div>
                  <div className="admin-menu-row__actions"><button className="admin-icon-button" aria-label={`Edit ${item.name}`} onClick={() => startEdit(item)}><FaEdit /></button><button className="admin-icon-button admin-icon-button--danger" aria-label={`Delete ${item.name}`} onClick={() => deleteItem(item)}><FaTrash /></button></div>
                </article>
              ))}
              {!items.length && <p className="admin-muted">No menu items yet. Add the first dish with the form.</p>}
            </div>
          </section>
        </div>
      ) : (
        <section className="admin-card">
          <div className="admin-card__heading"><div><p className="eyebrow">INBOX</p><h2>Customer enquiries</h2></div><button className="admin-button admin-button--quiet" onClick={refresh}>Refresh</button></div>
          <div className="admin-enquiries">
            {enquiries.map((entry) => (
              <article className="admin-enquiry" key={entry.id}>
                <div className="admin-enquiry__top"><div><span className="admin-kind">{entry.kind === "reservation" ? "TABLE REQUEST" : "CONTACT MESSAGE"}</span><h3>{entry.name}</h3></div><select className="admin-status" value={entry.status} onChange={(event) => updateStatus(entry, event.target.value)} aria-label={`Status for enquiry from ${entry.name}`}><option value="new">New</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option></select></div>
                <div className="admin-enquiry__meta"><a href={`tel:${entry.phone}`}>{entry.phone}</a>{entry.email && <a href={`mailto:${entry.email}`}>{entry.email}</a>}{entry.reservation_date && <span>{entry.reservation_date} · {entry.reservation_time} · {entry.guests} guests</span>}<time dateTime={entry.created_at}>{new Date(entry.created_at).toLocaleString()}</time></div>
                {(entry.message || entry.notes) && <p className="admin-enquiry__message">{entry.message || entry.notes}</p>}
              </article>
            ))}
            {!enquiries.length && <p className="admin-muted admin-empty">No enquiries have arrived yet.</p>}
          </div>
        </section>
      )}
      <p className="admin-privacy">Enquiries are stored in the Hotel Food Inn Supabase database. Keep backend credentials private.</p>
    </main>
  );
}
