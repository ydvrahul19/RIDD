import { PHOTOS } from '@/lib/photo';

export const services = [
  {
    slug: 'general-physician', icon: 'steth', photo: PHOTOS.bp, color: 'navy',
    name: 'General Physician', doctor: 'dr-babulal-yadav',
    short: 'Expert consultations for fever, infections, diabetes, BP, thyroid and all common conditions — for every age.',
    intro: 'Most health problems start with a good general physician. Dr. Babulal Yadav listens carefully, examines thoroughly and explains your diagnosis and treatment clearly — whether it’s a seasonal fever or long-term diabetes and blood pressure care.',
    includes: ['Detailed consultation and examination', 'Fever, cough, cold and infections', 'Diabetes, BP and thyroid management', 'Respiratory and stomach problems', 'Preventive health check-ups', 'Follow-ups for long-term conditions'],
    tags: ['Fever', 'Diabetes', 'BP', 'Thyroid'],
  },
  {
    slug: 'womens-health', icon: 'woman', photo: PHOTOS.ultrasound, color: 'rose',
    name: 'Women’s Health & Pregnancy', doctor: 'dr-sarita-yadav',
    short: 'Gynaecology and obstetric care with Dr. Sarita Yadav — from routine visits to high-risk pregnancies.',
    intro: 'Dr. Sarita Yadav provides compassionate, private and personalised care for women at every stage of life — routine gynaecology consultations, antenatal care through pregnancy, and support for high-risk pregnancies.',
    includes: ['Routine gynaecology consultations', 'Antenatal (pregnancy) check-ups', 'High-risk pregnancy care', 'Menstrual and hormonal problems', 'Pregnancy nutrition and supplements', 'Post-natal guidance'],
    tags: ['Gynaecology', 'Antenatal', 'Pregnancy'],
  },
  {
    slug: 'pharmacy', icon: 'pill', photo: PHOTOS.pharmacy, color: 'cyan',
    name: 'Pharmacy & Medicines',
    short: 'Allopathic, ayurvedic and homeopathic medicines — prescription and OTC, all genuine brands.',
    intro: 'Our medical store stocks 500+ genuine, quality-assured medicines and health products. Bring your prescription or send it on WhatsApp — we’ll check availability and explain dosage clearly.',
    includes: ['Prescription medicines', 'Over-the-counter (OTC) medicines', 'Generic alternatives', 'Ayurvedic & homeopathic medicines', 'Clear dosage guidance', 'Regular medicine refills'],
    tags: ['Allopathic', 'Ayurvedic', 'Homeopathic'],
  },
  {
    slug: 'health-supplements', icon: 'leaf', photo: PHOTOS.store, color: 'mint',
    name: 'Health Supplements',
    short: 'Vitamins, minerals, protein and immunity boosters for adults, seniors and children.',
    intro: 'The right supplement can make a real difference — but only the right one. We stock trusted brands and help you choose what suits your age, diet and health condition.',
    includes: ['Multivitamins & minerals', 'Calcium, Vitamin D3 & B12', 'Iron & folic acid', 'Protein supplements', 'Immunity boosters', 'Supplements for seniors & children'],
    tags: ['Vitamins', 'Protein', 'Immunity'],
  },
  {
    slug: 'baby-and-mother-care', icon: 'baby', photo: PHOTOS.pregnancy, color: 'sun',
    name: 'Baby & Mother Care',
    short: 'Baby nutrition, skincare, diapers, prenatal vitamins and post-natal care products.',
    intro: 'Everything for mothers and little ones in one place — from prenatal vitamins during pregnancy to baby food, diapers and gentle skincare after delivery, from brands families trust.',
    includes: ['Prenatal vitamins', 'Baby formula & nutrition', 'Diapers & wipes', 'Baby skincare', 'Mother’s post-natal care', 'Feeding accessories'],
    tags: ['Baby', 'Mother', 'Nutrition'],
  },
  {
    slug: 'surgical-and-devices', icon: 'heart', photo: PHOTOS.devices, color: 'navy',
    name: 'Surgical, First Aid & Devices',
    short: 'Bandages, gloves, BP monitors, glucometers, oximeters, nebulizers and surgical supplies.',
    intro: 'Monitor your health at home and be ready for small emergencies. We stock reliable health devices and a complete range of first-aid and surgical supplies.',
    includes: ['Digital BP monitors', 'Glucometers & test strips', 'Pulse oximeters', 'Nebulizers', 'Bandages, dressings & gloves', 'Braces & supports'],
    tags: ['BP monitors', 'Glucometers', 'First aid'],
  },
  {
    slug: 'diagnostic-support', icon: 'flask', photo: PHOTOS.lab, color: 'cyan',
    name: 'Diagnostic Support',
    short: 'Lab test referrals, health check-up guidance and help understanding your reports.',
    intro: 'Not sure which tests you need, or what your report means? We help with lab test referrals, health check-up packages and explaining your results in simple words.',
    includes: ['Blood test referrals', 'Health check-up guidance', 'Sugar & thyroid testing guidance', 'Report explanation', 'Follow-up advice', 'Referral to specialists when needed'],
    tags: ['Lab tests', 'Check-ups', 'Reports'],
  },
];

export const getService = slug => services.find(s => s.slug === slug);
