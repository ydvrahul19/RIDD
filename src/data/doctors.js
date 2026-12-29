export const doctors = [
  {
    slug: 'dr-babulal-yadav',
    short: 'babulal',
    seoTitle: 'Dr. Babulal Yadav, General Physician in Alwar | Riddhi Medical',
    seoDesc: 'Consult Dr. Babulal Yadav, ex-Army senior general physician in Bhagwanpura, Alwar, for fever, diabetes, BP, thyroid and check-ups. Book: 80942 85616.',
    name: 'Dr. Babulal Yadav',
    role: 'Sr. General Physician',
    title: 'Founder & Senior General Physician',
    photo: '/images/dr-babulal-yadav.jpg',
    webp: '/images/dr-babulal-yadav.webp',
    pos: '50% 18%',
    accent: 'navy',
    since: 2009,
    exp: '18+ years',
    highlights: ['Ex-Army Officer', '18+ years experience', 'Practising since 2009', 'Arihant Hospital, Alwar'],
    hospitals: ['Apollo Hospital', 'Fortis Delhi', 'Park Hospital', 'Lords Hospital', 'Arihant Hospital, Alwar (current)'],
    treats: ['Fever & infections', 'Diabetes', 'Blood pressure', 'Thyroid', 'Respiratory problems', 'Preventive check-ups', 'Chronic disease care'],
    bio: [
      'Dr. Babulal Yadav is the founder of Riddhi Medical and a Senior General Physician with 18+ years of medical experience since 2009. A proud ex-Army officer, he brings the discipline, precision and dedication of military service into every patient consultation.',
      'His career spans some of India’s most respected hospitals — including Apollo Hospital, Fortis Delhi, Park Hospital and Lords Hospital — bringing world-class clinical experience back to Alwar. He also currently serves at Arihant Hospital, Alwar.',
      'His expertise in general medicine, preventive care and chronic disease management makes him a cornerstone of trusted healthcare for families across Alwar.',
    ],
    service: 'general-physician',
  },
  {
    slug: 'dr-sarita-yadav',
    short: 'sarita',
    seoTitle: 'Dr. Sarita Yadav, Gynaecologist in Alwar | Riddhi Medical',
    seoDesc: 'Consult Dr. Sarita Yadav, gynaecologist and obstetrician in Alwar, for pregnancy check-ups, period problems and women’s health. Book: 80942 85616.',
    name: 'Dr. Sarita Yadav',
    role: 'Gynaecologist & Obstetrician',
    title: 'Co-Founder · Gynaecologist & Obstetrician',
    photo: '/images/dr-sarita-yadav.jpg',
    webp: '/images/dr-sarita-yadav.webp',
    pos: '50% 22%',
    accent: 'rose',
    since: 2020,
    exp: '6+ years',
    highlights: ['Gynaecologist & Obstetrician', '6+ years experience', 'Practising since 2020', 'Sanjeevni Hospital, Kotputli'],
    hospitals: ['Sanjeevni Hospital, Kotputli (current)'],
    treats: ['Routine gynaecology consultations', 'Antenatal (pregnancy) care', 'High-risk pregnancy care', 'Menstrual problems', 'Women’s health check-ups'],
    bio: [
      'Dr. Sarita Yadav is the co-founder of Riddhi Medical and a dedicated Gynaecologist & Obstetrician with 6+ years of experience since 2020. She brings compassionate, personalised women’s healthcare to every patient — from routine consultations and antenatal care to high-risk pregnancies and gynaecological conditions.',
      'She currently serves at Sanjeevni Hospital, Kotputli, bringing specialised gynaecological expertise to the region while remaining a guiding pillar of Riddhi Medical’s women’s health services.',
      'Her patient-first approach and commitment to accessible healthcare have made her a trusted name for women’s health across Bhagwanpura, Alwar and Kotputli.',
    ],
    service: 'womens-health',
  },
];

export const staff = [{ name: 'Bharat Yadav', role: 'Nursing Staff', exp: '2+ years', text: 'Provides compassionate patient care, assists with clinical procedures and makes sure every patient feels comfortable during their visit.' }];

export const getDoctor = slug => doctors.find(d => d.slug === slug);
