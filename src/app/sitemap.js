import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { base } from '@/lib/seo';
export default function sitemap() {
  return [
    ...['', '/hi', '/about', '/doctors', '/services', '/medical-store', '/book', '/contact'].map(p => ({ url: base + p })),
    ...doctors.map(d => ({ url: `${base}/doctors/${d.slug}` })),
    ...services.map(s => ({ url: `${base}/services/${s.slug}` })),
  ];
}
