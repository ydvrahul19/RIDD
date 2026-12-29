import 'server-only';
import { cfg, isStaff, ten } from './config';
import { sheet } from './sheet';
import { sendText, sendButtons, sendTemplate, getPhoto } from './wa';
import { readPatients } from './ai';
import { parseLabels, tidy, mobile } from './parse.mjs';
import { site } from '@/config/site';

const HELP = `*Riddhi Medical bot*

*New patient:* send a clear photo of the prescription, or type:
Name: Ramesh Kumar
Age: 45
Mobile: 9876543210
Doctor: Babulal
Problem: BP
Medicines: (one per line)

*Optional lines*
Follow up: 5  (days)
Refill: 30  (medicine lasts 30 days)
Next visit: 12/01/2027
Food: Diabetes
Language: English

*To correct* the patient on screen, send only that line, e.g. Mobile: 9876543210
Send *today* for today's list.`;
export const nice = d => (/^\d{4}-/.test(d) ? d.slice(0, 10).split('-').reverse().join('-') : d);

function card(p) {
  const line = (k, l = k) => p[k] && `*${l}:* ${k === 'Next visit' ? nice(p[k]) : p[k]}`;
  const missing = [!p.Name && 'Name', !p.Mobile && 'Mobile'].filter(Boolean);
  return [
    `*Please check: ${p.Name || 'patient'}*`, '',
    line('Name'), line('Age'), line('Gender'), line('Mobile'), line('Doctor'), line('Problem'),
    p.Medicines && `*Medicines:*\n${p.Medicines.split(/;\s*/).map(m => `• ${m}`).join('\n')}`,
    `*Follow-up after:* ${p['Follow-up days'] || 5} days`, line('Refill days', 'Medicine lasts (days)'), line('Next visit'),
    `*Food advice:* ${p['Food group'] || 'none chosen'}`, line('Language', 'Message language'),
    p['Check these'] && `\n⚠️ *Could not read clearly:* ${p['Check these']}`,
    p.Medicines && '\nMatch the medicines with the paper before saving.',
    missing.length && `\n❗ *Missing: ${missing.join(' and ')}.* Send it like this:\n${missing.map(m => (m === 'Name' ? 'Name: Ramesh Kumar' : 'Mobile: 9876543210')).join('\n')}`,
  ].filter(Boolean).join('\n');
}
async function showDraft(to, p) {
  await sendText(to, card(p));
  if (!p.Name) return;
  const name = p.Name.slice(0, 60);
  if (!p.Mobile) return sendButtons(to, `${name}: send the mobile number to turn on follow-ups, or save without it.`, [[`saveonly:${p.ID}`, 'Save only'], [`cancel:${p.ID}`, 'Cancel']]);
  return sendButtons(to, `${name}: save this?\n\nChoose "Save + follow-up" only if the patient agreed to get WhatsApp messages on this number.`,
    [[`followup:${p.ID}`, 'Save + follow-up'], [`saveonly:${p.ID}`, 'Save only'], [`cancel:${p.ID}`, 'Cancel']]);
}

async function onStaffButton(from, id) {
  const [decision, pid] = id.split(':');
  if (!['followup', 'saveonly', 'cancel'].includes(decision) || !pid) return;
  const r = await sheet('closeDraft', { id: pid, decision });
  if (r.error === 'done') return sendText(from, `${r.patient.Name || 'This patient'} is already ${r.status.toLowerCase()}.`);
  if (r.error) return sendText(from, 'I could not find that patient. Please send the details again.');
  const n = r.patient.Name;
  if (decision === 'cancel') return sendText(from, `Cancelled: ${n}. No messages will go out.`);
  if (r.stopped && decision === 'followup') return sendText(from, `✅ Saved ${n}. No follow-ups, because this number has asked us to stop messages.`);
  if (!r.planned.length) return sendText(from, `✅ Saved ${n}. No messages will go to the patient.`);
  return sendText(from, `✅ Saved ${n}.\n${r.planned.map(x => `• ${x.type}: ${nice(x.due)}`).join('\n')}`);
}

async function addPatient(from, raw, unclear, groups, extra = {}) {
  const { patient, bad } = tidy(raw, groups);
  const check = [...unclear, ...bad.map(k => `${k} "${String(raw[k]).slice(0, 40)}"`)].join('; ').slice(0, 500);
  const saved = await sheet('addDraft', { from, patient: { Language: 'Hindi', 'Follow-up days': '5', ...patient, 'Check these': check, ...extra } });
  await showDraft(from, saved);
}

