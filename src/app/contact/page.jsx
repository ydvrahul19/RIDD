import Icon from '@/components/Icon';
import ContactForm from '@/components/ContactForm';
import { PageHero, Faq } from '@/components/ui';
import { seo } from '@/lib/seo';
import { site, callLink, waLink, mapsLink, mapsEmbed } from '@/config/site';
import { faqs } from '@/data/content';
import { PHOTOS } from '@/lib/photo';

export const metadata = seo({ title: 'Contact Riddhi Medical, Tijara Road, Bhagwanpura, Alwar', description: 'Address, map, phone and WhatsApp for Riddhi Medical: B-97 Ganpati Vihar, Tijara Road, Bhagwanpura, Alwar 301001. Open 24 hours.', path: '/contact' });

export default function Contact() {
  const cards = [
    { ic: 'phone', t: 't-navy', title: 'Call us', val: site.phoneDisplay, href: callLink() },
    { ic: 'wa', t: 't-wa', title: 'WhatsApp', val: 'Message us any time', href: waLink(), ext: true },
    { ic: 'mail', t: 't-rose', title: 'Email', val: site.email, href: `mailto:${site.email}` },
    { ic: 'clock', t: 't-mint', title: 'Hours', val: site.hoursLong },
  ];
  return (
    <>
      <PageHero path="/contact" title="Contact us" sub="We’re here for you — reach out any time and we’ll get back to you quickly." crumbs={[[null, 'Contact']]} img={PHOTOS.pharmacy} />
      <section className="sec">
        <div className="wrap">
          <div className="ccards">
            {cards.map(c => {
              const inner = <><span className={`qi ${c.t}`}><Icon name={c.ic} size={c.ic === 'wa' ? 24 : 22} /></span><span><b>{c.title}</b><small>{c.val}</small></span></>;
              return c.href ? <a key={c.title} className="ccard" href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})}>{inner}</a> : <div key={c.title} className="ccard">{inner}</div>;
            })}
          </div>
          <div className="contact">
            <ContactForm />
            <div className="visit">
              <iframe className="visit-map" src={mapsEmbed()} title={`Map to ${site.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="visit-bd">
                <h3>{site.name} — Bhagwanpura</h3>
                <p className="vline"><Icon name="pin" size={20} /><span>{site.address.line1},<br />{site.address.line2}</span></p>
                <a className="btn btn-navy" href={mapsLink()} target="_blank" rel="noopener"><Icon name="pin" size={18} />Get directions on Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec-soft">
        <div className="wrap narrow"><h2 className="h2 center" style={{ marginBottom: 28 }}>Frequently asked questions</h2><Faq items={faqs} /></div>
      </section>
    </>
  );
}
