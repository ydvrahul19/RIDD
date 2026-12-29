import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { site, NAV, callLink, waLink, mapsLink } from '@/config/site';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <Logo light />
          <p className="ftr-about">Alwar’s trusted clinic and medical store since {site.since}. Quality medicines, experienced doctors and a caring team — for every age.</p>
          <p className="hi ftr-hi">{site.taglineHi}</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            {NAV.slice(1).map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}
            {doctors.map(d => <li key={d.slug}><Link href={`/doctors/${d.slug}`}>{d.name}</Link></li>)}
            <li><Link href="/hi" className="hi" lang="hi">हिन्दी</Link></li>
            <li><Link href="/book">Book appointment</Link></li>
            <li><Link href="/privacy-policy">Privacy policy</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p className="fline"><Icon name="phone" size={17} /><a href={callLink()}>{site.phoneDisplay}</a></p>
          <p className="fline"><Icon name="wa" size={17} /><a href={waLink()} target="_blank" rel="noopener">WhatsApp us</a></p>
          <p className="fline"><Icon name="mail" size={17} /><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="fline"><Icon name="pin" size={17} /><a href={mapsLink()} target="_blank" rel="noopener">{site.address.line1}, {site.address.line2}</a></p>
          <p className="fline"><Icon name="clock" size={17} /><span>{site.hoursLong}</span></p>
        </div>
      </div>
      <div className="wrap ftr-bot">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span>In an emergency call <b>108</b></span>
      </div>
    </footer>
  );
}