async function onStaffPhoto(from, media, caption) {
  const photo = await getPhoto(media);
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(photo.mime)) return sendText(from, 'Please send the prescription as a photo (JPG or PNG).');
  const [url, groups] = await Promise.all([sheet('savePhoto', photo), sheet('foodGroups')]);
  const cap = parseLabels(caption).patients[0] || {};
  let read = { raw: {}, unclear: [] };
  if (cfg.aiKey) {
    try { read = (await readPatients({ photo, text: caption, groups }))[0] || { raw: {}, unclear: ['No patient details found in the photo'] }; }
    catch (e) { console.error('photo read', e.message); read.unclear = ['Photo saved, but it could not be read. Please type the details']; }
  } else read.unclear = ['Photo saved. Automatic reading is off, please type the details'];
  await addPatient(from, { ...read.raw, ...cap }, read.unclear, groups, { 'Prescription photo': url }); // typed caption wins over the photo
}

async function onStaffText(from, text) {
  const t = text.trim();
  if (/^(help|hi|hello|start|menu|\?)$/i.test(t)) return sendText(from, HELP);
  if (/^(today|list|aaj)$/i.test(t)) {
    const r = await sheet('today');
    const l = a => (a.length ? a.join(', ') : 'none');
    return sendText(from, `*Today*\nSaved (${r.saved.length}): ${l(r.saved)}\nWaiting for you to save (${r.drafts.length}): ${l(r.drafts)}\nFollow-ups sent: ${r.sent}${r.failed.length ? `\n⚠️ Not delivered, please call: ${l(r.failed)}` : ''}`);
  }
  const groups = await sheet('foodGroups');
  const labelled = parseLabels(t);
  const only = mobile(t) && /^[\d\s+()-]+$/.test(t) ? { Mobile: t } : labelled.patients.length === 1 && !labelled.leftover ? labelled.patients[0] : null;
  if (only && !(only.Name && only.Mobile)) { // a correction to the patient on screen
    const draft = await sheet('openDraft', { from });
    if (draft && !(only.Name && draft.Name && draft.Mobile)) {
      const { patient, bad } = tidy(only, groups);
      if (bad.length) return sendText(from, `Please check: ${bad.map(k => (k === 'Mobile' ? 'the mobile number should have 10 digits' : k === 'Food group' ? `food must be one of: ${groups.join(', ')}` : `${k} is not clear`)).join('; ')}.`);
      const p = await sheet('patchDraft', { id: draft.ID, changes: patient });
      if (p) return showDraft(from, p);
    }
  }
  if (labelled.patients.length && !labelled.leftover) { for (const raw of labelled.patients) await addPatient(from, raw, [], groups); return; }
  if (cfg.aiKey && t.length > 8) {
    const found = (await readPatients({ text: t, groups })).filter(p => p.raw.Name || p.raw.Mobile);
    if (found.length) { for (const p of found.slice(0, 15)) await addPatient(from, p.raw, p.unclear, groups); return; }
  }
  return sendText(from, `I could not find patient details in that message.\n\n${HELP}`);
}

