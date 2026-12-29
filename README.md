# Riddhi Medical — Website (Next.js)

Clinic & medical store website for **Riddhi Medical**, Ganpati Vihar, B-97, Tijara Rd, Patak, Bhagwanpura, Alwar, Rajasthan 301001.
Every Call / WhatsApp button goes to **+91 80942 85616**.

## Pages
| URL | Page |
|---|---|
| `/` | Home: doctors, which doctor to see, services, medical store, WhatsApp follow-ups (appears once the bot is connected), reviews, FAQ + map |
| `/hi` | Hindi home page |
| `/about` | Story, mission, stats, team, why families choose us |
| `/doctors` | Both doctors + nursing staff |
| `/doctors/dr-babulal-yadav`, `/doctors/dr-sarita-yadav` | Full profile pages with booking |
| `/services` + 7 service pages | General physician, women's health, pharmacy, supplements, baby & mother, devices, diagnostics |
| `/medical-store` | Order on WhatsApp + 8 product categories |
| `/book` | Appointment form → WhatsApp (`/book?doctor=sarita` pre-selects Dr. Sarita) |
| `/contact` | Contact cards, message form → WhatsApp, map, FAQ |
| `/privacy-policy` | Privacy policy |

Phones get a fixed **Call · WhatsApp · Book** bar at the bottom; computers get floating Call + WhatsApp buttons.

## Where to edit
- Name, phone, WhatsApp, email, address, hours: `src/config/site.js`
- Doctors (bios, hospitals, photos): `src/data/doctors.js`
- Services: `src/data/services.js`
- Stats, reviews, FAQ, store categories: `src/data/content.js`
- Home top section: `src/components/Hero.jsx` · Hindi page: `src/app/hi/page.jsx`
- Google titles and descriptions: `seoTitle` / `seoDesc` in the data files, `metadata` at the top of each page
- WhatsApp bot: see **BOT-SETUP.md**
- Colours & design: `src/app/globals.css`

## Photos
- Doctor photos: `public/images/dr-babulal-yadav.*`, `public/images/dr-sarita-yadav.*`
- All other photos are free stock photos from Pexels (free for commercial use), listed in `src/lib/photo.js`.
  None show an identifiable doctor, so patients won't confuse them with your doctors.
  **Best results:** replace them with real photos of your clinic and store. Put e.g. `clinic.jpg` in `public/images/`
  and change the entry in `src/lib/photo.js` to `'/images/clinic.jpg'`.

## Deploy to Vercel
This folder is already a Git repository (branch `main`).
1. Create an empty GitHub repo, then in this folder:
   ```
   git remote add origin https://github.com/<your-username>/riddhi-medical.git
   git push -u origin main
   ```
   (Replacing your existing Riddhi Medical repo? Delete its old files, copy these in, commit and push.)
2. vercel.com/new → Import the repo → Framework Preset **Next.js** → Deploy.
   If you reuse the old Vercel project, change Settings → Framework Preset from "Other" to **Next.js**, then redeploy.

The live address is set as `url` in `src/config/site.js`. The bot needs the variables in `.env.example`.

## Run locally
```
npm install
npm run dev    # http://localhost:3000
```

## Logo & favicon

| File | Use |
|---|---|
| `public/brand/logo-full.svg` / `.png` | Full logo for light backgrounds (letterheads, prescriptions, banners) |
| `public/brand/logo-full-white.svg` / `.png` | Full logo for dark backgrounds |
| `public/brand/logo-mark.svg`, `logo-mark-1024.png` | Icon only (WhatsApp/Google profile photo, signboard) |
| `public/favicon.ico`, `favicon.svg`, `favicon-16/32.png` | Browser tab icon |
| `public/images/apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest` | Phone home-screen icon |
| `public/images/og-image.jpg` | Preview image when the link is shared on WhatsApp/Facebook |
