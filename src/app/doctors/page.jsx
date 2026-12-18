import { PageHero, DoctorCard, SectionHead, CtaBand } from '@/components/ui';
import Icon from '@/components/Icon';
import { doctors, staff } from '@/data/doctors';
import { PHOTOS } from '@/lib/photo';

export const metadata = { title: 'Our doctors', description: 'Dr. Babulal Yadav (Sr. General Physician, Ex-Army, 18+ years) and Dr. Sarita Yadav (Gynaecologist & Obstetrician) at Riddhi Medical, Alwar.' };

export default function Doctors() {
  return (
    <>
      <PageHero title="Our doctors" sub="Experienced, compassionate doctors dedicated to your family’s health." crumbs={[[null, 'Doctors']]} img={PHOTOS.bp} />
      <section className="sec">
        <div className="wrap">
          <div className="dgrid">{doctors.map(d => <DoctorCard key={d.slug} d={d} />)}</div>
          <SectionHead eyebrow="Support team" icon="user" title="Caring hands at every visit" />
          {staff.map(s => <div className="staff" key={s.name}><span className="qi t-mint"><Icon name="user" size={24} /></span><div><b>{s.name}</b> <span className="pill-sm">{s.role} · {s.exp}</span><p>{s.text}</p></div></div>)}
        </div>
      </section>
      <CtaBand title="Book a consultation today" text="Choose your doctor and send your booking on WhatsApp in under a minute." />
    </>
  );
}
