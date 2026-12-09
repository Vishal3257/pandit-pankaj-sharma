import { LocalizedString } from "@/context/LanguageContext";

export interface NavItem {
  href: string;
  label: LocalizedString;
}

export interface SankalpItem {
  title: LocalizedString;
}

export interface PujaHavanServiceItem {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  image: string;
  featuredHome?: boolean;
}

export interface HavanTypeItem {
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
}

export interface HavanPackageItem {
  id: string;
  topTag: LocalizedString;
  badge?: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  dakshinaLabel: LocalizedString;
  dakshinaValue: LocalizedString;
  durationLabel: LocalizedString;
  durationValue: LocalizedString;
  points: LocalizedString[];
  ctaLabel: LocalizedString;
  wide?: boolean;
}

export interface ProcessStepItem {
  step: string;
  title: LocalizedString;
  description: LocalizedString;
}

export interface BenefitItem {
  title: LocalizedString;
}

export interface GalleryPhotoItem {
  id: string;
  category: "mandir" | "puja" | "havan" | "special";
  title: LocalizedString;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: LocalizedString;
  rating: number;
  quote: LocalizedString;
  avatar: string;
}

export interface FaqItem {
  question: LocalizedString;
  answer: LocalizedString;
}

export const PANDIT_INFO = {
  brandTitle: {
    hi: "पंडित पंकज शर्मा",
    en: "Pandit Pankaj Sharma",
  },
  brandSubline: {
    hi: "",
    en: "",
  },
  baglamukhiMantra: {
    hi: "॥ ॐ ह्लीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा ॥",
    en: "|| Om Hleem Baglamukhi Sarvadushtanam Vacham Mukham Padam Stambhaya Jihvam Keelaya Buddhim Vinashaya Hleem Om Swaha ||",
  },
  templeName: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  address: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  fullAddress: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा, जिला आगर मालवा (म.प्र.)",
    en: "Maa Baglamukhi Temple, Nalkheda, Dist. Agar Malwa (M.P.)",
  },
  primaryPhone: "+919644182421",
  secondaryPhone: "+919584885408",
  displayPrimaryPhone: "+91 96441 82421",
  displaySecondaryPhone: "+91 95848 85408",
  email: "contact@panditji.in",
  whatsappNumber: "919644182421",
  logoImage: "/logo.jpg",
  panditPhoto: "/media/pandit/pandit-1.jpg",
  panditSecondaryPhoto: "/media/pandit/pandit-2.jpg",
  heroBannerImage: "/media/mandir/mandir-banner.jpg",
  deityImage: "/media/services/mata-baglamukhi.jpg",
  havanBannerImage: "/media/havan/havan-1.jpg",
};

export const UI_LABELS = {
  jaiMataDi: {
    hi: "॥ जय माँ बगलामुखी ॥",
    en: "|| Jai Maa Baglamukhi ||",
  },
  mantraStrip: {
    hi: "॥ जय माँ बगलामुखी ॥",
    en: "|| Jai Maa Baglamukhi ||",
  },
  whatsappButton: {
    hi: "WhatsApp",
    en: "WhatsApp",
  },
  whatsappConnect: {
    hi: "WhatsApp पर जुड़ें",
    en: "Connect on WhatsApp",
  },
  callNow: {
    hi: "कॉल करें",
    en: "Call Now",
  },
  nav: {
    home: { hi: "होम", en: "Home" },
    about: { hi: "पंडित जी", en: "Pandit Ji" },
    mandir: { hi: "मंदिर", en: "Mandir" },
    pujaHavan: { hi: "पूजा एवं हवन", en: "Puja & Havan" },
    gallery: { hi: "गैलरी", en: "Gallery" },
    testimonials: { hi: "अनुभव", en: "Testimonials" },
    contact: { hi: "संपर्क करें", en: "Contact" },
  },
  footerTagline: {
    hi: "भक्ति, सेवा और विश्वास का प्रतीक",
    en: "Symbol of Devotion, Service & Faith",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: UI_LABELS.nav.home },
  { href: "/about", label: UI_LABELS.nav.about },
  { href: "/mandir", label: UI_LABELS.nav.mandir },
  { href: "/puja-havan", label: UI_LABELS.nav.pujaHavan },
  { href: "/gallery", label: UI_LABELS.nav.gallery },
  { href: "/testimonials", label: UI_LABELS.nav.testimonials },
  { href: "/contact", label: UI_LABELS.nav.contact },
];

