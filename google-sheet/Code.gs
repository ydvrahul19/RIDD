/**
 * Riddhi Medical — patient register (Google Sheet side of the WhatsApp bot)
 * Paste this whole file into Extensions > Apps Script of your Google Sheet, then run setup() once.
 * Full steps: BOT-SETUP.md
 */
var TZ = 'Asia/Kolkata';
var TABS = {
  Patients: ['ID', 'Visit date', 'Name', 'Age', 'Gender', 'Mobile', 'Doctor', 'Problem', 'Medicines', 'Food group', 'Next visit', 'Follow-up days', 'Refill days', 'Messages allowed', 'Language', 'Prescription photo', 'Status', 'Check these', 'Added by', 'Added at'],
  'Follow-ups': ['ID', 'Patient ID', 'Name', 'Mobile', 'Type', 'Due date', 'Status', 'Sent at', 'Message ID', 'Patient reply', 'Replied at', 'Error'],
  'Food Advice': ['Group', 'Tips (Hindi)', 'Tips (English)', 'Approved (YES/NO)', 'Approved by'],
  'Stopped': ['Mobile', 'Stopped at'],
  'Log': ['Time', 'Message ID', 'From', 'Type'],
};
// Drafts only. Nothing here reaches a patient until a doctor changes "Approved" to YES.
var FOOD_DRAFTS = [
  ['General', 'घर का ताज़ा और सादा खाना खाएँ, पर्याप्त पानी पिएँ, फल-सब्ज़ी लें, ज़्यादा तला और मीठा कम करें', 'Eat fresh home-cooked food, drink enough water, include fruit and vegetables, cut down fried and sugary food'],
  ['Fever', 'पानी, दाल का पानी और सूप जैसे तरल ज़्यादा लें, खिचड़ी या दलिया जैसा हल्का खाना खाएँ, आराम करें', 'Take plenty of fluids such as water, dal water and soup, eat light food like khichdi or daliya, and rest'],
  ['Diabetes', 'मीठा और मीठे पेय न लें, समय पर खाएँ, साबुत अनाज, दाल और हरी सब्ज़ियाँ लें, खाना न छोड़ें', 'Avoid sweets and sugary drinks, eat on time, choose whole grains, dal and green vegetables, do not skip meals'],
  ['Blood pressure', 'नमक कम करें, अचार, पापड़ और नमकीन से बचें, फल और सब्ज़ियाँ ज़्यादा लें', 'Reduce salt, avoid pickle, papad and namkeen, eat more fruit and vegetables'],
  ['Stomach', 'थोड़ा-थोड़ा और हल्का खाएँ, तीखा और तला खाना न लें, दस्त हो तो ORS लें', 'Eat small light meals, avoid spicy and fried food, take ORS if you have loose motions'],
  ['Pregnancy', 'दाल, दूध, हरी सब्ज़ियाँ और फल लें, पर्याप्त पानी पिएँ, कच्चा या अधपका खाना न खाएँ', 'Include dal, milk, green vegetables and fruit, drink enough water, avoid raw or undercooked food'],
  ['Anaemia', 'हरी पत्तेदार सब्ज़ियाँ, दाल, चना और गुड़ लें, खाने के साथ नींबू लें, खाने के साथ चाय-कॉफ़ी न पिएँ', 'Include leafy greens, dal, chana and jaggery, add lemon to meals, avoid tea and coffee with meals'],
];

/** Run this once from the Apps Script editor. Safe to run again: it never clears data. */
function setup() {
  var ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);
  Object.keys(TABS).forEach(function (name) {
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(TABS[name]);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, TABS[name].length).setFontWeight('bold').setBackground('#0b2e59').setFontColor('#ffffff');
      if (name === 'Food Advice') FOOD_DRAFTS.forEach(function (r) { sh.appendRow([r[0], r[1], r[2], 'NO', '']); });
    }
  });
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SECRET')) props.setProperty('SECRET', Utilities.getUuid() + Utilities.getUuid());
  if (!props.getProperty('FOLDER')) props.setProperty('FOLDER', DriveApp.createFolder('Riddhi Medical prescriptions').getId());
  Logger.log('SHEET_SECRET = ' + props.getProperty('SECRET'));
}

