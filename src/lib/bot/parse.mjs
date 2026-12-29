// Reads the labelled format, e.g.  "Name: Ramesh / Age: 45 / Mobile: 98...". English, Hinglish and Hindi labels.
const LABELS = {
  Name: 'name|patient|patient name|naam|नाम|मरीज', Age: 'age|umar|umr|उम्र', Gender: 'gender|sex|लिंग',
  Mobile: 'mobile|mobile no|mobile number|phone|phone no|phone number|number|mob|मोबाइल|फोन|नंबर',
  Doctor: 'doctor|dr|डॉक्टर', Problem: 'problem|diagnosis|disease|bimari|बीमारी|समस्या',
  Medicines: 'medicine|medicines|prescription|medical prescription|rx|dawa|dawai|दवा|दवाई|दवाइयाँ',
  'Food group': 'food|food group|diet|खाना', 'Next visit': 'next visit|visit again|अगली विज़िट',
  'Follow-up days': 'follow up|followup|follow-up|follow up days|follow-up days|फॉलोअप', 'Refill days': 'refill|refill days|medicine days', Language: 'language|lang|भाषा',
};
const LOOK = new Map(Object.entries(LABELS).flatMap(([k, v]) => v.split('|').map(w => [w, k])));
const digits = s => String(s || '').replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/\D/g, '');

export function mobile(v) {
  let d = digits(v);
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : '';
}
export function toDay(v, now = new Date()) {
  const s = String(v || '').trim(), m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/), n = s.match(/^(\d{1,2})[/. -](\d{1,2})(?:[/. -](\d{2,4}))?$/);
  let t = s.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3})[a-z]*\.?(?:\s+(\d{4}))?$/i), y, mo, d;
  if (m) [, y, mo, d] = m.map(Number);
  else if (n) { d = +n[1]; mo = +n[2]; y = n[3] ? (+n[3] < 100 ? 2000 + +n[3] : +n[3]) : 0; }
  else if (t) { d = +t[1]; mo = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(t[2].toLowerCase()) + 1; y = +t[3] || 0; }
  else return '';
  const iso = Y => `${Y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const today = new Date(now.getTime() + 5.5 * 3600e3).toISOString().slice(0, 10);
  if (!y) { y = +today.slice(0, 4); if (iso(y) < today) y++; }
  const x = new Date(iso(y) + 'T00:00:00Z');
  return !isNaN(x) && x.getUTCDate() === d ? iso(y) : '';
}
const days = v => { const n = parseInt(digits(String(v).split(/\D*[-–]\D*/)[0]), 10); return n >= 1 && n <= 180 ? String(n) : ''; };
const doctor = v => (/sarita|सरिता/i.test(v) ? 'Dr. Sarita Yadav' : /babu|बाबू/i.test(v) ? 'Dr. Babulal Yadav' : String(v || '').trim());
const gender = v => (/^(f|female|woman|mahila|महिला)/i.test(v) ? 'Female' : /^(m|male|man|purush|पुरुष)/i.test(v) ? 'Male' : String(v || '').trim());

/** Tidy raw values. Returns { patient, bad } where bad lists fields that were given but not usable. */
export function tidy(raw, groups = []) {
  const p = {}, bad = [];
  const put = (k, v) => { if (String(raw[k] || '').trim()) { if (v) p[k] = v; else bad.push(k); } };
  put('Name', String(raw.Name || '').trim().slice(0, 80)); put('Mobile', mobile(raw.Mobile));
  const age = String(raw.Age || '').trim(); put('Age', /\d/.test(age) || /[०-९]/.test(age) ? age.slice(0, 20) : '');
  put('Gender', gender(raw.Gender)); put('Doctor', doctor(raw.Doctor));
  put('Problem', String(raw.Problem || '').trim().slice(0, 300)); put('Medicines', String(raw.Medicines || '').trim().slice(0, 1500));
  put('Food group', groups.find(g => g.toLowerCase() === String(raw['Food group'] || '').trim().toLowerCase()) || (/^(bp|b\.p\.)$/i.test(raw['Food group'] || '') && groups.find(g => /blood pressure/i.test(g))) || '');
  put('Next visit', toDay(raw['Next visit'])); put('Follow-up days', days(raw['Follow-up days'])); put('Refill days', days(raw['Refill days']));
  put('Language', /^(en|eng|english)/i.test(raw.Language || '') ? 'English' : 'Hindi');
  return { patient: p, bad };
}
export function parseLabels(text) {
  const out = []; let cur = null, last = null;
  for (const line of String(text || '').split(/\r?\n/)) {
    const s = line.replace(/[*_]/g, '').replace(/^\s*[-•]\s*/, '').trim();
    if (!s) { last = null; continue; }
    const m = s.match(/^([^:：=]{1,28}?)\s*[:：=]\s*(.*)$/), key = m && LOOK.get(m[1].toLowerCase().trim().replace(/\.$/, ''));
    if (key) { if (!cur || (key === 'Name' && cur.Name)) out.push(cur = {}); cur[key] = m[2].trim(); last = key; }
    else if (last === 'Medicines') cur.Medicines = [cur.Medicines, s].filter(Boolean).join('; ');
    else return { patients: out, leftover: true };
  }
  return { patients: out, leftover: false };
}