const REPLY = {
  better: { Hindi: 'यह जानकर अच्छा लगा। दवा का कोर्स डॉक्टर के बताए अनुसार पूरा करें। जल्दी स्वस्थ हों!', English: 'Glad to hear that. Please complete your medicines as your doctor advised. Get well soon!' },
  same: { Hindi: 'बताने के लिए धन्यवाद। हमने क्लिनिक को सूचित कर दिया है। आप हमें कॉल भी कर सकते हैं: 80942 85616', English: 'Thank you for telling us. We have informed the clinic. You can also call us on 80942 85616.' },
  worse: { Hindi: 'कृपया अभी कॉल करें: 80942 85616। हमने क्लिनिक को सूचित कर दिया है।\n\nसाँस लेने में तकलीफ़, सीने में दर्द, बेहोशी या ज़्यादा खून बहने पर तुरंत 108 पर कॉल करें या नज़दीकी अस्पताल जाएँ।', English: 'Please call us now on 80942 85616. We have informed the clinic.\n\nFor trouble breathing, chest pain, fainting or heavy bleeding, call 108 or go to the nearest hospital immediately.' },
  other: { Hindi: 'आपका संदेश क्लिनिक तक पहुँचा दिया है। ज़रूरी हो तो कॉल करें: 80942 85616। आपात स्थिति में 108 पर कॉल करें।', English: 'We have passed your message to the clinic. If it is urgent, call 80942 85616. In an emergency, call 108.' },
};
async function alertStaff(name, phone, what) {
  const r = await Promise.allSettled(cfg.staff.map(s => sendTemplate(s, 'rm_staff_alert', 'en', [name, ten(phone), what])));
  r.filter(x => x.status === 'rejected').forEach(x => console.error('staff alert', x.reason.message));
  return r.some(x => x.status === 'fulfilled');
}
async function onPatient(from, m, display) {
  const text = (m.text?.body || m.button?.text || m.image?.caption || `[${m.type}]`).trim().slice(0, 500);
  if (/^(stop|unsubscribe|band karo|बंद|बंद करो|रोकें|स्टॉप)[.!]?$/i.test(text)) {
    await sheet('stop', { from });
    return sendText(from, 'ठीक है, अब आपको हमारे मैसेज नहीं आएँगे।\nDone, you will not get these messages any more.');
  }
  // On the clinic's own number, only the first answer to a follow-up is the bot's business. Everything else is a normal chat for you.
  const shared = ten(display) === ten(site.phone);
  const who = await sheet('patientReply', { from, text, contextId: m.context?.id, firstOnly: shared && m.type !== 'button' });
  if (!who) { // someone who is not answering a follow-up
    if (!shared) await sendText(from, `नमस्ते! यह ऑटोमैटिक नंबर है। कृपया कॉल या WhatsApp करें: ${site.phoneDisplay}\nThis number is automatic. Please call or WhatsApp ${site.phoneDisplay}. Emergency: 108`);
    return;
  }
  const mood = ['better', 'same', 'worse'].includes(m.button?.payload) ? m.button.payload : 'other';
  if (mood !== 'better') await alertStaff(who.name, who.mobile, mood === 'worse' ? 'Feeling worse' : mood === 'same' ? 'About the same' : text);
  await sendText(from, REPLY[mood][who.language === 'English' ? 'English' : 'Hindi']);
}

export async function handleMessage(m, display) {
  const from = m.from;
  if (!from || !(await sheet('firstSeen', { messageId: m.id, from, type: m.type }))) return;
  if (!isStaff(from)) return onPatient(from, m, display);
  try {
    if (m.type === 'interactive' && m.interactive?.button_reply) return await onStaffButton(from, m.interactive.button_reply.id);
    if (m.type === 'image') return await onStaffPhoto(from, m.image, m.image.caption || '');
    if (m.type === 'text') return await onStaffText(from, m.text.body);
    return await sendText(from, 'Please send a prescription photo or typed details. Send *help* to see how.');
  } catch (e) {
    console.error('staff message', e.message);
    await sendText(from, '⚠️ Something went wrong and this may not be saved. Send *today* to check, then try again.');
  }
}
export async function handleStatus(s) {
  if (s.status !== 'failed') return;
  const f = await sheet('deliveryFailed', { messageId: s.id, altId: s.altId, error: s.errors?.[0]?.title || 'not delivered' });
  if (f) await alertStaff(f.Name, f.Mobile, 'WhatsApp follow-up was not delivered');
}

export async function sendDue() {
  const count = { sent: 0, failed: 0 }, stop = Date.now() + 40000;
  while (Date.now() < stop) {
    const batch = await sheet('claimDue', { limit: 5 });
    if (!batch.length) break;
    for (const { id, type, patient: p, food } of batch) {
      const lang = p.Language === 'English' ? 'en' : 'hi', tips = food?.[lang];
      const [name, values] = type === 'Refill' ? ['rm_refill', [p.Name]]
        : type === 'Next visit' ? ['rm_next_visit', [p.Name, nice(p['Next visit'])]]
        : tips ? ['rm_followup_food', [p.Name, nice(p['Visit date']), tips]] : ['rm_followup', [p.Name, nice(p['Visit date'])]];
      let done;
      try { done = { id, messageId: await sendTemplate(p.Mobile, name, lang, values) }; count.sent++; }
      catch (e) { done = { id, error: e.message.slice(0, 200) }; count.failed++; }
      await sheet('markSent', done);
    }
  }
  return count;
}