export const QUICK_STRIP_ITEMS: {
  label: LocalizedString;
  href: string;
}[] = [
  { label: { hi: "पूजा सेवाएं", en: "Puja Services" }, href: "/puja-havan#puja" },
  {
    label: { hi: "हवन यज्ञ", en: "Havan Yagya" },
    href: "/puja-havan#havan-packages",
  },
  {
    label: { hi: "विशेष अनुष्ठान", en: "Special Rituals" },
    href: "/puja-havan#puja",
  },
  {
    label: { hi: "जन्मकुंडली", en: "Kundli Analysis" },
    href: "/puja-havan#puja",
  },
  { label: { hi: "पूजा सामग्री", en: "Puja Samagri" }, href: "/puja-havan#puja" },
  {
    label: { hi: "आध्यात्मिक मार्गदर्शन", en: "Spiritual Guidance" },
    href: "/contact",
  },
];

export const EIGHT_SANKALP: SankalpItem[] = [
  { title: { hi: "सभी के लिए सुख-शांति", en: "Peace & Harmony for All" } },
  {
    title: {
      hi: "धर्म और संस्कृति का संरक्षण",
      en: "Preservation of Dharma & Culture",
    },
  },
  {
    title: { hi: "सत्य और सेवा का मार्ग", en: "Path of Truth & Service" },
  },
  {
    title: { hi: "समाज में सद्भाव और प्रेम", en: "Goodwill & Love in Society" },
  },
  { title: { hi: "आध्यात्मिक जागरण", en: "Spiritual Awakening" } },
  { title: { hi: "पर्यावरण संरक्षण", en: "Environmental Care" } },
  {
    title: {
      hi: "सकारात्मक समाज निर्माण",
      en: "Building a Positive Society",
    },
  },
  {
    title: {
      hi: "माँ बगलामुखी की कृपा सब पर बनी रहे",
      en: "Blessings of Maa Baglamukhi for All",
    },
  },
];

