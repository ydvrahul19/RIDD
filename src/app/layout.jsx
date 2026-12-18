import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/noto-sans-devanagari/500.css';
import '@fontsource/noto-sans-devanagari/600.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactDock from '@/components/ContactDock';
import { site } from '@/config/site';

const url = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata = {
  metadataBase: new URL(url),
  title: { default: `${site.name} | Clinic & Medical Store in Bhagwanpura, Alwar · Open 24×7`, template: `%s | ${site.name}, Alwar` },
  description: site.description,
  openGraph: { title: `${site.name} — Clinic & Medical Store, Alwar`, description: site.description, images: ['/images/og-image.jpg'], type: 'website', siteName: site.name, locale: 'en_IN' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/images/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
};
export const viewport = { themeColor: '#0b2e59', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org', '@type': ['MedicalClinic', 'Pharmacy'], name: site.name,
  description: site.description, telephone: site.phone, email: site.email, foundingDate: String(site.since),
  openingHours: 'Mo-Su 00:00-23:59',
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.pin, addressCountry: 'IN' },
  employee: [
    { '@type': 'Physician', name: 'Dr. Babulal Yadav', medicalSpecialty: 'General Medicine' },
    { '@type': 'Physician', name: 'Dr. Sarita Yadav', medicalSpecialty: 'Obstetrics and Gynaecology' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ContactDock />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
