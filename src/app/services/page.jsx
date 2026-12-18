import { PageHero, ServiceCard, CtaBand } from '@/components/ui';
import { services } from '@/data/services';
import { PHOTOS } from '@/lib/photo';

export const metadata = { title: 'Services', description: 'General physician, women’s health & pregnancy care, pharmacy, supplements, baby & mother care, health devices and diagnostic support at Riddhi Medical, Alwar.' };

export default function Services() {
  return (
    <>
      <PageHero title="Our services" sub="Complete healthcare for you and your family — consultations, medicines, health products and diagnostics." crumbs={[[null, 'Services']]} img={PHOTOS.store} />
      <section className="sec"><div className="wrap"><div className="sgrid">{services.map(s => <ServiceCard key={s.slug} s={s} />)}</div></div></section>
      <CtaBand title="Not sure what you need?" text="Call or WhatsApp us — we’ll guide you to the right doctor or product." />
    </>
  );
}