function doPost(e) {
  var b, res;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad request' }); }
  var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || b.secret !== secret) return out_({ ok: false, error: 'unauthorized' });
  if (!Object.prototype.hasOwnProperty.call(ACTIONS, b.action)) return out_({ ok: false, error: 'unknown action' });
  var lock = LockService.getScriptLock();
  try {
    if (b.action !== 'savePhoto') lock.waitLock(25000);
    res = { ok: true, result: ACTIONS[b.action](b) };
  } catch (err) { res = { ok: false, error: String(err && err.message || err) }; }
  finally { try { lock.releaseLock(); } catch (x) {} }
  return out_(res);
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- helpers ---------- */
function sheet_(n) { return SpreadsheetApp.getActive().getSheetByName(n); }
function day_(d) { return Utilities.formatDate(d, TZ, 'yyyy-MM-dd'); }
function stamp_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'); }
function plusDays_(day, n) { var d = new Date(day + 'T12:00:00+05:30'); d.setTime(d.getTime() + n * 86400000); return day_(d); }
// Leading apostrophe = "store as plain text": keeps phone numbers and dates intact and stops formulas.
function cell_(v) { v = v === null || v === undefined ? '' : String(v); return v === '' ? '' : "'" + v; }
function read_(v) { return v instanceof Date ? day_(v) : String(v === null || v === undefined ? '' : v).trim(); }
function ten_(v) { return String(v || '').replace(/\D/g, '').slice(-10); }
function id_(p) { return p + '-' + Utilities.getUuid().slice(0, 8); }
function rows_(tab) {
  var v = sheet_(tab).getDataRange().getValues(), h = v[0];
  return v.slice(1).map(function (r, i) { var o = { _row: i + 2 }; h.forEach(function (k, j) { o[k] = read_(r[j]); }); return o; });
}
function add_(tab, o) { sheet_(tab).appendRow(TABS[tab].map(function (k) { return cell_(o[k]); })); }
function set_(tab, row, o) { Object.keys(o).forEach(function (k) { sheet_(tab).getRange(row, TABS[tab].indexOf(k) + 1).setValue(cell_(o[k])); }); }
function find_(tab, id) { return rows_(tab).filter(function (r) { return r.ID === id; })[0] || null; }
function stopped_(mobile) { return rows_('Stopped').some(function (r) { return ten_(r.Mobile) === ten_(mobile); }); }

