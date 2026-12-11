import { useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaClock, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig.js";
import { validName, validPhone, validEmail, required } from "../utils/validation.js";
import { whatsappLink } from "../utils/whatsapp.js";
import SectionHeading from "./SectionHeading.jsx";
import Field from "./Field.jsx";

const NOT_SET = <span className="not-set">To be confirmed</span>;
const empty = { name: "", phone: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setSent(false); };

  const submit = (e) => {
    e.preventDefault();
    const errs = {
      name: validName(form.name),
      phone: validPhone(form.phone),
      email: validEmail(form.email),
      message: form.message.trim().length < 5 ? "Write a short message (at least 5 characters)." : "",
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    window.open(whatsappLink(`Message for ${siteConfig.name}\nName: ${form.name}\nPhone: ${form.phone}${form.email ? `\nEmail: ${form.email}` : ""}\n\n${form.message}`), "_blank", "noopener");
    setSent(true);
    setForm(empty);
  };

  return (
    <section className="section section--ivory-dark" id="contact">
      <div className="container">
        <SectionHeading title="Get in touch" />
        <div className="row gx-4 gy-5">
          <div className="col-lg-5">
            <ul className="contact-list">
              <li><FaMapMarkerAlt aria-hidden="true" /><div><strong>Address</strong><br />{siteConfig.address || NOT_SET}<br /><small>{siteConfig.city}</small></div></li>
              <li><FaPhoneAlt aria-hidden="true" /><div><strong>Phone</strong><br />{siteConfig.phoneDial ? <a href={`tel:+${siteConfig.phoneDial}`}>{siteConfig.phoneDisplay || `+${siteConfig.phoneDial}`}</a> : NOT_SET}</div></li>
              <li><FaEnvelope aria-hidden="true" /><div><strong>Email</strong><br />{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : NOT_SET}</div></li>
              <li><FaClock aria-hidden="true" /><div><strong>Opening hours</strong><br />{siteConfig.hours.length ? siteConfig.hours.map((h) => <div key={h.days}>{h.days}: {h.time}</div>) : NOT_SET}</div></li>
            </ul>
            <a className="btn btn-gold" href={whatsappLink(`Hi ${siteConfig.name}, I have a question.`)} target="_blank" rel="noreferrer"><FaWhatsapp /> Chat on WhatsApp</a>
          </div>
          <div className="col-lg-7">
            <form className="form-card" onSubmit={submit} noValidate>
              <div className="row g-3">
                <div className="col-md-6"><Field id="c-name" label="Your name" error={errors.name}><input id="c-name" className="form-control" value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} /></Field></div>
                <div className="col-md-6"><Field id="c-phone" label="Mobile number" error={errors.phone}><input id="c-phone" className="form-control" inputMode="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" aria-invalid={!!errors.phone} /></Field></div>
                <div className="col-12"><Field id="c-email" label="Email (optional)" error={errors.email}><input id="c-email" type="email" className="form-control" value={form.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errors.email} /></Field></div>
                <div className="col-12"><Field id="c-msg" label="Message" error={errors.message}><textarea id="c-msg" rows="4" className="form-control" value={form.message} onChange={set("message")} aria-invalid={!!errors.message} /></Field></div>
              </div>
              <button type="submit" className="btn btn-gold btn-lg mt-4">Send message</button>
              {sent && <p className="form-ok" role="status">WhatsApp opened with your message. Press send there to finish.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
