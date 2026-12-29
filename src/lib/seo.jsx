import { site, mapsLink } from '@/config/site';
import { doctors } from '@/data/doctors';

export const base = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, '');

/** Title, description, canonical address and share preview for one page. */
export function seo({ title, description, path, image = '/images/og-image.jpg', locale = 'en_IN', ...rest }) {
  return {
    title: { absolute: title }, description,
    alternates: { canonical: path, ...(path === '/' || path === '/hi' ? { languages: { 'en-IN': '/', 'hi-IN': '/hi', 'x-default': '/' } } : {}) },
    openGraph: { title, description, url: path, images: [image], type: 'website', siteName: site.name, locale },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    ...rest,
  };
}

const clinicId = `${base}/#clinic`;
export const clinicLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${base}/#website`, url: base, name: site.name, inLanguage: ['en-IN', 'hi-IN'], publisher: { '@id': clinicId } },
    {
      '@type': ['MedicalClinic', 'Pharmacy'], '@id': clinicId, name: site.name, url: base, description: site.description,
      telephone: site.phone, email: site.email, foundingDate: String(site.since), logo: `${base}/icon-512.png`, image: `${base}/images/og-image.jpg`,
      hasMap: mapsLink(), areaServed: { '@type': 'City', name: 'Alwar' },
      address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.pin, addressCountry: 'IN' },
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
      medicalSpecialty: ['PrimaryCare', 'Gynecologic', 'Obstetric'],
    },
    ...doctors.map(doctorLd),
  ],
};
function doctorLd(d) {
  return { '@type': 'Physician', '@id': `${base}/doctors/${d.slug}#doctor`, name: d.name, url: `${base}/doctors/${d.slug}`, image: `${base}${d.photo}`, telephone: site.phone, description: d.role, medicalSpecialty: d.short === 'sarita' ? ['Gynecologic', 'Obstetric'] : 'PrimaryCare', parentOrganization: { '@id': clinicId }, address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.pin, addressCountry: 'IN' } };
}
export const crumbsLd = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['/', 'Home'], ...items].map(([p, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: base + (p === '/' ? '' : p) })) });
export const faqLd = items => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