export const PUJA_HAVAN_SERVICES: PujaHavanServiceItem[] = [
  {
    id: "baglamukhi-puja",
    title: { hi: "बगलामुखी पूजा", en: "Baglamukhi Puja" },
    subtitle: {
      hi: "शक्ति और विजय के लिए",
      en: "For Strength & Clarity",
    },
    description: {
      hi: "माँ बगलामुखी की आराधना एवं वैदिक विधि से विशेष पूजन अनुष्ठान।",
      en: "Traditional Vedic puja dedicated to Maa Baglamukhi at Nalkheda.",
    },
    image: "/media/services/mata-baglamukhi.jpg",
    featuredHome: true,
  },
  {
    id: "havan-yagya",
    title: { hi: "हवन एवं यज्ञ", en: "Havan & Yagya" },
    subtitle: {
      hi: "सकारात्मक ऊर्जा के लिए",
      en: "For Sacred Harmony",
    },
    description: {
      hi: "संकल्प, मंत्रोच्चार एवं शुद्ध आहुतियों के साथ वैदिक हवन यज्ञ।",
      en: "Sacred Vedic havan performed with sankalp, chanting, and offerings.",
    },
    image: "/media/havan/havan-1.jpg",
    featuredHome: true,
  },
  {
    id: "vishesh-anushthan",
    title: { hi: "विशेष अनुष्ठान", en: "Special Anushthan" },
    subtitle: {
      hi: "विविध अनुष्ठानों के लिए",
      en: "For Dedicated Sankalp",
    },
    description: {
      hi: "परिवार व संकल्प के अनुसार शास्त्रोक्त विशेष अनुष्ठान विधि।",
      en: "Scriptural rituals arranged according to devotee sankalp.",
    },
    image: "/media/services/vishesh-anushthan.jpg",
    featuredHome: true,
  },
  {
    id: "puja-samagri",
    title: { hi: "पूजा सामग्री", en: "Puja Samagri" },
    subtitle: {
      hi: "शुद्ध और पवित्र सामग्री",
      en: "Pure & Sacred Samagri",
    },
    description: {
      hi: "पूजा व हवन के लिए आवश्यक पारंपरिक पूजन एवं हवन सामग्री मार्गदर्शन।",
      en: "Guidance and arrangement of sacred puja and havan samagri.",
    },
    image: "/media/services/puja-samagri.jpg",
    featuredHome: true,
  },
  {
    id: "kundli-vishleshan",
    title: { hi: "जन्मकुंडली विश्लेषण", en: "Kundli Analysis" },
    subtitle: {
      hi: "भविष्य मार्गदर्शन के लिए",
      en: "For Guidance & Muhurat",
    },
    description: {
      hi: "जन्मकुंडली अवलोकन, शुभ मुहूर्त व परंपरागत परामर्श।",
      en: "Horoscope overview, muhurat guidance, and spiritual counsel.",
    },
    image: "/media/services/kundli-vishleshan.jpg",
    featuredHome: true,
  },
  {
    id: "sawa-lakh-mahamantra",
    title: { hi: "सवा लाख महामंत्र साधना", en: "Sawa Lakh Mahamantra Sadhana" },
    subtitle: {
      hi: "आध्यात्मिक उन्नति और शांति के लिए",
      en: "For Inner Peace & Focus",
    },
    description: {
      hi: "नियमित जप एवं विधिवत हवन के साथ आध्यात्मिक साधना अनुष्ठान।",
      en: "Dedicated mantra chanting paired with traditional havan.",
    },
    image: "/media/services/mahamantra-sadhna.jpg",
  },
  {
    id: "ashtak-havan",
    title: {
      hi: "माँ बगलामुखी अष्टक हवन",
      en: "Maa Baglamukhi Ashtak Havan",
    },
    subtitle: {
      hi: "सिद्धि, सुरक्षा और कष्ट निवारण हेतु",
      en: "For Peace & Guidance",
    },
    description: {
      hi: "सकारात्मक ऊर्जा एवं संकल्प के लिए विशेष अष्टक हवन अनुष्ठान।",
      en: "Focused Ashtak Havan ceremony following temple tradition.",
    },
    image: "/media/services/ashtak-havan.jpg",
  },
  {
    id: "rudraksha-ratna",
    title: {
      hi: "रुद्राक्ष एवं रत्न संग्रह",
      en: "Rudraksha & Sacred Items",
    },
    subtitle: {
      hi: "शक्ति, शांति और समृद्धि के लिए",
      en: "For Traditional Guidance",
    },
    description: {
      hi: "परंपरागत आध्यात्मिक मार्गदर्शन के अनुसार रुद्राक्ष व रत्न जानकारी।",
      en: "Traditional guidance regarding Rudraksha and sacred items.",
    },
    image: "/media/services/rudraksha-ratna.jpg",
  },
];

