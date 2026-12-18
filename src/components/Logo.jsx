import Link from 'next/link';
import { site } from '@/config/site';

export default function Logo({ light }) {
  return (
    <Link href="/" className={`brand ${light ? 'light' : ''}`} aria-label={`${site.name} — home`}>
      <img src="/images/logo-mark.svg" alt="" width="46" height="46" />
      <span><b>{site.name}</b><small>{site.tagline} · Alwar</small></span>
    </Link>
  );
}
