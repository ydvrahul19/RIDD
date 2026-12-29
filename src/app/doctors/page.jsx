import { PageHero, DoctorCard, SectionHead, CtaBand } from '@/components/ui';
import Icon from '@/components/Icon';
import { doctors, staff } from '@/data/doctors';
import { seo } from '@/lib/seo';
import { PHOTOS } from '@/lib/photo';

export const metadata = seo({ title: 'Doctors in Bhagwanpura, Alwar: Physician & Gynaecologist | Riddhi Medical', description: 'Meet Dr. Babulal Yadav, senior general physician, and Dr. Sarita Yadav, gynaecologist and obstetrician, at Riddhi Medical, Alwar.', path: '/doctors' });

export default function Doctors() {
  return (
    <>
      <PageHero path="/doctors" title="Our doctors" sub="Experienced, compassionate doctors dedicated to your family’s health." crumbs={[[null, 'Doctors']]} img={PHOTOS.bp} />
      <section className="sec">
        <div className="wrap">
          <div className="dgrid">{doctors.map(d => <DoctorCard key={d.slug} d={d} />)}</div>
          <SectionHead title="Caring hands at every visit" />
          {staff.map(s => <div className="staff" key={s.name}><span className="qi t-mint"><Icon name="user" size={24} /></span><div><b>{s.name}</b> <span className="pill-sm">{s.role} · {s.exp}</span><p>{s.text}</p></div></div>)}
        </div>
      </section>
      <CtaBand title="Book a consultation today" text="Choose your doctor and send your booking on WhatsApp in under a minute." />
    </>
  );
}