export const HAVAN_PACKAGES: HavanPackageItem[] = [
  {
    id: "samanya-havan",
    topTag: { hi: "शांति एवं शुभ आरंभ", en: "Peace & Auspicious Start" },
    title: { hi: "सामान्य हवन", en: "Samanya Havan" },
    subtitle: {
      hi: "सुख-शांति, सकारात्मक ऊर्जा एवं माँ की कृपा हेतु",
      en: "For peace, positive energy & blessings of Maa",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹2,850", en: "₹2,850" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Duration" },
    durationValue: { hi: "लगभग 1 घंटा", en: "Approx. 1 Hour" },
    points: [
      {
        hi: "कुल हवन दक्षिणा ₹2,850 (संकल्प एवं सामान्य हवन सहित)",
        en: "Total Havan Dakshina ₹2,850 (including sankalp & samanya havan)",
      },
      {
        hi: "वैदिक मंत्रोच्चार के साथ विधिवत पूजन व आहुति",
        en: "Traditional puja & offerings with Vedic mantra chanting",
      },
    ],
    ctaLabel: {
      hi: "सामान्य हवन — अभी बुक करें",
      en: "Samanya Havan — Book Now",
    },
  },
  {
    id: "vishesh-havan",
    topTag: { hi: "कष्ट व बाधा निवारण", en: "Relief from Obstacles" },
    title: { hi: "विशेष हवन", en: "Vishesh Havan" },
    subtitle: {
      hi: "कार्य सिद्धि, उन्नति एवं बाधा निवारण हेतु",
      en: "For success, progress & obstacle removal",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹5,600", en: "₹5,600" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Duration" },
    durationValue: { hi: "लगभग 1.5 घंटे", en: "Approx. 1.5 Hours" },
    points: [
      {
        hi: "कुल हवन दक्षिणा ₹5,600 (विशेष संकल्प एवं हवन सहित)",
        en: "Total Havan Dakshina ₹5,600 (including special sankalp & havan)",
      },
      {
        hi: "शास्त्रानुसार आहुति एवं वैदिक पूजन",
        en: "Scriptural offerings & traditional Vedic puja",
      },
    ],
    ctaLabel: {
      hi: "विशेष हवन — अभी बुक करें",
      en: "Vishesh Havan — Book Now",
    },
  },
  {
    id: "mahavishesh-41-aushdhi-havan",
    topTag: { hi: "41 औषधीय विशेष", en: "41 Medicinal Herbs Special" },
    badge: { hi: "विशेष अनुशंसित", en: "Recommended" },
    title: {
      hi: "महाविशेष हवन (41 औषधीय हवन)",
      en: "Mahavishesh Havan (41 Medicinal Herbs)",
    },
    subtitle: {
      hi: "2 घंटे का 41 औषधीय महाविशेष हवन",
      en: "2-hour Mahavishesh Havan with 41 sacred herbs",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹11,700", en: "₹11,700" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Duration" },
    durationValue: { hi: "2 घंटे का विशेष हवन", en: "2-Hour Special Havan" },
    points: [
      {
        hi: "2 घंटे 41 औषधीय महाविशेष हवन — कुल दक्षिणा ₹11,700",
        en: "2-hour 41-herb Mahavishesh Havan — Total Dakshina ₹11,700",
      },
      {
        hi: "सर्वकल्याण, ऐश्वर्य एवं विशेष कृपा हेतु",
        en: "For overall welfare, prosperity & divine grace",
      },
    ],
    ctaLabel: {
      hi: "महाविशेष हवन (41 औषधीय) — अभी बुक करें",
      en: "Mahavishesh Havan (41 Herbs) — Book Now",
    },
  },
  {
    id: "lal-mirch-tantrokta-havan",
    topTag: {
      hi: "51 जड़ी-बूटी • विशेष तांत्रोक्त हवन",
      en: "51 Herbs • Special Tantrokta Havan",
    },
    badge: { hi: "विशेष अनुशंसित", en: "Recommended" },
    title: { hi: "लाल मिर्च तांत्रोक्त हवन", en: "Lal Mirch Tantrokta Havan" },
    subtitle: {
      hi: "51 जड़ी-बूटी एवं सामान्य हवन सहित विशेष लाल मिर्च तांत्रोक्त हवन",
      en: "Special Tantrokta Havan with 51 herbs & samanya havan",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹11,700", en: "₹11,700" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Duration" },
    durationValue: { hi: "लगभग 2 घंटे", en: "Approx. 2 Hours" },
    points: [
      {
        hi: "51 जड़ी-बूटी व सामान्य हवन सहित विशेष लाल मिर्च तांत्रोक्त हवन",
        en: "Special Lal Mirch Tantrokta Havan with 51 herbs & samanya havan",
      },
      {
        hi: "कुल हवन दक्षिणा ₹11,700",
        en: "Total Havan Dakshina ₹11,700",
      },
    ],
    ctaLabel: {
      hi: "लाल मिर्च तांत्रोक्त हवन — अभी बुक करें",
      en: "Lal Mirch Tantrokta Havan — Book Now",
    },
  },
  {
    id: "lalita-tripurasundari-mahavishesh-havan",
    topTag: { hi: "108 जड़ी-बूटी युक्त", en: "With 108 Sacred Herbs" },
    badge: { hi: "महाविशेष अनुष्ठान", en: "Grand Ritual" },
    title: {
      hi: "ललिता त्रिपुरसुंदरी महाविशेष हवन",
      en: "Lalita Tripurasundari Mahavishesh Havan",
    },
    subtitle: {
      hi: "108 जड़ी-बूटी के साथ वैदिक महाविशेष हवन",
      en: "Vedic Mahavishesh Havan with 108 sacred herbs",
    },
    dakshinaLabel: { hi: "दक्षिणा एवं विधि", en: "Dakshina & Vidhi" },
    dakshinaValue: { hi: "कॉल पर जानकारी लें", en: "Inquire on Call" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Duration" },
    durationValue: { hi: "2 घंटा / ढाई घंटे", en: "2 to 2.5 Hours" },
    points: [
      {
        hi: "108 जड़ी-बूटी के साथ वैदिक विधि से सम्पन्न",
        en: "Performed with Vedic vidhi along with 108 herbs",
      },
      {
        hi: "अवधि: 2 घंटा / ढाई घंटे — अन्य हवन से अंतर व विधि जानने हेतु कॉल पर बात करें",
        en: "Duration: 2 to 2.5 hours — speak on call for vidhi & details",
      },
    ],
    ctaLabel: {
      hi: "ललिता त्रिपुरसुंदरी महाविशेष हवन — परामर्श लें",
      en: "Lalita Tripurasundari Mahavishesh Havan — Inquire",
    },
    wide: true,
  },
];

export const HAVAN_TYPES: HavanTypeItem[] = [
  {
    title: { hi: "सामान्य हवन", en: "Samanya Havan" },
    subtitle: { hi: "शांति व संकल्प", en: "Peace & Sankalp" },
    image: "/media/services/mata-baglamukhi.jpg",
  },
  {
    title: { hi: "महामृत्युंजय हवन", en: "Mahamrityunjaya Havan" },
    subtitle: { hi: "आरोग्य व रक्षा", en: "Grace & Well-being" },
    image: "/media/services/vishesh-anushthan.jpg",
  },
  {
    title: { hi: "नवग्रह हवन", en: "Navagraha Havan" },
    subtitle: { hi: "ग्रह संतुलन", en: "Planetary Harmony" },
    image: "/media/services/puja-samagri.jpg",
  },
  {
    title: { hi: "शांति हवन", en: "Shanti Havan" },
    subtitle: { hi: "सुख व स्थिरता", en: "Calm & Stability" },
    image: "/media/mandir/mandir-1.jpg",
  },
];

export const HAVAN_PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: "1",
    title: { hi: "संकल्प", en: "Sankalp" },
    description: {
      hi: "पूजा का संकल्प लेकर उद्देश्य निर्धारित किया जाता है।",
      en: "Setting the spiritual intention and sankalp for the ritual.",
    },
  },
  {
    step: "2",
    title: { hi: "मंत्रोच्चार एवं आहुति", en: "Chanting & Ahuti" },
    description: {
      hi: "वैदिक मंत्रों के साथ अग्नि में आहुति दी जाती है।",
      en: "Offering sacred samagri with Vedic chanting.",
    },
  },
  {
    step: "3",
    title: { hi: "पूर्णाहुति", en: "Purnahuti" },
    description: {
      hi: "अंत में पूर्णाहुति देकर हवन का समापन होता है।",
      en: "Concluding the havan with traditional Purnahuti.",
    },
  },
  {
    step: "4",
    title: { hi: "प्रसाद वितरण", en: "Prasad Distribution" },
    description: {
      hi: "सभी भक्तों में प्रसाद वितरित किया जाता है।",
      en: "Sharing sacred prasad with devotees.",
    },
  },
];

