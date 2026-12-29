// WhatsApp only allows clinic-started messages that use pre-approved wording ("templates").
// scripts/create-templates.mjs submits these to Meta. If you change wording here, submit it again under a new name.
const mood = { hi: ['पहले से बेहतर', 'वैसा ही है', 'तबीयत ज़्यादा खराब'], en: ['Feeling better', 'About the same', 'Feeling worse'] };
export const TEMPLATES = {
  rm_followup: {
    buttons: mood, example: ['रमेश', '24-12-2026'],
    hi: 'नमस्ते {{1}} जी, यह रिद्धि मेडिकल, भगवानपुरा, अलवर से है। {{2}} की आपकी विज़िट के बाद अब तबीयत कैसी है?\n\nदवा डॉक्टर के पर्चे के अनुसार ही लें। नीचे का बटन दबाकर बताएँ।',
    en: 'Hello {{1}}, this is Riddhi Medical, Bhagwanpura, Alwar. How are you feeling since your visit on {{2}}?\n\nPlease take medicines only as written on your prescription. Tap a button below to tell us.',
  },
  rm_followup_food: {
    buttons: mood, example: ['रमेश', '24-12-2026', 'नमक कम करें, फल और सब्ज़ियाँ ज़्यादा लें'],
    hi: 'नमस्ते {{1}} जी, यह रिद्धि मेडिकल, भगवानपुरा, अलवर से है। {{2}} की आपकी विज़िट के बाद अब तबीयत कैसी है?\n\nडॉक्टर की खान-पान सलाह: {{3}}\n\nदवा डॉक्टर के पर्चे के अनुसार ही लें। नीचे का बटन दबाकर बताएँ।',
    en: 'Hello {{1}}, this is Riddhi Medical, Bhagwanpura, Alwar. How are you feeling since your visit on {{2}}?\n\nFood advice from our doctor: {{3}}\n\nPlease take medicines only as written on your prescription. Tap a button below to tell us.',
  },
  rm_refill: {
    example: ['रमेश'],
    hi: 'नमस्ते {{1}} जी, रिद्धि मेडिकल से याद दिला रहे हैं कि आपकी दवा जल्द खत्म हो सकती है। दवा जारी रखनी है या नहीं, यह अपने डॉक्टर से पूछ लें। पर्चा साथ लाएँ या हमें कॉल करें: 80942 85616।',
    en: 'Hello {{1}}, a reminder from Riddhi Medical that your medicines may finish soon. Please check with your doctor whether to continue them. Bring your prescription or call us on 80942 85616.',
  },
  rm_next_visit: {
    example: ['रमेश', '05-01-2027'],
    hi: 'नमस्ते {{1}} जी, रिद्धि मेडिकल से याद दिला रहे हैं कि आपकी अगली विज़िट {{2}} को है। समय पक्का करने के लिए कॉल करें: 80942 85616।',
    en: 'Hello {{1}}, a reminder from Riddhi Medical that your next visit is on {{2}}. Please call 80942 85616 to confirm the time.',
  },
  rm_staff_alert: {
    example: ['Ramesh', '9876543210', 'Feeling worse'], enOnly: true,
    en: 'Patient needs a call: {{1}}, mobile {{2}}. Their reply: {{3}}. Please call them now.',
  },
};
export const FOOTER = { hi: 'मैसेज बंद करने के लिए STOP लिखें', en: 'Reply STOP to stop these messages' };
