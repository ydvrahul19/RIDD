import '@fontsource-variable/anek-latin/standard.css';
import '@fontsource-variable/anek-devanagari/standard.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactDock from '@/components/ContactDock';
import { site } from '@/config/site';
import { base, clinicLd, JsonLd } from '@/lib/seo';


export const metadata = {
  metadataBase: new URL(base),
  title: site.name,
  description: site.description,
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


export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ContactDock />
        <JsonLd data={clinicLd} />
      </body>
    </html>
  );
}
