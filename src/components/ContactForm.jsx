'use client';
import { useState } from 'react';
import Icon from './Icon';
import { site, waLink } from '@/config/site';

const TOPICS = ['General question', 'Medicine availability / price', 'Doctor timings', 'Lab tests', 'Feedback'];

export default function ContactForm() {
  const [f, setF] = useState({ name: '', phone: '', topic: TOPICS[0], msg: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState('');
  const set = k => e => { setF(v => ({ ...v, [k]: e.target.value })); setErr(x => ({ ...x, [k]: '' })); };
  function submit(e) {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Please enter your name.';
    if (f.phone.replace(/\D/g, '').length < 10) er.phone = 'Please enter a valid 10-digit mobile number.';
    if (f.msg.trim().length < 3) er.msg = 'Please write your message.';
    setErr(er);
    if (Object.keys(er).length) return;
    const url = waLink([`*Message for ${site.name}*`, '', `Name: ${f.name.trim()}`, `Phone: ${f.phone.trim()}`, `Topic: ${f.topic}`, `Message: ${f.msg.trim()}`].join('\n'));
    setSent(url); window.location.href = url;
  }
  if (sent) return (
    <div className="form done">
      <span className="done-ic"><Icon name="wa" size={36} /></span>
      <h3>Opening WhatsApp…</h3>
      <p>Your message is ready — just press <b>Send</b> in WhatsApp.</p>
      <a className="btn btn-wa btn-lg" href={sent} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp didn’t open? Tap here</a>
      <button className="linkbtn" onClick={() => setSent('')}>Write another message</button>
    </div>
  );
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div><h3>Send us a message</h3><p className="sub">It opens WhatsApp with your message ready to send.</p></div>
      <div className="grid2">
        <label className={`fld ${err.name ? 'bad' : ''}`}><span>Your name *</span><input id="ct-name" value={f.name} onChange={set('name')} autoComplete="name" />{err.name && <em>{err.name}</em>}</label>
        <label className={`fld ${err.phone ? 'bad' : ''}`}><span>Mobile number *</span><input id="ct-phone" type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" />{err.phone && <em>{err.phone}</em>}</label>
      </div>
      <label className="fld"><span>Topic</span><select id="ct-topic" value={f.topic} onChange={set('topic')}>{TOPICS.map(t => <option key={t}>{t}</option>)}</select></label>
      <label className={`fld ${err.msg ? 'bad' : ''}`}><span>Message *</span><textarea id="ct-msg" rows={5} value={f.msg} onChange={set('msg')} placeholder="How can we help?" />{err.msg && <em>{err.msg}</em>}</label>
      <button className="btn btn-wa btn-lg btn-block" type="submit"><Icon name="wa" size={22} />Send on WhatsApp</button>
    </form>
  );
}
