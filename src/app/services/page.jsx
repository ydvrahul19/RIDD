import { PageHero, ServiceList, CtaBand } from '@/components/ui';
import { services } from '@/data/services';
import { seo } from '@/lib/seo';
import { PHOTOS } from '@/lib/photo';

export const metadata = seo({ title: 'Clinic & Pharmacy Services in Alwar | Riddhi Medical', description: 'General physician, pregnancy and women’s health, medicines, baby care, health devices and lab test guidance in Bhagwanpura, Alwar.', path: '/services' });

export default function Services() {
  return (
    <>
      <PageHero path="/services" title="Our services" sub="Complete healthcare for you and your family — consultations, medicines, health products and diagnostics." crumbs={[[null, 'Services']]} img={PHOTOS.store} />
      <section className="sec"><div className="wrap"><ServiceList items={services} /></div></section>
      <CtaBand title="Not sure what you need?" text="Call or WhatsApp us — we’ll guide you to the right doctor or product." />
    </>
  );
}
