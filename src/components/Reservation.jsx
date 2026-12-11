import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig.js";
import { validName, validPhone, validFutureDate, required, todayISO } from "../utils/validation.js";
import { whatsappLink } from "../utils/whatsapp.js";
import { apiRequest } from "../utils/api.js";
import SectionHeading from "./SectionHeading.jsx";
import Field from "./Field.jsx";

const empty = { name: "", phone: "", date: "", time: "", guests: "2", notes: "" };

export default function Reservation() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sentDetails, setSentDetails] = useState(null);
  const [serverError, setServerError] = useState("");
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setSent(false); };

  const validate = () => {
    const g = Number(form.guests);
    return {
      name: validName(form.name),
      phone: validPhone(form.phone),
      date: validFutureDate(form.date),
      time: required(form.time, "a time"),
      guests: g >= 1 && g <= siteConfig.maxGuests ? "" : `Guests must be between 1 and ${siteConfig.maxGuests}.`,
    };
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setSending(true);
    setServerError("");
    try {
      await apiRequest("/reservations", {
        method: "POST",
        body: JSON.stringify({ ...form, guests: Number(form.guests) }),
      });
      setSentDetails({ name: form.name, phone: form.phone });
      setSent(true);
      setForm(empty);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section" id="reserve">
      <div className="container">
        <SectionHeading title="Reserve a table" intro="Send a table enquiry. The restaurant will review it and confirm your booking." />
        <form className="form-card" onSubmit={submit} noValidate>
          <div className="row g-3">
            <div className="col-md-6"><Field id="r-name" label="Your name" error={errors.name}><input id="r-name" className="form-control" value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} /></Field></div>
            <div className="col-md-6"><Field id="r-phone" label="Mobile number" error={errors.phone}><input id="r-phone" className="form-control" inputMode="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" aria-invalid={!!errors.phone} /></Field></div>
            <div className="col-md-4"><Field id="r-date" label="Date" error={errors.date}><input id="r-date" type="date" min={todayISO()} className="form-control" value={form.date} onChange={set("date")} aria-invalid={!!errors.date} /></Field></div>
            <div className="col-md-4"><Field id="r-time" label="Time" error={errors.time}>
              <select id="r-time" className="form-select" value={form.time} onChange={set("time")} aria-invalid={!!errors.time}>
                <option value="">Choose a time</option>
                {siteConfig.reservationTimes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select></Field></div>
            <div className="col-md-4"><Field id="r-guests" label="Guests" error={errors.guests}><input id="r-guests" type="number" min="1" max={siteConfig.maxGuests} className="form-control" value={form.guests} onChange={set("guests")} aria-invalid={!!errors.guests} /></Field></div>
            <div className="col-12"><Field id="r-notes" label="Special requests (optional)"><textarea id="r-notes" rows="3" className="form-control" value={form.notes} onChange={set("notes")} /></Field></div>
          </div>
          <button type="submit" className="btn btn-gold btn-lg mt-4" disabled={sending}>{sending ? "Sending…" : "Send table enquiry"}</button>
          {serverError && <p className="field__error" role="alert">{serverError} Please try again or contact us on WhatsApp.</p>}
          {sent && <div className="form-ok" role="status"><p>Your enquiry has been saved for the restaurant to review.</p><a href={whatsappLink(`Table enquiry for ${siteConfig.name}\nName: ${sentDetails?.name || ""}\nPhone: ${sentDetails?.phone || ""}`)} target="_blank" rel="noreferrer"><FaWhatsapp /> Continue on WhatsApp</a></div>}
        </form>
      </div>
    </section>
  );
}
