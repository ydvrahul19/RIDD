import Link from 'next/link';
import Icon from '@/components/Icon';
import { Faq } from '@/components/ui';
import { site, callLink, waLink, mapsLink } from '@/config/site';
import { seo, faqLd, JsonLd } from '@/lib/seo';
import { doctors } from '@/data/doctors';

export const metadata = seo({ title: 'रिद्धि मेडिकल, अलवर: 24 घंटे मेडिकल स्टोर और क्लिनिक, भगवानपुरा', description: 'भगवानपुरा, अलवर में 24 घंटे खुला मेडिकल स्टोर और क्लिनिक। जनरल फिजिशियन डॉ. बाबूलाल यादव और स्त्री रोग विशेषज्ञ डॉ. सरिता यादव। कॉल या WhatsApp करें: 80942 85616', path: '/hi', locale: 'hi_IN' });

const DOCS = {
  babulal: ['डॉ. बाबूलाल यादव', 'सीनियर जनरल फिजिशियन, पूर्व सैनिक', ['बुखार और संक्रमण', 'शुगर (डायबिटीज़)', 'ब्लड प्रेशर', 'थायराइड', 'साँस की समस्या', 'सामान्य जाँच']],
  sarita: ['डॉ. सरिता यादव', 'स्त्री रोग एवं प्रसूति विशेषज्ञ', ['गर्भावस्था की जाँच', 'हाई-रिस्क प्रेगनेंसी', 'माहवारी की समस्या', 'महिलाओं की सामान्य जाँच']],
};
const FAQS = [
  ['क्या मेडिकल स्टोर रात में भी खुला रहता है?', 'हाँ, रिद्धि मेडिकल 24 घंटे, सातों दिन खुला रहता है। डॉक्टर से मिलने के लिए पहले कॉल या WhatsApp करके समय पक्का कर लें।'],
  ['क्या मैं पर्चा WhatsApp पर भेज सकता/सकती हूँ?', 'हाँ, पर्चे की साफ़ फोटो 80942 85616 पर भेजें। हम दवा की उपलब्धता और कीमत बता देंगे। पर्चे वाली दवाएँ केवल मान्य पर्चे पर ही दी जाती हैं।'],
  ['डॉ. सरिता यादव कब मिलती हैं?', 'डॉ. सरिता यादव संजीवनी हॉस्पिटल, कोटपूतली में भी सेवा देती हैं। अलवर में मिलने के दिन और समय के लिए पहले कॉल करें।'],
  ['क्लिनिक कहाँ है?', 'गणपति विहार, बी-97, तिजारा रोड, भगवानपुरा, अलवर, राजस्थान 301001'],
  ['इमरजेंसी में क्या करें?', 'तुरंत 108 पर कॉल करें या नज़दीकी अस्पताल जाएँ।'],
];

export default function Hindi() {
  return (
    <div lang="hi" className="hi">
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>अलवर में 24 घंटे क्लिनिक और मेडिकल स्टोर</h1>
            <p className="hero-hi">डॉक्टर और दवा एक ही जगह, दिन-रात।</p>
            <p className="hero-text">तिजारा रोड, भगवानपुरा में अनुभवी डॉक्टर और 500 से ज़्यादा असली दवाएँ। आने से पहले कॉल करके डॉक्टर का समय पूछ लें।</p>
            <div className="row-btns">
              <a className="btn btn-wa btn-lg" href={waLink('नमस्ते रिद्धि मेडिकल!')} target="_blank" rel="noopener"><Icon name="wa" size={22} />WhatsApp करें</a>
              <a className="btn btn-glass btn-lg" href={callLink()}><Icon name="phone" size={20} />{site.phoneDisplay}</a>
            </div>
          </div>
          <div className="hero-docs">
            {doctors.map((d, i) => (
              <Link key={d.slug} href={`/book?doctor=${d.short}`} className="hero-doc">
                <picture><source srcSet={d.webp} type="image/webp" /><img src={d.photo} alt={DOCS[d.short][0]} width="800" height="1000" fetchPriority={i === 0 ? 'high' : undefined} style={{ objectPosition: d.pos }} /></picture>
                <span className="hero-doc-bd"><b>{DOCS[d.short][0]}</b><small>{DOCS[d.short][1]}</small><em>अपॉइंटमेंट लें</em></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="shead"><h2>किस डॉक्टर से मिलें?</h2></div>
          <div className="which">
            {doctors.map(d => <article key={d.slug} className={`which-col ${d.accent}`}><h3>{DOCS[d.short][0]}</h3><p className="which-role">{DOCS[d.short][1]}</p><ul>{DOCS[d.short][2].map(t => <li key={t}>{t}</li>)}</ul></article>)}
          </div>
        </div>
      </section>
      <section className="sec sec-soft">
        <div className="wrap narrow">
          <h2 className="h2" style={{ marginBottom: 28 }}>आम सवाल</h2>
          <Faq items={FAQS} />
          <a className="btn btn-navy btn-lg" style={{ marginTop: 28 }} href={mapsLink()} target="_blank" rel="noopener"><Icon name="pin" size={18} />रास्ता देखें</a>
        </div>
      </section>
      <JsonLd data={faqLd(FAQS)} />
    </div>
  );
}
