import { createHmac, timingSafeEqual } from 'node:crypto';
import { after } from 'next/server';
import { cfg, ten } from '@/lib/bot/config';
import { handleMessage, handleStatus } from '@/lib/bot/flow';

export const maxDuration = 60;

// Meta calls this once when you save the webhook address.
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  if (cfg.verifyToken && q.get('hub.mode') === 'subscribe' && q.get('hub.verify_token') === cfg.verifyToken) return new Response(q.get('hub.challenge') || '', { headers: { 'Content-Type': 'text/plain' } });
  return new Response('Forbidden', { status: 403 });
}
// YCloud format: "t=TIMESTAMP,s=SIGNATURE" over "TIMESTAMP.body"
function signedYCloud(raw, header) {
  const p = Object.fromEntries((header || '').split(',').map(x => x.trim().split('=')));
  if (!cfg.ycloudSecret || !p.t || !p.s) return false;
  const a = Buffer.from(p.s), b = Buffer.from(createHmac('sha256', cfg.ycloudSecret).update(`${p.t}.`).update(raw).digest('hex'));
  return a.length === b.length && timingSafeEqual(a, b) && Math.abs(Date.now() / 1000 - Number(p.t)) < 86400;
}
async function fromYCloud(e) {
  const m = e.whatsappInboundMessage, s = e.whatsappMessage;
  if (e.type === 'whatsapp.inbound_message.received' && m && !m.groupId && ten(m.to) === cfg.botNumber) await handleMessage({ ...m, id: m.wamid || m.id }, m.to);
  if (e.type === 'whatsapp.message.updated' && s && ten(s.from) === cfg.botNumber) await handleStatus({ id: s.wamid || s.id, altId: s.id, status: s.status, errors: [{ title: s.whatsappApiError?.message || s.errorMessage || 'not delivered' }] });
}
function signed(raw, header) {
  if (!cfg.appSecret || !header) return false;
  const a = Buffer.from(header), b = Buffer.from('sha256=' + createHmac('sha256', cfg.appSecret).update(raw).digest('hex'));
  return a.length === b.length && timingSafeEqual(a, b);
}
export async function POST(req) {
  const raw = Buffer.from(await req.arrayBuffer());
  if (cfg.ycloudKey) {
    if (!signedYCloud(raw, req.headers.get('ycloud-signature'))) return new Response('Forbidden', { status: 403 });
    let event; try { event = JSON.parse(raw); } catch { return new Response('Bad request', { status: 400 }); }
    after(() => fromYCloud(event).catch(e => console.error('ycloud', e.message)));
    return new Response('OK');
  }
  if (!signed(raw, req.headers.get('x-hub-signature-256'))) return new Response('Forbidden', { status: 403 });
  let body; try { body = JSON.parse(raw); } catch { return new Response('Bad request', { status: 400 }); }
  // Answer WhatsApp straight away, then do the slow work.
  after(async () => {
    for (const { field, value } of (body.entry || []).flatMap(e => e.changes || [])) {
      if (field !== 'messages' || value?.metadata?.phone_number_id !== cfg.phoneId) continue;
      for (const m of value.messages || []) await handleMessage(m, value.metadata.display_phone_number).catch(e => console.error('message', e.message));
      for (const s of value.statuses || []) await handleStatus(s).catch(e => console.error('status', e.message));
    }
  });
  return new Response('OK');
}
