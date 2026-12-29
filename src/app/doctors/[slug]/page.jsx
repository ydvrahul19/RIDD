import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { PageHero, CtaBand } from '@/components/ui';
import { doctors, getDoctor } from '@/data/doctors';
import { getService } from '@/data/services';
import { seo } from '@/lib/seo';
import { site, waLink, callLink } from '@/config/site';
import { PHOTOS } from '@/lib/photo';

export const generateStaticParams = () => doctors.map(d => ({ slug: d.slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }) {
  const d = getDoctor((await params).slug);
  return d ? seo({ title: d.seoTitle, description: d.seoDesc, path: `/doctors/${d.slug}`, image: d.photo }) : {};
}

export default async function Doctor({ params }) {
  const d = getDoctor((await params).slug);
  if (!d) notFound();
  const svc = getService(d.service);
  return (
    <>
      <PageHero path={`/doctors/${d.slug}`} title={d.name} sub={d.title} crumbs={[['/doctors', 'Doctors'], [null, d.name]]} img={d.accent === 'rose' ? PHOTOS.ultrasound : PHOTOS.bp} />
      <section className="sec">
        <div className="wrap profile">
          <aside className={`p-card ${d.accent}`}>
            <picture><source srcSet={d.webp} type="image/webp" /><img src={d.photo} alt={d.name} style={{ objectPosition: d.pos }} /></picture>
            <div className="p-card-bd">
              <span className="role">{d.role}</span>
              <h2>{d.name}</h2>
              <div className="p-facts"><div><b>{d.exp}</b><span>Experience</span></div><div><b>{d.since}</b><span>Practising since</span></div></div>
              <Link className="btn btn-navy btn-lg btn-block" href={`/book?doctor=${d.short}`}><Icon name="cal" size={20} />Book appointment</Link>
              <a className="btn btn-wa btn-block" href={waLink(`Hello ${site.name}! I would like to consult ${d.name}. Please share available timings.`)} target="_blank" rel="noopener"><Icon name="wa" size={20} />Ask timings on WhatsApp</a>
              <a className="btn btn-ghost btn-block" href={callLink()}><Icon name="phone" size={18} />{site.phoneDisplay}</a>
            </div>
          </aside>
          <div className="p-main">
            <h2 className="h3">About {d.name}</h2>
            {d.bio.map(p => <p key={p.slice(0, 20)} className="p-text">{p}</p>)}
            <h2 className="h3">Highlights</h2>
            <ul className="ticks two">{d.highlights.map(h => <li key={h}><Icon name="check" size={18} />{h}</li>)}</ul>
            <h2 className="h3">Hospital experience</h2>
            <div className="chips">{d.hospitals.map(h => <span key={h}><Icon name="hosp" size={17} />{h}</span>)}</div>
            <h2 className="h3">Consults for</h2>
            <div className="chips">{d.treats.map(t => <span key={t}><Icon name="plus" size={16} />{t}</span>)}</div>
            {svc && <Link className="p-svc" href={`/services/${svc.slug}`}><span className={`qi t-${svc.color}`}><Icon name={svc.icon} /></span><span><b>{svc.name}</b><small>See service details</small></span><Icon name="arrow" size={20} /></Link>}
            {d.short === 'sarita' && <p className="note-box"><Icon name="clock" size={18} />Dr. Sarita Yadav also serves at Sanjeevni Hospital, Kotputli. Please call or WhatsApp to check her consultation days at Riddhi Medical.</p>}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