export const BOOKING_STEPS: ProcessStepItem[] = [
  {
    step: "1",
    title: { hi: "सेवा का चयन करें", en: "Select Service" },
    description: {
      hi: "अपनी पसंद की पूजा या हवन सेवा चुनें",
      en: "Choose your desired Puja or Havan",
    },
  },
  {
    step: "2",
    title: { hi: "हमसे संपर्क करें", en: "Contact Us" },
    description: {
      hi: "Call / WhatsApp के माध्यम से",
      en: "Reach out via Call or WhatsApp",
    },
  },
  {
    step: "3",
    title: { hi: "पूजा की पुष्टि करें", en: "Confirm Ritual" },
    description: {
      hi: "और शुभ मुहूर्त में पूजा कराएं",
      en: "Proceed on the auspicious muhurat",
    },
  },
];

export const HAVAN_BENEFITS: BenefitItem[] = [
  {
    title: {
      hi: "वातावरण की शुद्धि और सकारात्मक ऊर्जा",
      en: "Purification of surroundings and positive energy",
    },
  },
  {
    title: {
      hi: "बाधा, दोष और नकारात्मकता से शांति",
      en: "Relief from obstacles and negativity",
    },
  },
  {
    title: {
      hi: "मानसिक शांति और एकाग्रता में वृद्धि",
      en: "Greater mental peace and focus",
    },
  },
  {
    title: {
      hi: "गृह शांति, सद्भाव और सुख-समृद्धि",
      en: "Household peace, harmony, and prosperity",
    },
  },
  {
    title: {
      hi: "आध्यात्मिक संतुलन और मंगलकामना",
      en: "Spiritual balance and auspicious blessings",
    },
  },
];

