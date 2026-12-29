import Icon from '@/components/Icon';
import { PageHero, Img, SectionHead, CtaBand } from '@/components/ui';
import { storeCats } from '@/data/content';
import { seo } from '@/lib/seo';
import { site, waLink } from '@/config/site';
import { PHOTOS } from '@/lib/photo';

export const metadata = seo({ title: '24-Hour Medical Store in Alwar, Bhagwanpura | Riddhi Medical', description: 'Medical store open day and night on Tijara Road, Alwar. 500+ genuine medicines, baby care, BP monitors and first aid. Check stock on WhatsApp: 80942 85616.', path: '/medical-store' });

export default function Store() {
  return (
    <>
      <PageHero path="/medical-store" title="Medical store" sub="500+ genuine medicines and health products — open 24 × 7 in Bhagwanpura, Alwar." crumbs={[[null, 'Medical store']]} img={PHOTOS.store} />
      <section className="sec">
        <div className="wrap split">
          <div>
            <h2 className="h2">Send your prescription. We’ll keep it ready.</h2>
            <ol className="mini-steps">
              <li><b>1</b><span>Take a clear photo of your prescription or write the medicine names.</span></li>
              <li><b>2</b><span>Send it to us on WhatsApp at {site.phoneDisplay}.</span></li>
              <li><b>3</b><span>We confirm availability and price, and keep your medicines ready to pick up.</span></li>
            </ol>
            <a className="btn btn-wa btn-lg" href={waLink(`Hello ${site.name}! I’d like to check availability of these medicines (prescription attached):`)} target="_blank" rel="noopener"><Icon name="wa" size={22} />Send prescription on WhatsApp</a>
            <p className="small-note"><Icon name="shield" size={16} />Prescription medicines are given only against a valid prescription.</p>
          </div>
          <div className="photo-frame"><Img id={PHOTOS.pharmacy} alt="Pharmacist checking a medicine bottle" /></div>
        </div>
      </section>
      <section className="sec sec-soft">
        <div className="wrap">
          <SectionHead title="Shop by category" sub="Tap a category to ask about availability and price on WhatsApp." center />
          <div className="cats">
            {storeCats.map(c => (
              <a key={c.name} className="cat" href={waLink(`Hello ${site.name}! I’d like to ask about: ${c.name}.`)} target="_blank" rel="noopener">
                <span className="qi t-cyan"><Icon name={c.icon} /></span><b>{c.name}</b><small>{c.text}</small><span className="cat-ask"><Icon name="wa" size={16} />Ask availability</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap feat4">
          {[['shield', '100% genuine', 'Quality-assured brands only'], ['clock', 'Open 24 × 7', 'Day and night, every day'], ['chat', 'Expert guidance', 'Clear dosage instructions'], ['pill', '500+ products', 'Medicines, devices & more']].map(([i, t, d]) => (
            <div key={t}><span className="qi t-mint"><Icon name={i} /></span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
