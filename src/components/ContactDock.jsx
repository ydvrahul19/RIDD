import Link from 'next/link';
import Icon from './Icon';
import { site, callLink, waLink } from '@/config/site';

// Floating Call + WhatsApp (desktop) and a bottom bar (phones).
export default function ContactDock() {
  return (
    <>
      <div className="fab">
        <a className="fab-call" href={callLink()} aria-label={`Call ${site.name}`} title={site.phoneDisplay}><Icon name="phone" size={22} /></a>
        <a className="fab-wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon name="wa" size={28} />WhatsApp</a>
      </div>
      <nav className="mbar" aria-label="Quick contact">
        <a className="m-call" href={callLink()}><Icon name="phone" size={20} />Call</a>
        <a className="m-wa" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp</a>
        <Link className="m-book" href="/book"><Icon name="cal" size={20} />Book</Link>
      </nav>
    </>
  );
}