export const WHY_CHOOSE_ITEMS: BenefitItem[] = [
  { title: { hi: "अनुभवी पंडित जी द्वारा विधि-विधान", en: "Experienced Vedic Guidance" } },
  { title: { hi: "प्राचीन एवं सिद्ध मंदिर परिसर", en: "Sacred Temple Tradition" } },
  { title: { hi: "संपूर्ण श्रद्धा और समर्पण भावना", en: "Sincere Devotion & Care" } },
  { title: { hi: "सुलभ एवं सरल बुकिंग प्रक्रिया", en: "Simple & Clear Inquiry" } },
  { title: { hi: "सभी के लिए समर्पित सेवा", en: "Dedicated Service for All" } },
];

export const PANDIT_QUALITIES: BenefitItem[] = [
  { title: { hi: "वैदिक ज्ञान में निपुणता", en: "Vedic Knowledge" } },
  { title: { hi: "भक्तों के प्रति समर्पण भाव", en: "Devotion to Devotees" } },
  { title: { hi: "शास्त्रों अनुसार सटीक मार्गदर्शन", en: "Scriptural Guidance" } },
  { title: { hi: "सकारात्मक ऊर्जा का संचार", en: "Positive Spiritual Energy" } },
  { title: { hi: "सदैव सेवा के लिए तत्पर", en: "Always Ready to Serve" } },
];

export const PANDIT_EDUCATION_LIST: BenefitItem[] = [
  { title: { hi: "वैदिक शास्त्रों में गहन ज्ञान", en: "Deep study of Vedic traditions" } },
  { title: { hi: "कई वर्षों का धार्मिक अनुभव", en: "Years of ritual & temple experience" } },
  { title: { hi: "हवन एवं पूजा अनुष्ठान के विशेषज्ञ", en: "Experienced in Havan & Puja rituals" } },
  { title: { hi: "जन्मकुंडली विश्लेषण में निपुण", en: "Guidance in Kundli & Muhurat" } },
  { title: { hi: "भक्ति एवं सेवा में समर्पित जीवन", en: "Life dedicated to devotion & service" } },
];

