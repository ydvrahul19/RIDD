import 'server-only';
import { cfg, ten } from './config';
import { TEMPLATES } from './templates.mjs';

async function send(payload) {
  if (cfg.ycloudKey) return sendYCloud(payload);
  const r = await fetch(`${cfg.graph}/${cfg.phoneId}/messages`, {
    method: 'POST', signal: AbortSignal.timeout(15000),
    headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', ...payload }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`WhatsApp ${r.status}: ${j.error?.message || 'send failed'}`);
  return j.messages?.[0]?.id || '';
}
async function sendYCloud(payload) {
  const r = await fetch(`${cfg.ycloudBase}/whatsapp/messages/sendDirectly`, {
    method: 'POST', signal: AbortSignal.timeout(20000),
    headers: { 'X-API-Key': cfg.ycloudKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, from: `+91${cfg.botNumber}`, to: `+${payload.to}` }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.status === 'failed') throw new Error(`YCloud ${r.status}: ${j.whatsappApiError?.message || j.errorMessage || j.error?.message || 'send failed'}`);
  return j.wamid || j.id || '';
}
const to = n => `91${ten(n)}`;
export const sendText = (n, body) => send({ to: to(n), type: 'text', text: { body: body.slice(0, 4000), preview_url: false } });
export const sendButtons = (n, body, buttons) => send({
  to: to(n), type: 'interactive',
  interactive: { type: 'button', body: { text: body }, action: { buttons: buttons.map(([id, title]) => ({ type: 'reply', reply: { id, title } })) } },
});
// Template values may not contain line breaks, tabs or long runs of spaces.
const flat = v => String(v || '-').replace(/\s+/g, ' ').trim().slice(0, 500) || '-';
export function sendTemplate(n, name, lang, values) {
  const components = [{ type: 'body', parameters: values.map(v => ({ type: 'text', text: flat(v) })) }];
  if (TEMPLATES[name].buttons) ['better', 'same', 'worse'].forEach((p, i) => components.push({ type: 'button', sub_type: 'quick_reply', index: String(i), parameters: [{ type: 'payload', payload: p }] }));
  return send({ to: to(n), type: 'template', template: { name, language: { code: lang }, components } });
}
export async function getPhoto({ id, link, mime_type }) {
  if (cfg.ycloudKey) {
    if (new URL(link).origin !== new URL(cfg.ycloudBase).origin) throw new Error('Unexpected photo address');
    const r = await fetch(link, { headers: { 'X-API-Key': cfg.ycloudKey }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`Photo download failed (${r.status})`);
    return { mime: (mime_type || 'image/jpeg').split(';')[0], data: Buffer.from(await r.arrayBuffer()).toString('base64') };
  }
  const auth = { headers: { Authorization: `Bearer ${cfg.token}` }, signal: AbortSignal.timeout(20000) };
  const info = await (await fetch(`${cfg.graph}/${encodeURIComponent(id)}`, auth)).json();
  if (!info.url) throw new Error('Could not get the photo from WhatsApp');
  const r = await fetch(info.url, auth);
  if (!r.ok) throw new Error(`Photo download failed (${r.status})`);
  return { mime: (info.mime_type || 'image/jpeg').split(';')[0], data: Buffer.from(await r.arrayBuffer()).toString('base64') };
}
