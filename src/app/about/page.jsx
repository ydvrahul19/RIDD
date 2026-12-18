import Link from 'next/link';
import Icon from '@/components/Icon';
import { PageHero, Img, Eyebrow, SectionHead, DoctorCard, CtaBand } from '@/components/ui';
import { site } from '@/config/site';
import { PHOTOS } from '@/lib/photo';
import { doctors, staff } from '@/data/doctors';
import { stats, reasons } from '@/data/content';

export const metadata = { title: 'About us', description: `The story, mission and team behind ${site.name}, Bhagwanpura, Alwar — trusted clinic and medical store since ${site.since}.` };

const values = [
  ['user', 'Personalised care', 'Every patient receives individual attention — we take time to understand your condition fully.'],
  ['shield', 'Quality medicines', 'Genuine, quality-assured medicines with clear guidance at every visit.'],
  ['family', 'Trusted by families', 'Hundreds of families in Alwar trust Riddhi Medical for their everyday healthcare.'],
];

export default function About() {
  return (
    <>
      <PageHero title="About Riddhi Medical" sub="Our story, our mission and the compassionate team behind quality healthcare in Bhagwanpura, Alwar." crumbs={[[null, 'About']]} img={PHOTOS.bp2} />
      <section className="sec">
        <div className="wrap split">
          <div>
            <Eyebrow icon="heart">Our story</Eyebrow>
            <h2 className="h2">Started with one promise: your health, our priority</h2>
            <p className="lead">Riddhi Medical was established with a single mission — to be Alwar’s most trusted, accessible and quality-focused healthcare destination. Located in the heart of Bhagwanpura, we serve families across Alwar with genuine medicines and compassionate physician care.</p>
            <p>We started with a single store and a single promise. Today, hundreds of families trust us for their everyday healthcare needs — from a simple prescription to a detailed consultation.</p>
            <p>Every patient at Riddhi Medical receives genuine medicines, personalised attention and trusted health guidance.</p>
            <div className="chips" style={{ marginTop: 20 }}>
              <span><Icon name="hosp" size={17} />Trusted since {site.since}</span><span><Icon name="pill" size={17} />Complete medical store</span><span><Icon name="star" size={17} />{site.rating} Google rating</span><span><Icon name="clock" size={17} />{site.hours}</span>
            </div>
          </div>
          <div className="photo-frame tall">
            <Img id={PHOTOS.pharmacy} alt="Pharmacist checking medicines" />
            <div className="pf-card"><span className="qi t-cyan"><Icon name="clock" /></span><span><b>{site.hours}</b><small>Day &amp; night, every day</small></span></div>
          </div>
        </div>
      </section>

      <section className="sec sec-navy">
        <div className="wrap">
          <SectionHead eyebrow="Our mission" icon="heart" title="You deserve more than just temporary relief" sub="We take a personalised and compassionate approach to your health — whether you’re visiting our pharmacy or consulting our doctors." center tone="dark" />
          <div className="why three">{values.map(([ic, t, d]) => <div key={t}><span className="why-ic"><Icon name={ic} size={26} /></span><h3>{t}</h3><p>{d}</p></div>)}</div>
          <div className="stats">{stats.map(s => <div key={s.label}><b>{s.n.toLocaleString('en-IN')}<em>{s.suffix}</em></b><span>{s.label}</span></div>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Our team" icon="steth" title="The people behind your care" center />
          <div className="dgrid">{doctors.map(d => <DoctorCard key={d.slug} d={d} />)}</div>
          {staff.map(s => (
            <div className="staff" key={s.name}><span className="qi t-mint"><Icon name="user" size={24} /></span><div><b>{s.name}</b> <span className="pill-sm">{s.role} · {s.exp}</span><p>{s.text}</p></div></div>
          ))}
        </div>
      </section>

      <section className="sec sec-soft">
        <div className="wrap">
          <SectionHead eyebrow="Why families choose us" icon="shield" title="What makes Riddhi Medical different" center />
          <div className="feat4">{reasons.map(r => <div key={r.title}><span className="qi t-cyan"><Icon name={r.icon} /></span><h3>{r.title}</h3><p>{r.text}</p></div>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