var ACTIONS = {
  // true the first time a WhatsApp message ID is seen, false for WhatsApp's repeat deliveries
  firstSeen: function (b) {
    var sh = sheet_('Log'), last = sh.getLastRow(), n = Math.min(500, last - 1);
    if (n > 0 && sh.getRange(last - n + 1, 2, n, 1).getValues().some(function (r) { return String(r[0]) === b.messageId; })) return false;
    add_('Log', { Time: stamp_(), 'Message ID': b.messageId, From: b.from, Type: b.type });
    return true;
  },
  foodGroups: function () { return rows_('Food Advice').map(function (r) { return r.Group; }).filter(String); },
  savePhoto: function (b) {
    var ext = b.mime === 'image/png' ? '.png' : b.mime === 'image/webp' ? '.webp' : '.jpg';
    var blob = Utilities.newBlob(Utilities.base64Decode(b.data), b.mime, 'prescription ' + stamp_().replace(/:/g, '-') + ext);
    return DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('FOLDER')).createFile(blob).getUrl();
  },
  addDraft: function (b) {
    var p = b.patient; p.ID = id_('P'); p.Status = 'Draft'; p['Visit date'] = day_(new Date());
    p['Added by'] = b.from; p['Added at'] = stamp_(); p['Messages allowed'] = '';
    add_('Patients', p); return p;
  },
  openDraft: function (b) {
    var limit = Utilities.formatDate(new Date(Date.now() - 12 * 3600000), TZ, 'yyyy-MM-dd HH:mm:ss');
    var d = rows_('Patients').filter(function (r) { return r.Status === 'Draft' && ten_(r['Added by']) === ten_(b.from) && r['Added at'] > limit; });
    return d.length ? d[d.length - 1] : null;
  },
  patchDraft: function (b) {
    var p = find_('Patients', b.id); if (!p || p.Status !== 'Draft') return null;
    set_('Patients', p._row, b.changes); return find_('Patients', b.id);
  },
  closeDraft: function (b) { // decision: followup | saveonly | cancel
    var p = find_('Patients', b.id);
    if (!p) return { error: 'missing' };
    if (p.Status !== 'Draft') return { error: 'done', status: p.Status, patient: p };
    if (b.decision === 'cancel') { set_('Patients', p._row, { Status: 'Cancelled' }); return { patient: p, planned: [] }; }
    var stopped = stopped_(p.Mobile), allow = b.decision === 'followup' && !stopped;
    set_('Patients', p._row, { Status: 'Saved', 'Messages allowed': allow ? 'YES' : 'NO' });
    var planned = [], today = day_(new Date());
    if (allow) {
      var plan = function (type, due) {
        if (due <= today) due = plusDays_(today, 1);
        add_('Follow-ups', { ID: id_('F'), 'Patient ID': p.ID, Name: p.Name, Mobile: p.Mobile, Type: type, 'Due date': due, Status: 'Pending' });
        planned.push({ type: type, due: due });
      };
      plan('Health check', plusDays_(today, Number(p['Follow-up days']) || 5));
      if (Number(p['Refill days']) > 0) plan('Refill', plusDays_(today, Number(p['Refill days']) - 2));
      if (/^\d{4}-\d\d-\d\d$/.test(p['Next visit']) && p['Next visit'] > today) plan('Next visit', plusDays_(p['Next visit'], -1));
    }
    return { patient: p, planned: planned, stopped: stopped };
  },
  // Marks rows "Sending" before returning them, so the same message can never go out twice.
  claimDue: function (b) {
    var today = day_(new Date()), oldest = plusDays_(today, -3), patients = {}, food = {}, res = [];
    rows_('Patients').forEach(function (p) { patients[p.ID] = p; });
    rows_('Food Advice').forEach(function (f) { food[f.Group.toLowerCase()] = f; });
    rows_('Follow-ups').forEach(function (f) {
      if (res.length >= b.limit || f.Status !== 'Pending' || !f['Due date'] || f['Due date'] > today) return;
      var p = patients[f['Patient ID']];
      if (!p || p.Status !== 'Saved' || p['Messages allowed'].toUpperCase() !== 'YES' || stopped_(p.Mobile)) { set_('Follow-ups', f._row, { Status: 'Cancelled' }); return; }
      if (f['Due date'] < oldest) { set_('Follow-ups', f._row, { Status: 'Missed' }); return; }
      set_('Follow-ups', f._row, { Status: 'Sending' });
      var a = food[p['Food group'].toLowerCase()], ok = a && a['Approved (YES/NO)'].toUpperCase() === 'YES' && a['Approved by'];
      res.push({ id: f.ID, type: f.Type, patient: p, food: ok ? { hi: a['Tips (Hindi)'], en: a['Tips (English)'] } : null });
    });
    return res;
  },
  markSent: function (b) {
    var f = find_('Follow-ups', b.id); if (!f) return false;
    set_('Follow-ups', f._row, b.error ? { Status: 'Failed', Error: b.error } : { Status: 'Sent', 'Sent at': stamp_(), 'Message ID': b.messageId });
    return true;
  },
  deliveryFailed: function (b) {
    var f = rows_('Follow-ups').filter(function (r) { return r['Message ID'] === b.messageId || (b.altId && r['Message ID'] === b.altId); })[0];
    if (!f || f.Status === 'Failed') return null;
    set_('Follow-ups', f._row, { Status: 'Failed', Error: b.error }); return f;
  },
  patientReply: function (b) {
    var since = plusDays_(day_(new Date()), -7);
    var sent = rows_('Follow-ups').filter(function (r) { return r.Status === 'Sent' && ten_(r.Mobile) === ten_(b.from) && r['Sent at'] >= since; });
    if (!sent.length) return null;
    var f = sent.filter(function (r) { return b.contextId && r['Message ID'] === b.contextId; })[0] || sent[sent.length - 1];
    if (b.firstOnly && f['Patient reply']) return null;
    set_('Follow-ups', f._row, { 'Patient reply': (f['Patient reply'] ? f['Patient reply'] + ' | ' : '') + b.text, 'Replied at': stamp_() });
    var p = find_('Patients', f['Patient ID']);
    return { name: f.Name, mobile: f.Mobile, language: p ? p.Language : 'Hindi' };
  },
  stop: function (b) {
    if (!stopped_(b.from)) add_('Stopped', { Mobile: ten_(b.from), 'Stopped at': stamp_() });
    rows_('Follow-ups').forEach(function (f) { if (f.Status === 'Pending' && ten_(f.Mobile) === ten_(b.from)) set_('Follow-ups', f._row, { Status: 'Cancelled' }); });
    return true;
  },
  today: function () {
    var t = day_(new Date()), p = rows_('Patients').filter(function (r) { return r['Visit date'] === t && r.Status !== 'Cancelled'; }), f = rows_('Follow-ups');
    return {
      saved: p.filter(function (r) { return r.Status === 'Saved'; }).map(function (r) { return r.Name; }),
      drafts: p.filter(function (r) { return r.Status === 'Draft'; }).map(function (r) { return r.Name || '(no name)'; }),
      sent: f.filter(function (r) { return r['Sent at'].slice(0, 10) === t; }).length,
      failed: f.filter(function (r) { return r.Status === 'Failed' && r['Due date'] >= plusDays_(t, -3); }).map(function (r) { return r.Name; }),
    };
  },
};
