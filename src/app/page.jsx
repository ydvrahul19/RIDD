import Link from 'next/link';
import Icon from '@/components/Icon';
import HeroSlider from '@/components/HeroSlider';
import { Img, SectionHead, Eyebrow, ServiceCard, DoctorCard, Reviews, Faq, CtaBand } from '@/components/ui';
import { site, callLink, waLink, mapsLink, mapsEmbed } from '@/config/site';
import { PHOTOS } from '@/lib/photo';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { stats, reasons, steps, conditions, reviews, faqs, storeCats } from '@/data/content';

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Quick info bar */}
      <div className="wrap quick-wrap">
        <div className="quick">
          <a href={callLink()}><span className="qi t-navy"><Icon name="phone" /></span><span><b>Call us 24 × 7</b><small>{site.phoneDisplay}</small></span></a>
          <a href={waLink()} target="_blank" rel="noopener"><span className="qi t-wa"><Icon name="wa" size={24} /></span><span><b>WhatsApp</b><small>Send prescription or query</small></span></a>
          <Link href="/book"><span className="qi t-cyan"><Icon name="cal" /></span><span><b>Book appointment</b><small>Choose your doctor</small></span></Link>
          <a href={mapsLink()} target="_blank" rel="noopener"><span className="qi t-mint"><Icon name="pin" /></span><span><b>Get directions</b><small>Bhagwanpura, Alwar</small></span></a>
        </div>
      </div>

      {/* Welcome */}
      <section className="sec">
        <div className="wrap split">
          <div className="collage">
            <Img id={PHOTOS.bp2} alt="Blood pressure check during a consultation" className="collage-a" />
            <Img id={PHOTOS.pharmacy} alt="Medicines on the pharmacy shelves" className="collage-b" sizes="(max-width: 760px) 50vw, 25vw" />
            <div className="collage-badge"><b>{site.since}</b><span>Caring for Alwar<br />families since</span></div>
          </div>
          <div>
            <Eyebrow icon="heart">Welcome to {site.name}</Eyebrow>
            <h2 className="h2">Alwar’s trusted clinic and medical store</h2>
            <p className="lead">Riddhi Medical brings experienced doctors and a complete, genuine medical store together under one roof in Bhagwanpura — so your family gets the right diagnosis and the right medicines, at any hour.</p>
            <p className="mission">“Your health, our priority — every single day, for every patient who walks through our doors.”<span className="hi">हर दिन, हर मरीज़ के लिए।</span></p>
            <ul className="ticks two">
              {['Open 24 hours, 7 days', 'Ex-Army senior physician', 'Women’s health & pregnancy care', '500+ genuine medicines'].map(t => <li key={t}><Icon name="check" size={18} />{t}</li>)}
            </ul>
            <div className="row-btns" style={{ marginTop: 28 }}>
              <Link className="btn btn-navy btn-lg" href="/about">About us <Icon name="arrow" size={18} /></Link>
              <a className="btn btn-ghost btn-lg" href={callLink()}><Icon name="phone" size={18} />{site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="sec sec-soft">
        <div className="wrap">
          <div className="shead-row">
            <SectionHead eyebrow="Our services" icon="hosp" title="Complete care for your family" sub="Consultations, medicines, health products and diagnostics — all in one place." />
            <Link className="btn btn-ghost" href="/services">All services <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="sgrid">{services.slice(0, 6).map(s => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>

      {/* Why us + stats */}
      <section className="sec sec-navy">
        <div className="wrap">
          <SectionHead eyebrow="Why Riddhi Medical" icon="shield" title="Care you can count on — any time" center tone="dark" />
          <div className="why">
            {reasons.map(r => <div key={r.title}><span className="why-ic"><Icon name={r.icon} size={26} /></span><h3>{r.title}</h3><p>{r.text}</p></div>)}
          </div>
          <div className="stats">
            {stats.map(s => <div key={s.label}><b>{s.n.toLocaleString('en-IN')}<em>{s.suffix}</em></b><span>{s.label}</span></div>)}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="sec">
        <div className="wrap">
          <div className="shead-row">
            <SectionHead eyebrow="Our doctors" icon="steth" title="Experienced doctors who listen" sub="A senior general physician and a dedicated gynaecologist — caring for Alwar’s families." />
            <Link className="btn btn-ghost" href="/doctors">Meet the team <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="dgrid">{doctors.map(d => <DoctorCard key={d.slug} d={d} />)}</div>
        </div>
      </section>

      {/* Process */}
      <section className="sec sec-soft">
        <div className="wrap">
          <SectionHead eyebrow="How it works" icon="chart" title="Simple, caring and quick" center />
          <ol className="steps">
            {steps.map((s, i) => <li key={s.title}><span className="step-n">{i + 1}</span><span className="step-ic"><Icon name={s.icon} size={24} /></span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
          <div className="conds">
            <p className="conds-t">We help with</p>
            {conditions.map(([ic, t]) => <span key={t}><Icon name={ic} size={18} />{t}</span>)}
          </div>
        </div>
      </section>

      {/* Store */}
      <section className="sec">
        <div className="wrap split flip">
          <div>
            <Eyebrow icon="pill">Medical store</Eyebrow>
            <h2 className="h2">500+ genuine medicines &amp; health products</h2>
            <p className="lead">Prescription medicines, supplements, baby care, health devices and first aid — all quality-assured brands. Send your prescription on WhatsApp and we’ll keep it ready.</p>
            <div className="chips">{storeCats.slice(0, 6).map(c => <span key={c.name}><Icon name={c.icon} size={17} />{c.name}</span>)}</div>
            <div className="row-btns" style={{ marginTop: 26 }}>
              <a className="btn btn-wa btn-lg" href={waLink(`Hello ${site.name}! I’d like to check availability of these medicines:`)} target="_blank" rel="noopener"><Icon name="wa" size={22} />Send prescription</a>
              <Link className="btn btn-ghost btn-lg" href="/medical-store">Browse categories</Link>
            </div>
          </div>
          <div className="photo-frame">
            <Img id={PHOTOS.store} alt="Medicines being stocked on store shelves" />
            <div className="pf-card"><span className="qi t-mint"><Icon name="shield" /></span><span><b>100% genuine</b><small>Quality-assured brands</small></span></div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="sec sec-soft">
        <div className="wrap">
          <SectionHead eyebrow="Patient stories" icon="star" title="Loved by families in Alwar" center />
          <div className="rating"><b>{site.rating}</b><span className="stars">★★★★★</span><span>Google rating</span></div>
          <Reviews items={reviews} />
        </div>
      </section>

      {/* FAQ + visit */}
      <section className="sec">
        <div className="wrap split top">
          <div>
            <SectionHead eyebrow="Questions" icon="chat" title="Frequently asked questions" />
            <Faq items={faqs.slice(0, 5)} />
          </div>
          <div className="visit">
            <iframe className="visit-map" src={mapsEmbed()} title={`Map to ${site.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="visit-bd">
              <h3>Visit us</h3>
              <p className="vline"><Icon name="pin" size={20} /><span>{site.address.line1},<br />{site.address.line2}</span></p>
              <p className="vline"><Icon name="clock" size={20} /><span><b>{site.hours}</b> — always available</span></p>
              <p className="vline"><Icon name="phone" size={20} /><a href={callLink()}>{site.phoneDisplay}</a></p>
              <div className="row-btns"><a className="btn btn-navy" href={mapsLink()} target="_blank" rel="noopener"><Icon name="pin" size={18} />Get directions</a><Link className="btn btn-ghost" href="/contact">Contact</Link></div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
