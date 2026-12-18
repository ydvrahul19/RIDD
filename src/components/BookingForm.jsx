'use client';
import { useState } from 'react';
import Icon from './Icon';
import { site, waLink, callLink } from '@/config/site';

const OPTIONS = [
  { key: 'babulal', label: 'Dr. Babulal Yadav', sub: 'General Physician', value: 'Dr. Babulal Yadav (General Physician)', img: '/images/dr-babulal-yadav.webp', pos: '50% 15%' },
  { key: 'sarita', label: 'Dr. Sarita Yadav', sub: 'Gynaecologist', value: 'Dr. Sarita Yadav (Gynaecologist)', img: '/images/dr-sarita-yadav.webp', pos: '50% 20%' },
  { key: 'pharmacy', label: 'Medicines', sub: 'Pharmacy enquiry', value: 'Medicines / pharmacy enquiry', icon: 'pill' },
];
const TIMES = ['Morning (8 AM – 12 PM)', 'Afternoon (12 – 4 PM)', 'Evening (4 – 9 PM)', 'Night (after 9 PM)'];
const today = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };

export default function BookingForm({ initial = 'babulal' }) {
  const [doc, setDoc] = useState(OPTIONS.some(o => o.key === initial) ? initial : 'babulal');
  const [f, setF] = useState({ name: '', phone: '', age: '', gender: '', date: '', time: '', type: 'First visit', msg: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState('');
  const set = k => e => { setF(v => ({ ...v, [k]: e.target.value })); setErr(x => ({ ...x, [k]: '' })); };

  function submit(e) {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Please enter the patient’s name.';
    if (f.phone.replace(/\D/g, '').length < 10) er.phone = 'Please enter a valid 10-digit mobile number.';
    setErr(er);
    if (Object.keys(er).length) { document.getElementById(`bk-${Object.keys(er)[0]}`)?.focus(); return; }
    const o = OPTIONS.find(x => x.key === doc);
    const nice = f.date ? new Date(f.date + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
    const lines = [
      `*Appointment request — ${site.name}*`, '',
      `For: ${o.value}`, `Patient: ${f.name.trim()}`, `Phone: ${f.phone.trim()}`,
      f.age && `Age: ${f.age}`, f.gender && `Gender: ${f.gender}`,
      nice && `Preferred date: ${nice}`, f.time && `Preferred time: ${f.time}`,
      `Visit: ${f.type}`, f.msg.trim() && `Problem: ${f.msg.trim()}`,
    ].filter(Boolean);
    const url = waLink(lines.join('\n'));
    setSent(url);
    window.location.href = url;
  }

  if (sent) return (
    <div className="form done">
      <span className="done-ic"><Icon name="wa" size={36} /></span>
      <h3>Opening WhatsApp…</h3>
      <p>Your appointment details are typed in. Just press <b>Send</b> in WhatsApp and we’ll confirm your time.</p>
      <a className="btn btn-wa btn-lg" href={sent} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp didn’t open? Tap here</a>
      <a className="btn btn-ghost" href={callLink()}><Icon name="phone" size={18} />Or call {site.phoneDisplay}</a>
      <button className="linkbtn" onClick={() => setSent('')}>Edit details</button>
    </div>
  );

  const fld = (k, label, props = {}) => (
    <label className={`fld ${err[k] ? 'bad' : ''}`}><span>{label}</span><input id={`bk-${k}`} value={f[k]} onChange={set(k)} {...props} />{err[k] && <em>{err[k]}</em>}</label>
  );
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div><h3>Book an appointment</h3><p className="sub">Choose who you’d like to see</p></div>
      <div className="pick" role="radiogroup" aria-label="Consultation">
        {OPTIONS.map(o => (
          <label key={o.key}>
            <input type="radio" name="doctor" value={o.key} checked={doc === o.key} onChange={() => setDoc(o.key)} />
            <span className="opt">
              {o.img ? <img src={o.img} alt="" style={{ objectPosition: o.pos }} /> : <span className="opt-ic"><Icon name={o.icon} size={20} /></span>}
              <span><b>{o.label}</b><small>{o.sub}</small></span>
            </span>
          </label>
        ))}
      </div>
      <div className="grid2">
        {fld('name', 'Patient name *', { autoComplete: 'name', placeholder: 'Full name' })}
        {fld('phone', 'Mobile number *', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '10-digit number' })}
        {fld('age', 'Age', { type: 'number', inputMode: 'numeric', min: 0, max: 120, placeholder: 'e.g. 42' })}
        <label className="fld"><span>Gender</span><select id="bk-gender" value={f.gender} onChange={set('gender')}><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select></label>
        {fld('date', 'Preferred date', { type: 'date', min: today() })}
        <label className="fld"><span>Preferred time</span><select id="bk-time" value={f.time} onChange={set('time')}><option value="">Any time</option>{TIMES.map(t => <option key={t}>{t}</option>)}</select></label>
      </div>
      <label className="fld"><span>Visit type</span><select id="bk-type" value={f.type} onChange={set('type')}><option>First visit</option><option>Follow-up</option><option>Report review</option><option>Medicine enquiry</option></select></label>
      <label className="fld"><span>Describe the problem (optional)</span><textarea id="bk-msg" rows={4} value={f.msg} onChange={set('msg')} placeholder="Symptoms, since when, current medicines…" /></label>
      <p className="emerg"><Icon name="alert" size={16} /><span>In a medical emergency, call <b>108</b> or go to the nearest hospital immediately.</span></p>
      <button className="btn btn-wa btn-lg btn-block" type="submit"><Icon name="wa" size={22} />Send booking on WhatsApp</button>
      <p className="form-note">Your details go only into the WhatsApp message. Nothing is stored on this website.</p>
    </form>
  );
}
