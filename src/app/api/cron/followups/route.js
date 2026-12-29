import { cfg } from '@/lib/bot/config';
import { sendDue } from '@/lib/bot/flow';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';
// Vercel runs this every morning (see vercel.json) and sends the CRON_SECRET by itself.
export async function GET(req) {
  if (!cfg.cronSecret || req.headers.get('authorization') !== `Bearer ${cfg.cronSecret}`) return new Response('Forbidden', { status: 403 });
  try { return Response.json(await sendDue()); } catch (e) { console.error('followups', e.message); return Response.json({ error: 'failed, see logs' }, { status: 500 }); }
}
