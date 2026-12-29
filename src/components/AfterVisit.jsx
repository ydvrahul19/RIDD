import Icon from './Icon';
import { site } from '@/config/site';

// Shown only once the WhatsApp bot is connected (YCLOUD_API_KEY or WHATSAPP_TOKEN is set), so the site never promises a service that is off.
export default function AfterVisit() {
  if (!process.env.YCLOUD_API_KEY && !process.env.WHATSAPP_TOKEN) return null;
  return (
    <section className="sec">
      <div className="wrap split">
        <div>
          <h2 className="h2">We ask how you’re feeling after you go home</h2>
          <p className="lead">If you agree, we send a WhatsApp message a few days after your visit, with food advice approved by our doctor. Tell us you’re feeling worse and our staff are alerted to call you.</p>
          <ol className="mini-steps">
            <li><b>1</b><span>Our staff note your number when you visit.</span></li>
            <li><b>2</b><span>Around day 5, you get a message in Hindi or English.</span></li>
            <li><b>3</b><span>Tap one button to tell us how you are.</span></li>
          </ol>
          <p className="small-note"><Icon name="shield" size={16} />Only with your permission. Reply STOP at any time.</p>
        </div>
        <div className="chat" role="img" aria-label="Example of a WhatsApp follow-up message from Riddhi Medical">
          <div className="chat-top"><img src="/images/logo-mark.svg" alt="" width="38" height="38" /><b>{site.name}</b></div>
          <div className="chat-in hi" lang="hi">
            <p>नमस्ते रमेश जी, यह रिद्धि मेडिकल, भगवानपुरा, अलवर से है। अब आपकी तबीयत कैसी है?</p>
            <p>दवा डॉक्टर के पर्चे के अनुसार ही लें।</p>
          </div>
          <div className="chat-btn hi">पहले से बेहतर</div><div className="chat-btn hi">वैसा ही है</div><div className="chat-btn hi">तबीयत ज़्यादा खराब</div>
          <div className="chat-out hi">पहले से बेहतर</div>
        </div>
      </div>
    </section>
  );
}
