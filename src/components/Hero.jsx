import Link from 'next/link';
import Icon from './Icon';
import { site, callLink, waLink } from '@/config/site';
import { doctors } from '@/data/doctors';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <h1>Alwar’s 24‑hour clinic and medical store</h1>
          <p className="hi hero-hi" lang="hi">डॉक्टर और दवा एक ही जगह, दिन-रात।</p>
          <p className="hero-text">A senior physician, a gynaecologist and 500+ genuine medicines on Tijara Road, Bhagwanpura. Call before you come and we’ll confirm the doctor’s timing.</p>
          <div className="row-btns">
            <a className="btn btn-wa btn-lg" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp us</a>
            <a className="btn btn-glass btn-lg" href={callLink()}><Icon name="phone" size={20} />{site.phoneDisplay}</a>
          </div>
        </div>
        <div className="hero-docs">
          {doctors.map((d, i) => (
            <Link key={d.slug} href={`/book?doctor=${d.short}`} className="hero-doc">
              <picture><source srcSet={d.webp} type="image/webp" /><img src={d.photo} alt={`${d.name}, ${d.role} in Alwar`} width="800" height="1000" fetchPriority={i === 0 ? 'high' : undefined} style={{ objectPosition: d.pos }} /></picture>
              <span className="hero-doc-bd"><b>{d.name}</b><small>{d.role}</small><em>Book a visit</em></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
