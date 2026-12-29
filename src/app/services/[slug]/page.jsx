import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { PageHero, Img, Faq, ServiceList, CtaBand } from '@/components/ui';
import { services, getService } from '@/data/services';
import { getDoctor } from '@/data/doctors';
import { seo, faqLd, JsonLd } from '@/lib/seo';
import { site, waLink, callLink } from '@/config/site';

export const generateStaticParams = () => services.map(s => ({ slug: s.slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }) {
  const s = getService((await params).slug);
  return s ? seo({ title: s.seoTitle, description: `${s.short} At Riddhi Medical, Bhagwanpura, Alwar.`, path: `/services/${s.slug}` }) : {};
}

export default async function Service({ params }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const doc = s.doctor && getDoctor(s.doctor);
  const others = services.filter(x => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <PageHero path={`/services/${s.slug}`} title={s.name} sub={s.short} crumbs={[['/services', 'Services'], [null, s.name]]} img={s.photo} />
      <section className="sec">
        <div className="wrap svc-detail">
          <div>
            <div className="svc-photo"><Img id={s.photo} alt={s.name} sizes="(max-width: 960px) 100vw, 60vw" /></div>
            <p className="lead" style={{ marginTop: 28 }}>{s.intro}</p>
            <h2 className="h3">What’s included</h2>
            <ul className="ticks two">{s.includes.map(i => <li key={i}><Icon name="check" size={18} />{i}</li>)}</ul>
            <h2 className="h3">Common questions</h2>
            <Faq items={s.faqs} />
            <JsonLd data={faqLd(s.faqs)} />
            {doc && (
              <Link href={`/doctors/${doc.slug}`} className="svc-doc">
                <picture><source srcSet={doc.webp} type="image/webp" /><img src={doc.photo} alt="" style={{ objectPosition: doc.pos }} /></picture>
                <span><small>Your doctor</small><b>{doc.name}</b><span>{doc.role} · {doc.exp}</span></span>
                <Icon name="arrow" size={20} />
              </Link>
            )}
          </div>
          <aside className="svc-aside">
            <span className={`qi big t-${s.color}`}><Icon name={s.icon} size={28} /></span>
            <h3>{s.name}</h3>
            <div className="chips">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
            {doc ? <Link className="btn btn-navy btn-lg btn-block" href={`/book?doctor=${doc.short}`}><Icon name="cal" size={20} />Book appointment</Link>
              : <Link className="btn btn-navy btn-lg btn-block" href="/book?doctor=pharmacy"><Icon name="cal" size={20} />Send an enquiry</Link>}
            <a className="btn btn-wa btn-block" href={waLink(`Hello ${site.name}! I’d like to know more about: ${s.name}.`)} target="_blank" rel="noopener"><Icon name="wa" size={20} />Ask on WhatsApp</a>
            <a className="btn btn-ghost btn-block" href={callLink()}><Icon name="phone" size={18} />{site.phoneDisplay}</a>
            <p className="aside-note"><Icon name="clock" size={16} />{site.hoursLong}</p>
          </aside>
        </div>
      </section>
      <section className="sec sec-soft">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: 28 }}>Other services</h2>
          <ServiceList items={others} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
