'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { NAV, site, callLink, waLink, mapsLink } from '@/config/site';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const on = () => setScrolled(window.scrollY > 8); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on); }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const on = href => (href === '/' ? path === '/' : path?.startsWith(href));

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <a href={mapsLink()} target="_blank" rel="noopener" className="tb-addr"><Icon name="pin" size={15} />{site.address.line1}, Bhagwanpura, Alwar</a>
          <span className="tb-r"><i className="live" />{site.hours}<span className="dot">·</span><a href={`mailto:${site.email}`} className="tb-mail">{site.email}</a><span className="dot tb-mail">·</span><a href={callLink()}><b>{site.phoneDisplay}</b></a></span>
        </div>
      </div>
      <header className={`hdr ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap hdr-in">
          <Logo />
          <nav className="nav" aria-label="Main">
            {NAV.map(([href, label]) => <Link key={href} href={href} className={on(href) ? 'on' : ''}>{label}</Link>)}
          </nav>
          <Link href="/book" className="btn btn-cyan hdr-btn"><Icon name="cal" size={18} />Book Appointment</Link>
          <button className="burger" onClick={() => setOpen(o => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </header>
      <div className={`mnav ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav className="wrap" aria-label="Mobile">
          {[...NAV, ['/book', 'Book Appointment']].map(([href, label]) => (
            <Link key={href} href={href} className={`lnk ${on(href) ? 'on' : ''}`}>{label}<Icon name="arrow" size={20} /></Link>
          ))}
          <div className="acts">
            <a className="btn btn-navy btn-lg" href={callLink()}><Icon name="phone" size={20} />Call {site.phoneDisplay}</a>
            <a className="btn btn-wa btn-lg" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp us</a>
          </div>
        </nav>
      </div>
    </>
  );
}
