import { AppDataSource } from "../config/data-source.js";

const entries = [
  ["hours", "en", "When is the clinic open?",
    "Check the clinic’s booking page for its current opening hours.",
    ["clinic open", "opening hours", "clinic hours", "clinic open today", "what time do you open", "when are you open"]],
  ["walk-ins", "en", "Can I come without an appointment?",
    "Reception can register walk-ins during clinic hours. Ask reception about availability when you arrive.",
    ["walk-in", "without an appointment", "no appointment", "need to book in advance", "can I walk in"]],
  ["check-in", "en", "I booked online. How do I check in?",
    "Go to reception when you arrive. Give them your name or booking reference so they can check you in.",
    ["check in", "check-in", "report to reception", "where do I go when I arrive", "after arriving"]],
  ["missed-turn", "en", "What happens if I miss my turn?",
    "Speak to reception. They can check whether you can return to the queue and explain where you’ll be placed.",
    ["miss my turn", "missed my turn", "missing turn", "missed the turn", "missed my token", "called my token", "called my number", "turn was skipped"]],
  ["missed-appointment", "en", "What if I miss my appointment?",
    "Open My Appointment and verify your registered mobile number. If your missed visit offers a reschedule option, use it to choose a new time. Otherwise, contact reception.",
    ["missed appointment", "miss my appointment", "missed my booking", "missed the appointment", "missed the scheduled visit"]],
  ["rescheduling", "en", "How do I reschedule?",
    "Open My Appointment and verify your registered mobile number. If a reschedule option is available for your visit, follow the steps there.",
    ["reschedule", "change appointment", "change my appointment", "move my appointment", "change my booking"]],
  ["booking", "en", "How do I book a clinic visit?",
    "On the clinic’s booking page, choose Book an appointment, select a doctor and an available date and time, then enter your details and confirm. Reception checks you in when you arrive.",
    ["book an appointment", "book a visit", "make a booking", "schedule a visit", "new appointment", "appointment kaise book kare"]],
  ["no-slots", "en", "What if no appointment times are available?",
    "Try another date or doctor on the booking page. If you can’t find a suitable time, contact reception to ask about availability or walk-ins.",
    ["no slots", "no available slots", "all slots full", "no available times", "fully booked", "cannot select a time"]],
  ["cancel", "en", "How do I cancel my appointment?",
    "Open your private appointment link. If you need to recover it, use My Appointment and verify your registered mobile number. If Cancel appointment is available, select it and confirm. Otherwise, contact reception.",
    ["cancel appointment", "cancel booking", "cancel my visit", "cancel my appointment", "cancelation", "appointment cancellation", "appointment kaise cancel kare"]],
  ["find-booking", "en", "How can I find my appointment or booking reference?",
    "Open My Appointment and verify the mobile number you used when booking. You can view your visits and open their details to see the booking reference.",
    ["find my appointment", "see my appointment details", "view my booking", "lost appointment link", "forgot booking reference", "find my reference"]],
  ["otp", "en", "What if I didn’t receive my verification code?",
    "Check that you entered the mobile number you registered with. When the resend button becomes available, request another code. If you still can’t receive it, contact reception.",
    ["no otp", "did not receive otp", "otp not received", "otp nahi aaya", "resend code", "verification code not received", "otp not coming"]],
  ["otp-invalid", "en", "What if my verification code is invalid or expired?",
    "Enter the most recent six-digit code for the registered number. If it has expired, request a new one using Resend code when available.",
    ["invalid otp", "expired otp", "invalid code", "expired code", "otp is wrong", "code not accepted"]],
  ["wait-time", "en", "How do I see my queue position or waiting time?",
    "After reception checks you in, open your private visit link or My Appointment to see the queue position or estimated wait when available. Estimates can change as the clinic sees patients.",
    ["queue position", "waiting time", "how long will i wait", "patients ahead", "track my queue", "how many people ahead"]],
  ["turn-alert", "en", "How will I know when it’s my turn?",
    "After reception checks you in, open your private visit link or My Appointment to follow your queue status. If clinic messaging is enabled and you agreed to receive updates, you may get a WhatsApp notification when your turn is approaching. Reception can also confirm your status.",
    ["when is my turn", "when my turn", "when will my turn come", "when it's my turn", "my turn when", "know when my turn", "when am i next", "tell me when i'm next", "turn approaching", "turn notification", "will i be notified when my turn comes", "will you call my token"]],
  ["arrival-late", "en", "What if I’m running late?",
    "Contact reception as soon as possible. They can tell you whether you can still check in or whether you should reschedule.",
    ["running late", "arriving late", "late for appointment", "late for booking", "will be late"]],
  ["doctor-unavailable", "en", "What happens if my doctor becomes unavailable?",
    "Check the updates in your private appointment link or My Appointment. If you’re offered a reschedule option, follow it to choose a new time. Contact reception if you need help or haven’t received an update.",
    ["doctor unavailable", "doctor emergency", "doctor running late", "doctor not available", "doctor cancelled"]],
  ["hours-change", "en", "What if the clinic changes its hours after I book?",
    "Check your private appointment link or My Appointment for the latest status. If your booking offers a reschedule option, choose a new time there. Contact reception before travelling if the status is unclear.",
    ["clinic hours changed", "opening hours changed", "clinic changed schedule", "hours change affect booking"]],
  ["feedback", "en", "How do I give feedback after my visit?",
    "If you received a Give feedback link, open it and verify your registered mobile number. After verification, leave feedback for the completed visit.",
    ["give feedback", "leave feedback", "rate my visit", "feedback link", "review my visit"]],
  ["contact", "en", "How do I contact the clinic?",
    "The clinic’s booking page shows the clinic phone number and address. Call reception for questions about your individual visit.",
    ["clinic phone", "clinic address", "reception number", "contact the clinic", "clinic location", "how to reach clinic"]],
  ["hours", "hi", "क्लिनिक कब खुलता है?",
    "खुलने का वर्तमान समय क्लिनिक के बुकिंग पेज पर देखें।",
    ["क्लिनिक कब खुलता है", "क्लिनिक का समय", "खुलने का समय"]],
  ["walk-ins", "hi", "क्या मैं बिना अपॉइंटमेंट आ सकता हूँ?",
    "क्लिनिक के समय में रिसेप्शन बिना अपॉइंटमेंट आए मरीज़ों का पंजीकरण कर सकता है। पहुँचने पर उपलब्धता पूछें।",
    ["बिना अपॉइंटमेंट", "बिना बुकिंग"]],
  ["check-in", "hi", "ऑनलाइन बुकिंग के बाद चेक-इन कैसे करूँ?",
    "पहुँचने पर रिसेप्शन पर जाएँ। चेक-इन के लिए अपना नाम या बुकिंग संदर्भ बताएँ।",
    ["चेक इन", "चेक-इन", "पहुँचने पर कहाँ"]],
  ["missed-turn", "hi", "अगर मेरी बारी छूट जाए तो क्या करूँ?",
    "रिसेप्शन से बात करें। वे बता सकते हैं कि आप कतार में वापस आ सकते हैं या नहीं और आपकी जगह कहाँ होगी।",
    ["बारी छूट", "टोकन छूट", "मेरा टोकन बुलाया"]],
  ["missed-appointment", "hi", "अगर मेरा अपॉइंटमेंट छूट जाए तो क्या करूँ?",
    "मेरा अपॉइंटमेंट खोलें और अपना पंजीकृत मोबाइल नंबर सत्यापित करें। अगर छूटे हुए अपॉइंटमेंट का समय बदलने का विकल्प है, तो नया समय चुनें। वरना रिसेप्शन से संपर्क करें।",
    ["अपॉइंटमेंट छूट", "बुकिंग छूट"]],
  ["rescheduling", "hi", "मैं अपना अपॉइंटमेंट कैसे बदलूँ?",
    "मेरा अपॉइंटमेंट खोलें और अपना पंजीकृत मोबाइल नंबर सत्यापित करें। अगर समय बदलने का विकल्प उपलब्ध है तो दिए गए चरणों का पालन करें।",
    ["अपॉइंटमेंट कैसे बदलूँ", "अपॉइंटमेंट बदलना", "बुकिंग बदलना"]],
  ["booking", "hi", "मैं अपॉइंटमेंट कैसे बुक करूँ?",
    "क्लिनिक के बुकिंग पेज पर डॉक्टर, उपलब्ध तारीख और समय चुनें। अपनी जानकारी भरकर बुकिंग की पुष्टि करें। पहुँचने पर रिसेप्शन पर चेक-इन करें।",
    ["अपॉइंटमेंट कैसे बुक", "अपॉइंटमेंट बुक", "बुकिंग कैसे करें"]],
  ["no-slots", "hi", "अगर कोई अपॉइंटमेंट स्लॉट खाली न हो तो क्या करूँ?",
    "बुकिंग पेज पर दूसरी तारीख या डॉक्टर चुनकर देखें। समय न मिलने पर रिसेप्शन से उपलब्धता पूछें।",
    ["स्लॉट नहीं", "समय उपलब्ध नहीं", "कोई स्लॉट खाली नहीं"]],
  ["cancel", "hi", "मैं अपना अपॉइंटमेंट कैसे रद्द करूँ?",
    "अपना निजी लिंक खोलें या मेरा अपॉइंटमेंट में अपना पंजीकृत नंबर सत्यापित करें। रद्द करने का विकल्प दिखे तो उसे चुनकर पुष्टि करें। वरना रिसेप्शन से संपर्क करें।",
    ["अपॉइंटमेंट रद्द", "बुकिंग रद्द", "अपॉइंटमेंट कैंसल"]],
  ["find-booking", "hi", "मैं अपनी बुकिंग कहाँ देखूँ?",
    "मेरा अपॉइंटमेंट खोलें और बुकिंग में दिया गया मोबाइल नंबर सत्यापित करें। विज़िट का विवरण खोलकर बुकिंग संदर्भ देखें।",
    ["बुकिंग कहाँ देखें", "बुकिंग संदर्भ", "अपॉइंटमेंट लिंक खो गया"]],
  ["otp", "hi", "सत्यापन कोड न मिले तो क्या करूँ?",
    "देखें कि आपने पंजीकृत मोबाइल नंबर डाला है। बटन उपलब्ध होने पर कोड दोबारा भेजें। कोड फिर भी न मिले तो रिसेप्शन से संपर्क करें।",
    ["ओटीपी नहीं आया", "कोड नहीं मिला", "दोबारा कोड"]],
  ["otp-invalid", "hi", "कोड गलत या समाप्त हो गया तो क्या करूँ?",
    "पंजीकृत नंबर के लिए आया सबसे नया छह अंकों का कोड डालें। उसकी समय सीमा समाप्त हो गई है तो नया कोड माँगें।",
    ["गलत ओटीपी", "गलत कोड", "कोड समाप्त", "ओटीपी समाप्त"]],
  ["wait-time", "hi", "अपनी कतार की स्थिति या प्रतीक्षा का समय कैसे देखूँ?",
    "रिसेप्शन पर चेक-इन के बाद अपना निजी विज़िट लिंक या मेरा अपॉइंटमेंट खोलें। उपलब्ध होने पर कतार की स्थिति और अनुमानित प्रतीक्षा दिखेगी। अनुमान बदल सकता है।",
    ["कतार की स्थिति", "प्रतीक्षा का समय", "कितना इंतज़ार", "कितने मरीज़ आगे"]],
  ["turn-alert", "hi", "मुझे कैसे पता चलेगा कि मेरी बारी कब आएगी?",
    "रिसेप्शन पर चेक-इन के बाद अपना निजी लिंक या मेरा अपॉइंटमेंट खोलकर कतार की स्थिति देखें। अगर क्लिनिक में मैसेजिंग चालू है और आपने अपडेट पाने की सहमति दी है, तो बारी नज़दीक आने पर WhatsApp संदेश मिल सकता है। आप रिसेप्शन से भी पूछ सकते हैं।",
    ["मेरी बारी कब", "बारी का पता", "बारी कैसे पता", "बारी आने पर संदेश", "बारी की सूचना"]],
  ["arrival-late", "hi", "अगर मुझे पहुँचने में देर हो रही है तो क्या करूँ?",
    "जल्द से जल्द रिसेप्शन से संपर्क करें। वे बता सकते हैं कि आप अभी चेक-इन कर सकते हैं या समय बदलना होगा।",
    ["देर हो रही", "देर से पहुँच", "अपॉइंटमेंट के लिए देर"]],
  ["doctor-unavailable", "hi", "अगर डॉक्टर उपलब्ध न हों तो क्या करूँ?",
    "अपना निजी अपॉइंटमेंट लिंक या मेरा अपॉइंटमेंट देखें। नया समय चुनने का विकल्प मिले तो उसका उपयोग करें। मदद के लिए रिसेप्शन से संपर्क करें।",
    ["डॉक्टर उपलब्ध नहीं", "डॉक्टर नहीं आए", "डॉक्टर की इमरजेंसी"]],
  ["hours-change", "hi", "बुकिंग के बाद क्लिनिक का समय बदल जाए तो क्या करूँ?",
    "अपना निजी लिंक या मेरा अपॉइंटमेंट खोलकर नई स्थिति देखें। अगर समय बदलने का विकल्प मिले तो नया समय चुनें। स्थिति स्पष्ट न हो तो आने से पहले रिसेप्शन से बात करें।",
    ["क्लिनिक का समय बदल", "खुलने का समय बदल"]],
  ["feedback", "hi", "मैं विज़िट पर प्रतिक्रिया कैसे दूँ?",
    "प्रतिक्रिया देने का लिंक मिला है तो उसे खोलें और पंजीकृत मोबाइल नंबर सत्यापित करें। फिर पूरी हुई विज़िट पर प्रतिक्रिया दें।",
    ["प्रतिक्रिया कैसे दें", "फीडबैक लिंक", "फीडबैक कैसे"]],
  ["contact", "hi", "मैं क्लिनिक से संपर्क कैसे करूँ?",
    "क्लिनिक का फोन नंबर और पता उसके बुकिंग पेज पर हैं। अपनी विज़िट से जुड़े सवालों के लिए रिसेप्शन को फोन करें।",
    ["क्लिनिक का फोन", "क्लिनिक का पता", "रिसेप्शन का नंबर", "क्लिनिक से संपर्क"]],
];

if (!["localhost", "127.0.0.1", "::1"].includes(AppDataSource.options.host))
  throw new Error("Test 1 FAQs can only be seeded into a local database.");

await AppDataSource.initialize();
try {
  const [clinic, duplicate] = await AppDataSource.query(
    "SELECT id FROM clinics WHERE lower(trim(name)) = 'test 1' LIMIT 2",
  );
  if (!clinic || duplicate) throw new Error("Expected exactly one Test 1 clinic.");
  await AppDataSource.transaction(async (manager) => {
    for (const entry of entries) {
      await manager.query(
        `INSERT INTO clinic_faqs (clinic_id, slug, language, question, answer, search_phrases)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (clinic_id, slug, language) DO UPDATE
         SET search_phrases = ARRAY(
           SELECT DISTINCT phrase
           FROM unnest(clinic_faqs.search_phrases || EXCLUDED.search_phrases) AS phrases(phrase)
           ORDER BY phrase
         )`,
        [clinic.id, ...entry],
      );
    }
  });
  console.log("Test 1 FAQs are available in English and Hindi.");
} finally {
  await AppDataSource.destroy();
}
