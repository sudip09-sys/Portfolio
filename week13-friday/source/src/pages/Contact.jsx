import React, { useState } from 'react';

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [fields, setFields] = useState(empty);
  const [submitted, setSubmitted] = useState(false);

  function change(event) {
    const { name, value } = event.target;
    setFields(previous => ({ ...previous, [name]: value }));
    setSubmitted(false);
  }

  function submit(event) {
    event.preventDefault();
    const clean = Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, value.trim()]));
    if (!clean.name || !clean.message) return;
    console.log('Portfolio contact demo', clean);
    setFields(empty);
    setSubmitted(true);
  }

  return <section className="contact">
    <div className="page-heading">
      <p className="eyebrow">Contact</p>
      <h1>Let’s make something<span>.</span></h1>
      <p>To get in touch about a website or a video, use my <a href="mailto:sudipsah403@gmail.com">email</a> or <a href="https://github.com/sudip09-sys">GitHub</a>.</p>
    </div>
    <form className="panel form" onSubmit={submit}>
      <h2>Practice contact form</h2>
      <p>Use sample details. The form logs to the browser console for class.</p>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" value={fields.name} onChange={change} autoComplete="name" required maxLength={80} pattern=".*\S.*" />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" value={fields.email} onChange={change} autoComplete="email" required />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" value={fields.message} onChange={change} rows={5} required maxLength={500} />
      <button className="primary" type="submit" disabled={!fields.name.trim() || !fields.message.trim()}>Log practice message</button>
      <p role="status">{submitted ? 'Practice message logged to the console.' : ''}</p>
    </form>
  </section>;
}

