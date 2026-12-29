import { base } from '@/lib/seo';
export default function robots() { return { rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }], sitemap: `${base}/sitemap.xml` }; }
