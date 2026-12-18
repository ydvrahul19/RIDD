import Link from 'next/link';
import Icon from './Icon';
import { photo } from '@/lib/photo';
import { site, callLink, waLink } from '@/config/site';

export function Img({ id, alt, className, sizes = '(max-width: 760px) 100vw, 50vw', eager, style }) {
  const p = photo(id);
  return <img className={className} src={p.src} srcSet={p.srcSet} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} style={style} />;
}

export function PageHero({ title, sub, crumbs = [], img }) {
  return (
    <section className="phero">
      {img && <Img id={img} alt="" className="phero-img" sizes="100vw" eager />}
      <div className="phero-shade" />
      <div className="wrap phero-in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map(([href, label]) => <span key={label}><i>/</i>{href ? <Link href={href}>{label}</Link> : label}</span>)}
        </nav>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </section>
  );
}

export function Eyebrow({ icon = 'plus', children, tone }) {
  return <span className={`eyebrow ${tone || ''}`}><Icon name={icon} size={15} />{children}</span>;
}

export function SectionHead({ eyebrow, icon, title, sub, center, tone }) {
  return (
    <div className={`shead ${center ? 'center' : ''}`}>
      {eyebrow && <Eyebrow icon={icon} tone={tone}>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function ServiceCard({ s }) {
  return (
    <Link href={`/services/${s.slug}`} className="scard">
      <div className="scard-img"><Img id={s.photo} alt="" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /><span className={`scard-ic t-${s.color}`}><Icon name={s.icon} size={24} /></span></div>
      <div className="scard-bd">
        <h3>{s.name}</h3>
        <p>{s.short}</p>
        <span className="more">Learn more <Icon name="arrow" size={16} /></span>
      </div>
    </Link>
  );
}

export function DoctorCard({ d }) {
  return (
    <article className={`dcard ${d.accent}`}>
      <Link href={`/doctors/${d.slug}`} className="dcard-photo" aria-label={`${d.name} — profile`}>
        <picture><source srcSet={d.webp} type="image/webp" /><img src={d.photo} alt={d.name} loading="lazy" style={{ objectPosition: d.pos }} /></picture>
      </Link>
      <div className="dcard-bd">
        <span className="role">{d.role}</span>
        <h3><Link href={`/doctors/${d.slug}`}>{d.name}</Link></h3>
        <ul className="dcard-list">{d.highlights.slice(0, 3).map(h => <li key={h}><Icon name="check" size={16} />{h}</li>)}</ul>
        <div className="row-btns">
          <Link className="btn btn-navy" href={`/book?doctor=${d.short}`}><Icon name="cal" size={18} />Book visit</Link>
          <Link className="btn btn-ghost" href={`/doctors/${d.slug}`}>View profile</Link>
        </div>
      </div>
    </article>
  );
}

export function Reviews({ items }) {
  return (
    <div className="revs">
      {items.map((r, i) => (
        <figure className="rev" key={r.name}>
          <Icon name="quote" size={34} className="rev-q" />
          <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
          <blockquote>{r.text}</blockquote>
          <figcaption><span className={`av av${i}`}>{r.name[0]}</span><span><b>{r.name}</b><small>{r.where}</small></span></figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>)}
    </div>
  );
}

export function CtaBand({ title = 'Need a doctor or medicines? We’re open right now.', text = 'Call or WhatsApp Riddhi Medical any time — day or night.' }) {
  return (
    <section className="wrap">
      <div className="cta">
        <svg className="cta-cross" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" /></svg>
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="row-btns">
          <a className="btn btn-white btn-lg" href={callLink()}><Icon name="phone" size={20} />{site.phoneDisplay}</a>
          <a className="btn btn-wa btn-lg" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
