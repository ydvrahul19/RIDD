import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
const base = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
export default function sitemap() {
  return [
    ...['', '/about', '/doctors', '/services', '/medical-store', '/book', '/contact'].map(p => ({ url: base + p })),
    ...doctors.map(d => ({ url: `${base}/doctors/${d.slug}` })),
    ...services.map(s => ({ url: `${base}/services/${s.slug}` })),
  ];
}
