import type { Locale } from "./questions";

export type { Locale };

export const supportedLocales: Locale[] = ["en", "hi"];

export const localeMeta: Record<Locale, { label: string; native: string; flag: string }> = {
  en: { label: "English", native: "English", flag: "EN" },
  hi: { label: "Hindi", native: "हिन्दी", flag: "हि" },
  kn: { label: "Kannada", native: "ಕನ್ನಡ", flag: "ಕ" },
};

/**
 * UI strings, manually authored for accuracy.
 * Question / option / shloka strings come directly from questions.json.
 */
export const t = {
  /* Navigation & global */
  nav: {
    home: { en: "Home", hi: "मुख्य पृष्ठ" },
    journey: { en: "Begin Journey", hi: "यात्रा शुरू करें" },
    login: { en: "Sign In", hi: "साइन इन" },
    register: { en: "Create Account", hi: "खाता बनाएं" },
    dashboard: { en: "My Reports", hi: "मेरी रिपोर्ट" },
    logout: { en: "Sign Out", hi: "साइन आउट" },
  },

  /* Landing page */
  landing: {
    badge: { en: "Rooted in Classical Jyotish", hi: "शास्त्रीय ज्योतिष पर आधारित" },
    heroTitle: { en: "Your Stars Have a Story.", hi: "आपके सितारों की एक कहानी है।" },
    heroTitle2: { en: "We Help You Read It.", hi: "हम उसे पढ़ने में मदद करते हैं।" },
    heroSub: {
      en: "A personalised Vedic life-map built on your exact birth chart, guided by the wisdom of KN Rao's tradition. Not predictions. Possibilities.",
      hi: "आपकी सटीक जन्मकुंडली पर आधारित एक व्यक्तिगत वैदिक जीवन-मानचित्र, KN राव परंपरा की बुद्धिमत्ता से मार्गदर्शित। भविष्यवाणी नहीं। संभावनाएं।",
    },
    ctaPrimary: { en: "Begin Your Reading", hi: "अपनी कुंडली शुरू करें" },
    ctaSecondary: { en: "How It Works", hi: "यह कैसे काम करता है" },
    pricePill: { en: "₹500 · Delivered in 24 hours", hi: "₹500 · 24 घंटे में डिलीवरी" },



    gitaTitle: { en: "Bhagavad Gītā 2.47", hi: "श्रीमद्भगवद्गीता २.४७" },
    gitaSanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    gitaTransliteration: "karmaṇy-evādhikāras te mā phaleṣu kadāchana",
    gitaMeaning: {
      en: "You have the right to action alone, never to its fruits. Your kundli does not show what will happen. It shows what is yours to do.",
      hi: "तेरा अधिकार केवल कर्म पर है, फलों पर कभी नहीं। कुंडली यह नहीं बताती कि क्या होगा। यह बताती है कि तुम्हें क्या करना है।",
    },

    threeStepsTitle: { en: "Three steps. One map.", hi: "तीन कदम। एक मानचित्र।" },
    step1Title: { en: "Share Your Birth", hi: "अपना जन्म साझा करें" },
    step1Desc: {
      en: "Date, time, and place. The three coordinates of your soul's arrival.",
      hi: "तारीख, समय और स्थान। आपकी आत्मा के आगमन के तीन निर्देशांक।",
    },
    step2Title: { en: "Walk Through Ten Doors", hi: "दस द्वारों से गुज़रें" },
    step2Desc: {
      en: "Ten questions reveal which paths your reading should illuminate most deeply.",
      hi: "दस प्रश्न बताते हैं कि आपकी रिपोर्ट को किन रास्तों पर सबसे गहरा प्रकाश डालना चाहिए।",
    },
    step3Title: { en: "Receive Your Map", hi: "अपना मानचित्र पाएं" },
    step3Desc: {
      en: "Within 24 hours, a richly written PDF report and a free 30-minute consultation.",
      hi: "24 घंटे के भीतर, एक विस्तृत PDF रिपोर्ट और एक मुफ्त 30-मिनट का परामर्श।",
    },

    whatYouGetTitle: { en: "What lives inside your reading", hi: "आपकी रिपोर्ट में क्या होगा" },
    whatYouGet: [
      {
        en: "Your Lagna, dashas, and divisional charts, explained in plain language",
        hi: "आपका लग्न, दशाएं और विभागीय कुंडली, सरल भाषा में",
      },
      {
        en: "Year-by-year timeline of opportunities and tests for the next decade",
        hi: "अगले दशक के अवसरों और चुनौतियों की वर्ष-दर-वर्ष समयरेखा",
      },
      {
        en: "Career, marriage, wealth, and health windows, with specific dates",
        hi: "करियर, विवाह, धन और स्वास्थ्य की समय-सीमा, विशिष्ट तिथियों के साथ",
      },
      {
        en: "KN Rao's PACDARES dignity analysis for every planet",
        hi: "हर ग्रह के लिए KN राव की PACDARES विश्लेषण",
      },
      {
        en: "Personalised guidance based on the paths you choose to walk",
        hi: "आप जो रास्ते चुनते हैं उन पर आधारित व्यक्तिगत मार्गदर्शन",
      },
      {
        en: "A free 30-minute consultation with our Vedic guide",
        hi: "हमारे वैदिक मार्गदर्शक के साथ एक मुफ्त 30-मिनट का परामर्श",
      },
    ],

    earlyAdopterTitle: { en: "Be among our first 100 readings", hi: "हमारी पहली 100 रिपोर्ट में शामिल हों" },
    earlyAdopterDesc: {
      en: "Every one of our first 100 customers receives the consultation completely free, and lifelong access to follow-up readings at half price.",
      hi: "हमारे पहले 100 ग्राहकों को परामर्श पूरी तरह मुफ्त मिलता है, और भविष्य की रिपोर्ट पर आजीवन आधी कीमत।",
    },

    finalCta: { en: "Begin Your Reading", hi: "अपनी कुंडली शुरू करें" },
    finalCtaSub: { en: "₹500 · 24-hour delivery · Free consultation", hi: "₹500 · 24 घंटे · मुफ्त परामर्श" },
  },

  /* Auth screens */
  auth: {
    welcomeBack: { en: "Welcome back", hi: "वापसी पर स्वागत है" },
    signInSub: { en: "Continue your journey with the stars.", hi: "सितारों के साथ अपनी यात्रा जारी रखें।" },
    createAccount: { en: "Create your account", hi: "अपना खाता बनाएं" },
    registerSub: {
      en: "Three details. One reading. A lifetime of clarity.",
      hi: "तीन विवरण। एक रिपोर्ट। आजीवन स्पष्टता।",
    },
    name: { en: "Full Name", hi: "पूरा नाम" },
    email: { en: "Email", hi: "ईमेल" },
    phone: { en: "Phone (optional, for WhatsApp updates)", hi: "फ़ोन (वैकल्पिक, WhatsApp अपडेट के लिए)" },
    password: { en: "Password", hi: "पासवर्ड" },
    continueGoogle: { en: "Continue with Google", hi: "Google से जारी रखें" },
    or: { en: "or", hi: "या" },
    haveAccount: { en: "Already have an account?", hi: "पहले से खाता है?" },
    needAccount: { en: "New to Astroverse?", hi: "Astroverse पर नए हैं?" },
    signIn: { en: "Sign in", hi: "साइन इन" },
    signUp: { en: "Create account", hi: "खाता बनाएं" },
  },

  /* Birth details */
  birth: {
    title: { en: "The three coordinates of your arrival", hi: "आपके आगमन के तीन निर्देशांक" },
    sub: {
      en: "Vedic astrology requires precision. The more accurate, the deeper the reading.",
      hi: "वैदिक ज्योतिष को सटीकता चाहिए। जितना सटीक, उतना गहरा पठन।",
    },
    fullName: { en: "Full Name (as on official records)", hi: "पूरा नाम (आधिकारिक दस्तावेज़ अनुसार)" },
    email: { en: "Email (where you'll receive your reading)", hi: "ईमेल (जहाँ आपको रिपोर्ट मिलेगी)" },
    gender: { en: "Gender", hi: "लिंग" },
    male: { en: "Male", hi: "पुरुष" },
    female: { en: "Female", hi: "स्त्री" },
    other: { en: "Other / Prefer not to say", hi: "अन्य / नहीं बताना चाहते" },
    dob: { en: "Date of Birth", hi: "जन्म तिथि" },
    tob: { en: "Time of Birth", hi: "जन्म समय" },
    tobHelp: {
      en: "Don't know exact time? Pick the closest period.",
      hi: "सटीक समय नहीं पता? निकटतम अवधि चुनें।",
    },
    tobApprox: {
      en: "I don't know exact time",
      hi: "मुझे सटीक समय नहीं पता",
    },
    tobOptions: [
      { value: "06:00", labelEn: "Sunrise (5–7 AM)", labelHi: "सूर्योदय (5–7 बजे)" },
      { value: "10:00", labelEn: "Morning (7 AM–12 PM)", labelHi: "सुबह (7–12 बजे)" },
      { value: "13:00", labelEn: "Noon (12–3 PM)", labelHi: "दोपहर (12–3 बजे)" },
      { value: "17:00", labelEn: "Evening (3–7 PM)", labelHi: "शाम (3–7 बजे)" },
      { value: "21:00", labelEn: "Night (7 PM–12 AM)", labelHi: "रात (7–12 बजे)" },
      { value: "02:00", labelEn: "Late Night (12–5 AM)", labelHi: "देर रात (12–5 बजे)" },
    ],
    city: { en: "City of Birth", hi: "जन्म शहर" },
    cityPlaceholder: { en: "e.g. Bengaluru, Mumbai, Patna", hi: "जैसे बेंगलुरु, मुंबई, पटना" },
    country: { en: "Country", hi: "देश" },
    maritalStatus: { en: "Marital Status", hi: "वैवाहिक स्थिति" },
    single: { en: "Single", hi: "अविवाहित" },
    inRelationship: { en: "In a relationship", hi: "रिश्ते में" },
    married: { en: "Married", hi: "विवाहित" },
    divorced: { en: "Separated / Divorced", hi: "अलग / तलाकशुदा" },
    widowed: { en: "Widowed", hi: "विधवा / विधुर" },
    phoneOptional: { en: "Phone (optional, for WhatsApp delivery)", hi: "फ़ोन (वैकल्पिक, WhatsApp डिलीवरी के लिए)" },
    continue: { en: "Continue to the Ten Doors", hi: "दस द्वारों की ओर बढ़ें" },
  },

  /* Question journey shell */
  journey: {
    progress: { en: "Question {current} of {total}", hi: "प्रश्न {current} / {total}" },
    multiHint: { en: "Choose up to 3. The report stays sharp when focus is clear.", hi: "अधिकतम 3 चुनें। स्पष्ट ध्यान से रिपोर्ट तीक्ष्ण रहती है।" },
    multiSelected: { en: "{n} selected", hi: "{n} चुने गए" },
    next: { en: "Next", hi: "अगला" },
    back: { en: "Back", hi: "पिछला" },
    skip: { en: "Skip", hi: "छोड़ें" },
    finish: { en: "See My Reading", hi: "मेरी रिपोर्ट देखें" },
    selectAtLeastOne: { en: "Choose at least one to continue", hi: "जारी रखने के लिए कम से कम एक चुनें" },
    maxThree: { en: "Maximum 3 selections", hi: "अधिकतम 3 चयन" },
  },

  /* Preview */
  preview: {
    title: { en: "Your reading is ready to be written", hi: "आपकी रिपोर्ट लिखे जाने के लिए तैयार है" },
    sub: {
      en: "Here's what we'll prepare for you. The reading takes up to 24 hours and arrives via email and WhatsApp.",
      hi: "यह हम आपके लिए तैयार करेंगे। रिपोर्ट 24 घंटे में ईमेल और WhatsApp पर आएगी।",
    },
    yourPaths: { en: "The paths you've chosen to explore", hi: "जो रास्ते आपने चुने हैं" },
    summary: {
      birthDetails: { en: "Birth Details", hi: "जन्म विवरण" },
      lifeStage: { en: "Life Stage", hi: "जीवन का चरण" },
      focusAreas: { en: "Focus Areas", hi: "केंद्रित क्षेत्र" },
    },
    pricing: {
      title: { en: "Your investment", hi: "आपका निवेश" },
      reportLine: { en: "Personalised Vedic Report (40+ pages)", hi: "व्यक्तिगत वैदिक रिपोर्ट (40+ पृष्ठ)" },
      consultLine: { en: "Free 30-min consultation (first 100 customers)", hi: "मुफ्त 30 मिनट परामर्श (पहले 100 ग्राहक)" },
      total: { en: "Total", hi: "कुल" },
      free: { en: "FREE", hi: "मुफ्त" },
    },
    pay: { en: "Pay ₹500 with Razorpay", hi: "Razorpay से ₹500 का भुगतान करें" },
    secure: { en: "Secured by Razorpay · UPI, Cards, Netbanking", hi: "Razorpay द्वारा सुरक्षित · UPI, कार्ड, नेट बैंकिंग" },
    edit: { en: "Edit my answers", hi: "मेरे उत्तर बदलें" },

    submitTitle: { en: "Beta Access · Submit Details", hi: "बीटा एक्सेस · विवरण भेजें" },
    submitSub: {
      en: "We're in early launch. For now, share your details and we'll prepare your reading manually within 24 hours. No payment needed during beta.",
      hi: "हम शुरुआती लॉन्च में हैं। अभी अपना विवरण भेजें, हम 24 घंटे में आपकी रिपोर्ट तैयार करेंगे। बीटा में कोई भुगतान नहीं।",
    },
    submitBtn: { en: "Submit My Details", hi: "मेरा विवरण भेजें" },
    submitting: { en: "Submitting...", hi: "भेजा जा रहा है..." },
    submitError: {
      en: "Could not submit. Please check your connection and try again.",
      hi: "भेज नहीं पाए। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।",
    },
  },

  /* Confirmation */
  confirm: {
    title: { en: "Your details are saved", hi: "आपका विवरण सहेज लिया गया" },
    sub: {
      en: "Thank you, {name}. Your personalised Vedic reading will be sent to {email} within 24 hours.",
      hi: "धन्यवाद, {name}। आपकी व्यक्तिगत वैदिक रिपोर्ट 24 घंटे के भीतर {email} पर भेजी जाएगी।",
    },
    referenceLabel: { en: "Reference ID", hi: "संदर्भ ID" },
    nextSteps: {
      en: "What happens next",
      hi: "आगे क्या होगा",
    },
    nextStepsList: [
      {
        en: "Our Vedic guide reviews your birth chart and the paths you've chosen",
        hi: "हमारे वैदिक मार्गदर्शक आपकी जन्मकुंडली और चुने गए रास्तों की समीक्षा करते हैं",
      },
      {
        en: "Your personalised PDF report is prepared and reviewed",
        hi: "आपकी व्यक्तिगत PDF रिपोर्ट तैयार और समीक्षा की जाती है",
      },
      {
        en: "We email it to you, along with a link to book your free consultation",
        hi: "हम इसे आपको ईमेल करते हैं, साथ ही मुफ्त परामर्श बुक करने का लिंक भी",
      },
    ],
    backHome: { en: "Back to home", hi: "मुख्य पृष्ठ पर वापस" },
  },

  /* Common */
  common: {
    required: { en: "Required", hi: "आवश्यक" },
    optional: { en: "Optional", hi: "वैकल्पिक" },
    next: { en: "Next", hi: "अगला" },
    back: { en: "Back", hi: "पिछला" },
    save: { en: "Save", hi: "सहेजें" },
    loading: { en: "Loading...", hi: "लोड हो रहा है..." },
    disclaimer: {
      en: "Astroverse readings are for guidance and reflection only. Not a substitute for professional medical, financial, or legal advice.",
      hi: "Astroverse रिपोर्ट केवल मार्गदर्शन और चिंतन के लिए हैं। चिकित्सा, वित्तीय या कानूनी सलाह का विकल्प नहीं।",
    },
  },
} as const;

type StringPair = { en: string; hi: string };

export function tr(pair: StringPair, locale: Locale): string {
  if (locale === "en") return pair.en;
  if (locale === "hi") return pair.hi;
  return pair.en;
}

export function trWith(pair: StringPair, locale: Locale, vars: Record<string, string | number>): string {
  let s = tr(pair, locale);
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
