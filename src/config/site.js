// ================================================================
//  EDIT THIS FILE to change the clinic's name, number, address etc.
// ================================================================
export const site = {
  name: 'Riddhi Medical',
  url: 'https://www.riddhimedical.in',      // live address, used for Google and share links
  tagline: 'Clinic & Medical Store',
  taglineHi: 'आपका स्वास्थ्य, हमारी प्राथमिकता — हमेशा।',
  since: 2010,
  description:
    'Clinic and medical store in Bhagwanpura, Alwar, open 24 hours. General physician Dr. Babulal Yadav, gynaecologist Dr. Sarita Yadav. Call 80942 85616.',

  // Phone & WhatsApp (used by every Call / WhatsApp button)
  phoneDisplay: '+91 80942 85616',
  phone: '+918094285616',
  whatsapp: '918094285616',               // country code + number, no + or spaces

  email: 'riddhimedicalndstore@gmail.com',
  hours: 'Open 24 × 7',
  hoursLong: 'Open 24 hours, 7 days a week',

  address: {
    line1: 'Ganpati Vihar, B-97, Tijara Rd, Patak',
    line2: 'Bhagwanpura, Alwar, Rajasthan – 301001',
    street: 'Ganpati Vihar, B-97, Tijara Rd, Patak, Bhagwanpura',
    city: 'Alwar', region: 'Rajasthan', pin: '301001',
    mapQuery: 'Ganpati Vihar B-97 Tijara Road Bhagwanpura Alwar Rajasthan 301001',
  },
  rating: '5.0',
};

export const waLink = (msg = `Hello ${site.name}!`) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
export const callLink = () => `tel:${site.phone}`;
export const mapsLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapQuery)}`;
export const mapsEmbed = () => `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`;

export const NAV = [
  ['/', 'Home'], ['/about', 'About'], ['/doctors', 'Doctors'], ['/services', 'Services'],
  ['/medical-store', 'Medical Store'], ['/contact', 'Contact'],
];
