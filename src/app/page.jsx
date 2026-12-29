import Link from 'next/link';
import Icon from '@/components/Icon';
import Hero from '@/components/Hero';
import AfterVisit from '@/components/AfterVisit';
import { Img, SectionHead, ServiceList, Reviews, Faq, CtaBand } from '@/components/ui';
import { site, callLink, waLink, mapsLink, mapsEmbed } from '@/config/site';
import { PHOTOS } from '@/lib/photo';
import { seo, faqLd, JsonLd } from '@/lib/seo';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { reviews, faqs, storeCats } from '@/data/content';

export const metadata = seo({ title: 'Riddhi Medical, Alwar: 24-Hour Medical Store & Clinic, Bhagwanpura', description: site.description, path: '/' });

export default function Home() {
  return (
    <>
      <Hero />

      <section className="sec">
        <div className="wrap">
          <SectionHead title="Which doctor should I see?" sub="Not sure? Call us and we’ll guide you." />
          <div className="which">
            {doctors.map(d => (
              <article key={d.slug} className={`which-col ${d.accent}`}>
                <h3><Link href={`/doctors/${d.slug}`}>{d.name}</Link></h3>
                <p className="which-role">{d.role}, {d.exp} of experience</p>
                <ul>{d.treats.map(t => <li key={t}>{t}</li>)}</ul>
                <Link className="btn btn-navy" href={`/book?doctor=${d.short}`}><Icon name="cal" size={18} />Book {d.name.replace(' Yadav', '')}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-soft">
        <div className="wrap">
          <SectionHead title="Everything we help with" sub="Doctor visits, medicines, health devices and lab test guidance at one address." />
          <ServiceList items={services} />
        </div>
      </section>

      <section className="store">
        <Img id={PHOTOS.store} alt="Medicines being stocked on pharmacy shelves" className="store-img" sizes="(max-width: 960px) 100vw, 50vw" />
        <div className="store-bd">
          <h2 className="h2">Need medicine at 2 am? The store is open.</h2>
          <p className="lead">Send a clear photo of your prescription. We’ll check what’s in stock and tell you when to come. Prescription medicines are given only against a valid prescription.</p>
          <ul className="store-list">{storeCats.map(c => <li key={c.name}>{c.name}</li>)}</ul>
          <div className="row-btns">
            <a className="btn btn-wa btn-lg" href={waLink(`Hello ${site.name}! I’d like to check availability of these medicines:`)} target="_blank" rel="noopener"><Icon name="wa" size={22} />Send prescription</a>
            <Link className="btn btn-glass btn-lg" href="/medical-store">See what we stock</Link>
          </div>
        </div>
      </section>

      <AfterVisit />

      <section className="sec sec-soft">
        <div className="wrap">
          <SectionHead title="What families say" sub={`Rated ${site.rating} on Google`} />
          <Reviews items={reviews} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap split top">
          <div><SectionHead title="Common questions" /><Faq items={faqs} /></div>
          <div className="visit">
            <iframe className="visit-map" src={mapsEmbed()} title={`Map to ${site.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="visit-bd">
              <h3>Visit us in Bhagwanpura</h3>
              <p className="vline"><Icon name="pin" size={20} /><span>{site.address.line1},<br />{site.address.line2}</span></p>
              <p className="vline"><Icon name="clock" size={20} /><span>{site.hoursLong}</span></p>
              <p className="vline"><Icon name="phone" size={20} /><a href={callLink()}>{site.phoneDisplay}</a></p>
              <a className="btn btn-navy" href={mapsLink()} target="_blank" rel="noopener"><Icon name="pin" size={18} />Get directions</a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqLd(faqs)} />
    </>
  );
}