export const TRUST_PILLARS: BenefitItem[] = [
  { title: { hi: "सच्ची आस्था और पारदर्शिता", en: "Sincere Faith & Clarity" } },
  { title: { hi: "अनुभव और विशेषज्ञता", en: "Experience & Expertise" } },
  { title: { hi: "व्यक्तिगत मार्गदर्शन और सहयोग", en: "Personal Guidance & Support" } },
  { title: { hi: "प्राचीन परंपरा का निर्वाह", en: "Upholding Ancient Tradition" } },
  { title: { hi: "भक्तों की संतुष्टि ही हमारी पहचान", en: "Devotee Satisfaction First" } },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "g-mandir-banner",
    category: "mandir",
    title: {
      hi: "माँ बगलामुखी मंदिर मुख्य दर्शन",
      en: "Maa Baglamukhi Temple Main View",
    },
    image: "/media/mandir/mandir-banner.jpg",
  },
  {
    id: "g-mandir-1",
    category: "mandir",
    title: {
      hi: "माँ बगलामुखी मंदिर परिसर",
      en: "Maa Baglamukhi Temple Courtyard",
    },
    image: "/media/mandir/mandir-1.jpg",
  },
  {
    id: "g-mandir-2",
    category: "mandir",
    title: { hi: "नलखेड़ा मंदिर शिखर दर्शन", en: "Nalkheda Temple Shikhar" },
    image: "/media/mandir/mandir-2.jpg",
  },
  {
    id: "g-mandir-3",
    category: "mandir",
    title: { hi: "मंदिर प्रांगण एवं दृश्य", en: "Temple Campus View" },
    image: "/media/mandir/mandir-3.jpg",
  },
  {
    id: "g-1",
    category: "special",
    title: { hi: "पंडित जी एवं श्रद्धालु सम्मान", en: "Pandit Ji & Devotees" },
    image: "/media/gallery/gallery-1.jpg",
  },
  {
    id: "g-2",
    category: "puja",
    title: { hi: "वैदिक पूजन एवं संकल्प", en: "Vedic Puja & Sankalp" },
    image: "/media/gallery/gallery-2.jpg",
  },
  {
    id: "g-3",
    category: "special",
    title: { hi: "आध्यात्मिक आशीर्वाद एवं भेंट", en: "Spiritual Blessings" },
    image: "/media/gallery/gallery-3.jpg",
  },
  {
    id: "g-4",
    category: "havan",
    title: { hi: "हवन कुंड एवं पूजन सामग्री", en: "Havan Kund & Samagri" },
    image: "/media/gallery/gallery-4.jpg",
  },
  {
    id: "g-5",
    category: "havan",
    title: { hi: "वैदिक हवन अनुष्ठान", en: "Vedic Havan Ceremony" },
    image: "/media/gallery/gallery-5.jpg",
  },
  {
    id: "g-6",
    category: "havan",
    title: { hi: "विशेष यज्ञ एवं आहुति", en: "Special Yagya & Offerings" },
    image: "/media/gallery/gallery-6.jpg",
  },
  {
    id: "g-7",
    category: "puja",
    title: { hi: "पूजा एवं दर्शन क्षण", en: "Puja & Darshan Moments" },
    image: "/media/services/mata-baglamukhi.jpg",
  },
  {
    id: "g-8",
    category: "puja",
    title: { hi: "हवन सामग्री एवं मंडप व्यवस्था", en: "Havan Samagri & Mandap" },
    image: "/media/services/puja-samagri.jpg",
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t1",
    name: "Amit Sharma",
    city: { hi: "कोटा", en: "Kota" },
    rating: 5,
    quote: {
      hi: "माँ बगलामुखी मंदिर में पूजा कराना एक अद्भुत अनुभव रहा। पंडित जी की सेवा और मार्गदर्शन बहुत ही श्रेष्ठ है।",
      en: "Having puja performed at Maa Baglamukhi Temple was a deeply fulfilling experience with clear guidance.",
    },
    avatar: "/media/testimonials/devotee-1.jpg",
  },
  {
    id: "t2",
    name: "Priya Meena",
    city: { hi: "नलखेड़ा", en: "Nalkheda" },
    rating: 5,
    quote: {
      hi: "हवन के दौरान जो शांति और सकारात्मक ऊर्जा मिली, वह अविस्मरणीय है। धन्यवाद पंडित जी।",
      en: "The calm and positive atmosphere during the havan was memorable. Grateful to Pandit Ji.",
    },
    avatar: "/media/testimonials/devotee-2.jpg",
  },
  {
    id: "t3",
    name: "Rahul Verma",
    city: { hi: "उज्जैन", en: "Ujjain" },
    rating: 5,
    quote: {
      hi: "पूजा बुकिंग से लेकर पूरी प्रक्रिया तक सब कुछ बहुत व्यवस्थित और सरल है। जरूर सभी को यहाँ आना चाहिए।",
      en: "From initial inquiry to the ritual itself, everything was well-organized and easy to follow.",
    },
    avatar: "/media/testimonials/devotee-3.jpg",
  },
  {
    id: "t4",
    name: "Neha Joshi",
    city: { hi: "इंदौर", en: "Indore" },
    rating: 5,
    quote: {
      hi: "बगलामुखी पूजा के बाद से जीवन में सकारात्मक बदलाव महसूस हुआ है। पंडित जी का आभार।",
      en: "Felt renewed calm and clarity after the Baglamukhi puja. Heartfelt thanks to Pandit Ji.",
    },
    avatar: "/media/testimonials/devotee-4.jpg",
  },
  {
    id: "t5",
    name: "Sandeep Patidar",
    city: { hi: "देवास", en: "Dewas" },
    rating: 5,
    quote: {
      hi: "बहुत ही अनुभवी और विद्वान पंडित जी हैं। उनकी पूजा से मन को शांति और आस्था मिलती है।",
      en: "Very experienced and dedicated guidance; the ritual brought peace and reassurance.",
    },
    avatar: "/media/testimonials/devotee-5.jpg",
  },
  {
    id: "t6",
    name: "Ritu Sharma",
    city: { hi: "भोपाल", en: "Bhopal" },
    rating: 5,
    quote: {
      hi: "मंदिर का वातावरण और पंडित जी की सकारात्मक ऊर्जा, दोनों ही अद्भुत हैं। धन्यवाद।",
      en: "Both the temple atmosphere and the guidance of Pandit Ji were deeply uplifting.",
    },
    avatar: "/media/testimonials/devotee-6.jpg",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: { hi: "पूजा बुकिंग कैसे करें?", en: "How to book a Puja or Havan?" },
    answer: {
      hi: "आप WhatsApp या कॉल के माध्यम से अपनी तिथि, समय और पूजा/हवन का संकल्प साझा करके जानकारी व बुकिंग कर सकते हैं।",
      en: "You can reach out via WhatsApp or phone call to share your preferred dates, sankalp, and ritual details.",
    },
  },
  {
    question: {
      hi: "हवन के लिए क्या सामग्री चाहिए?",
      en: "What samagri is needed for Havan?",
    },
    answer: {
      hi: "हवन एवं पूजा के अनुसार आवश्यक सामग्री, घी व पूजन वस्तुओं की व्यवस्था के बारे में पहले ही स्पष्ट मार्गदर्शन दे दिया जाता है।",
      en: "Guidance on required samagri, offerings, and arrangements is shared clearly in advance.",
    },
  },
  {
    question: { hi: "पूजा का समय क्या है?", en: "What are the timings for Puja?" },
    answer: {
      hi: "पूजा एवं हवन का समय शुभ मुहूर्त, संकल्प के प्रकार और उपलब्धता के अनुसार निर्धारित किया जाता है।",
      en: "Timings are coordinated based on muhurat, sankalp type, and schedule availability.",
    },
  },
];