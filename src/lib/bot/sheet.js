import 'server-only';
import { cfg } from './config';
export async function sheet(action, data = {}) {
  const r = await fetch(cfg.sheetUrl, { method: 'POST', redirect: 'follow', signal: AbortSignal.timeout(40000), headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...data, action, secret: cfg.sheetSecret }) });
  let j; try { j = await r.json(); } catch { throw new Error(`Google Sheet did not answer correctly (${r.status}). Check the web app access setting.`); }
  if (!j.ok) throw new Error(`Google Sheet: ${j.error}`);
  return j.result;
}
