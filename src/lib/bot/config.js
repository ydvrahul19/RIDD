import 'server-only';
import { site } from '@/config/site';
const list = v => (v || '').split(',').map(s => s.replace(/\D/g, '')).filter(s => s.length >= 10);
export const cfg = {
  // YCloud = the partner that lets the bot share a number with the WhatsApp Business app. Leave empty to use Meta directly.
  get ycloudKey() { return process.env.YCLOUD_API_KEY; },
  get ycloudSecret() { return process.env.YCLOUD_WEBHOOK_SECRET; },
  get ycloudBase() { return process.env.YCLOUD_API_BASE || 'https://api.ycloud.com/v2'; },
  get botNumber() { return ten(process.env.BOT_NUMBER || site.phone); },
  get token() { return process.env.WHATSAPP_TOKEN; },
  get phoneId() { return process.env.WHATSAPP_PHONE_ID; },
  get appSecret() { return process.env.WHATSAPP_APP_SECRET; },
  get verifyToken() { return process.env.WHATSAPP_VERIFY_TOKEN; },
  get staff() { return list(process.env.STAFF_NUMBERS); },
  get sheetUrl() { return process.env.SHEET_URL; },
  get sheetSecret() { return process.env.SHEET_SECRET; },
  get aiKey() { return process.env.ANTHROPIC_API_KEY; },
  get aiModel() { return process.env.AI_MODEL || 'claude-sonnet-5-6'; },
  get cronSecret() { return process.env.CRON_SECRET; },
  get graph() { return process.env.WHATSAPP_API_BASE || 'https://graph.facebook.com/v23.0'; },
  get aiBase() { return process.env.ANTHROPIC_API_BASE || 'https://api.anthropic.com'; },
};
export const ten = v => String(v || '').replace(/\D/g, '').slice(-10);
export const isStaff = from => cfg.staff.some(s => ten(s) === ten(from));
