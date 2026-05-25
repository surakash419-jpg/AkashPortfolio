import React, { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Contact.css';

const CONTACT_ITEMS = [
  { icon: '📧', label: 'Email',         val: 'mail@gmail.com.io' },
  { icon: '📍', label: 'Location',      val: '15/16Southstreet krishnancoil,nagercoil, CA (Remote-first)' },
  { icon: '⏰', label: 'Response Time', val: 'Within 20 hours' },
];

export default function Contact({ onToast }) {
  const [ref1, v1] = useFadeIn();
  const [ref2, v2] = useFadeIn();

  const [form,    setForm]    = useState({ fname: '', lname: '', email: '', subject: '', message: '' });
  const [errors,  setErrors]  = useState({});
  const [sending, setSending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.fname.trim())   errs.fname   = true;
    if (!form.email.trim())   errs.email   = true;
    if (!form.message.trim()) errs.message = true;
    return errs;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); setTimeout(() => setErrors({}), 2000); return; }
    setSending(true);
    setTimeout(() => {
      setForm({ fname: '', lname: '', email: '', subject: '', message: '' });
      setSending(false);
      onToast();
    }, 1200);
  };

  const inputClass = (id) => `form__input${errors[id] ? ' error' : ''}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact__grid">
          {/* Left info */}
          <div ref={ref1} className={`fade-in${v1 ? ' visible' : ''}`}>
            <div className="section__label">Get In Touch</div>
            <h2 className="section__title">
              Let's build something <span className="gradient-text">amazing</span>
            </h2>
            <p className="contact__intro">
              Have a project in mind or just want to say hi? I'd love to hear from you.
              Typically respond within 20 hours.
            </p>
            <div className="contact__items">
              {CONTACT_ITEMS.map(({ icon, label, val }) => (
                <div key={label} className="contact__item">
                  <div className="contact__item-icon">{icon}</div>
                  <div>
                    <div className="contact__item-label">{label}</div>
                    <div className="contact__item-val">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div ref={ref2} className={`contact__form glass fade-in${v2 ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="fname">First Name</label>
                  <input id="fname" type="text" className={inputClass('fname')} placeholder="Martin" value={form.fname} onChange={handleChange} />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="lname">Last Name</label>
                  <input id="lname" type="text" className="form__input" placeholder="Luther" value={form.lname} onChange={handleChange} />
                </div>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="email">Email Address</label>
                <input id="email" type="email" className={inputClass('email')} placeholder="mail@gmail.com" value={form.email} onChange={handleChange} />
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="subject">Subject</label>
                <input id="subject" type="text" className="form__input" placeholder="Project Inquiry" value={form.subject} onChange={handleChange} />
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="message">Message</label>
                <textarea id="message" className={`form__textarea${errors.message ? ' error' : ''}`} placeholder="Tell me about your project..." value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" className="btn btn--primary form__submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
