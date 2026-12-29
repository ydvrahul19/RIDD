// Sends the message wording to Meta for approval. Run once:  node --env-file=.env.local scripts/create-templates.mjs
import { TEMPLATES, FOOTER } from '../src/lib/bot/templates.mjs';
const { YCLOUD_API_KEY: yc, YCLOUD_API_BASE = 'https://api.ycloud.com/v2', WHATSAPP_TOKEN, WHATSAPP_BUSINESS_ACCOUNT_ID: waba, WHATSAPP_API_BASE = 'https://graph.facebook.com/v23.0' } = process.env;
if (!(yc || WHATSAPP_TOKEN) || !waba) { console.error('Add YCLOUD_API_KEY (or WHATSAPP_TOKEN) and WHATSAPP_BUSINESS_ACCOUNT_ID to .env.local first.'); process.exit(1); }
for (const [name, t] of Object.entries(TEMPLATES)) for (const language of t.enOnly ? ['en'] : ['hi', 'en']) {
  const components = [{ type: 'BODY', text: t[language], example: { body_text: [t.example] } }];
  if (!t.enOnly) components.push({ type: 'FOOTER', text: FOOTER[language] });
  if (t.buttons) components.push({ type: 'BUTTONS', buttons: t.buttons[language].map(text => ({ type: 'QUICK_REPLY', text })) });
  const body = { name, language, category: 'UTILITY', components };
  const r = yc
    ? await fetch(`${YCLOUD_API_BASE}/whatsapp/templates`, { method: 'POST', headers: { 'X-API-Key': yc, 'Content-Type': 'application/json' }, body: JSON.stringify({ wabaId: waba, ...body }) })
    : await fetch(`${WHATSAPP_API_BASE}/${waba}/message_templates`, { method: 'POST', headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  console.log(`${name} (${language}):`, r.ok ? `${j.status}, category ${j.category || 'UTILITY'}` : `ERROR ${j.error?.error_user_msg || j.error?.whatsappApiError?.message || j.error?.message}`);
}
if (!yc) {
  // Lets your Meta app receive this WhatsApp account's messages. Without this the webhook stays silent.
  const sub = await fetch(`${WHATSAPP_API_BASE}/${waba}/subscribed_apps`, { method: 'POST', headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` } });
  console.log('Message delivery to the bot:', sub.ok ? 'connected' : `ERROR ${(await sub.json()).error?.message}`);
}
