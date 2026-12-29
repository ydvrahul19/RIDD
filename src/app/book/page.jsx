import Icon from '@/components/Icon';
import BookingForm from '@/components/BookingForm';
import { PageHero } from '@/components/ui';
import { seo } from '@/lib/seo';
import { site, callLink, waLink, mapsLink } from '@/config/site';
import { PHOTOS } from '@/lib/photo';

export const metadata = seo({ title: 'Book a Doctor’s Appointment in Alwar | Riddhi Medical', description: 'Book Dr. Babulal Yadav (general physician) or Dr. Sarita Yadav (gynaecologist) in Alwar on WhatsApp or by phone: 80942 85616.', path: '/book' });

export default async function Book({ searchParams }) {
  const { doctor = 'babulal' } = await searchParams;
  return (
    <>
      <PageHero path="/book" title="Book an appointment" sub="Take the first step toward better health. Your booking goes straight to our WhatsApp." crumbs={[[null, 'Book appointment']]} img={PHOTOS.bp} />
      <section className="sec">
        <div className="wrap book">
          <BookingForm initial={String(doctor)} />
          <aside className="book-side">
            <h3>Prefer to talk?</h3>
            <a className="alt" href={callLink()}><span className="qi t-navy"><Icon name="phone" /></span><span><b>Call {site.phoneDisplay}</b><small>{site.hoursLong}</small></span></a>
            <a className="alt" href={waLink()} target="_blank" rel="noopener"><span className="qi t-wa"><Icon name="wa" size={24} /></span><span><b>Chat on WhatsApp</b><small>Usually a quick reply</small></span></a>
            <a className="alt" href={mapsLink()} target="_blank" rel="noopener"><span className="qi t-mint"><Icon name="pin" /></span><span><b>Walk in</b><small>{site.address.line1}, Bhagwanpura</small></span></a>
            <div className="howto">
              <h4>How booking works</h4>
              <ol><li>Fill in the form and press send.</li><li>WhatsApp opens with your details typed in — press Send.</li><li>We reply to confirm your time.</li></ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
