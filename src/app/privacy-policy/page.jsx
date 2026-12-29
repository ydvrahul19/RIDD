import { PageHero } from '@/components/ui';
import { site } from '@/config/site';

export const metadata = { title: 'Privacy policy | Riddhi Medical', robots: { index: false } };

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" sub="Last updated: 29 December 2026" crumbs={[[null, 'Privacy policy']]} />
      <section className="sec"><div className="wrap narrow legal">
        <p>This policy explains how {site.name}, Bhagwanpura, Alwar, handles information when you use our website or contact us through it.</p>
        <h2>Information you give us</h2>
        <p>Our booking, contact and enquiry buttons open WhatsApp with a message for you to review and send. Depending on what you use, it can include your name, phone number, age and gender; the doctor or service you choose and your preferred date and time; a description of your health condition; and the medicine or product you ask about. We receive it only if you send the message. This website does not save your form entries in any database.</p>
        <h2>Patient records and WhatsApp follow-ups</h2>
        <p>When you visit, our staff may record your name, age, gender, mobile number, doctor, health problem, medicines and a photo of your prescription. These are kept in a private Google Sheet and Google Drive folder that only authorised clinic staff can open. An AI service (Anthropic’s Claude) reads the prescription photo and typed details to fill in the record, and our staff check the result.</p>
        <p>We send WhatsApp follow-ups, medicine reminders and food advice only if you agree at your visit. Your replies are saved with your record so our staff can help you. Reply STOP at any time and the messages end.</p>
        <h2>How we use it</h2>
        <p>We use your information to reply to you, arrange appointments, provide care, answer product enquiries and meet legal obligations. Health details are optional — share only what you are comfortable sending.</p>
        <h2>Sharing</h2>
        <p>We do not sell your information. It may be seen by our clinic and store staff, handled by the services we use to communicate with you, or disclosed when the law requires it.</p>
        <h2>Other services this website uses</h2>
        <p>WhatsApp (for messages between you and us), YCloud (sends and receives our automatic WhatsApp messages), Google (patient records), Anthropic (reading prescriptions), Google Maps (map and directions), Pexels (some photos) and our hosting provider (Vercel). These may receive technical details such as your IP address under their own privacy policies.</p>
        <h2>Cookies</h2>
        <p>Our own website code does not set cookies or use analytics or advertising trackers.</p>
        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete the information we hold about you by contacting us. Some records may need to be kept by law. For a child’s information, a parent or guardian should contact us.</p>
        <h2>Contact</h2>
        <p>{site.name}, {site.address.line1}, {site.address.line2}<br />Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone &amp; WhatsApp: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p>
      </div></section>
    </>
  );
}
