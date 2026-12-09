import type { LocalizedString } from "@/context/LanguageContext";

export interface NavItem {
  label: LocalizedString;
  href: string;
}

export interface PujaHavanService {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  image: string;
}

export interface HavanPackage {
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
  wide?: boolean;
}

export interface HavanTypeItem {
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
}

export interface StepItem {
  step: number;
  title: LocalizedString;
  description: LocalizedString;
}

export interface BenefitItem {
  title: LocalizedString;
}

export type GalleryCategoryKey = "all" | "mandir" | "puja" | "havan" | "videos";

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategoryKey, "all">;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: LocalizedString;
  caption: LocalizedString;
}

export const PANDIT_INFO = {
  brandTitle: {
    hi: "पंडित पंकज शर्मा",
    en: "Pandit Pankaj Sharma",
  },
  panditName: {
    hi: "पंडित पंकज शर्मा जी",
    en: "Pandit Pankaj Sharma Ji",
  },
  templeName: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  locationLine: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा, जिला आगर मालवा (म.प्र.)",
    en: "Maa Baglamukhi Temple, Nalkheda, Dist. Agar Malwa (M.P.)",
  },
  primaryPhone: "+919644182421",
  secondaryPhone: "+919644182421",
  whatsappNumber: "919644182421",
  displayPrimaryPhone: "+91 96441 82421",
  displayWhatsappNumber: "+91 96441 82421",
  email: "pankajsharma17091996@gmail.com",
  logoImage: "/logo.jpg",
  heroImage: "/media/mandir/mandir-banner.jpg",
  baglamukhiMantra: {
    hi: "॥ ॐ ह्लीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा ॥",
    en: "|| Om Hleem Baglamukhi Sarvadushtanam Vacham Mukham Padam Stambhaya Jihvam Keelaya Buddhim Vinashaya Hleem Om Swaha ||",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: { hi: "होम", en: "Home" }, href: "/" },
  { label: { hi: "पंडित जी", en: "Pandit Ji" }, href: "/about" },
  { label: { hi: "मंदिर", en: "Mandir" }, href: "/mandir" },
  { label: { hi: "पूजा एवं हवन", en: "Puja & Havan" }, href: "/puja-havan" },
  { label: { hi: "गैलरी", en: "Gallery" }, href: "/gallery" },
  { label: { hi: "अनुभव", en: "Reviews" }, href: "/testimonials" },
  { label: { hi: "संपर्क करें", en: "Contact" }, href: "/contact" },
];

export const UI_LABELS = {
  whatsappButton: {
    hi: "WhatsApp",
    en: "WhatsApp",
  },
  bookPujaCta: {
    hi: "पूजा बुक करें →",
    en: "Book Puja →",
  },
  knowMoreCta: {
    hi: "हमारे बारे में जानें →",
    en: "About Pandit Ji →",
  },
  callNow: {
    hi: "अभी कॉल करें",
    en: "Call Now",
  },
  whatsappConnect: {
    hi: "WhatsApp पर जुड़ें",
    en: "Chat on WhatsApp",
  },
  footerTagline: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा में वैदिक पूजा, हवन यज्ञ एवं धार्मिक मार्गदर्शन।",
    en: "Vedic Puja, Havan rituals, and sacred temple guidance at Maa Baglamukhi Temple, Nalkheda.",
  },
  quickLinksTitle: {
    hi: "त्वरित लिंक",
    en: "Quick Links",
  },
  contactInfoTitle: {
    hi: "संपर्क विवरण",
    en: "Contact Information",
  },
};

export const PUJA_HAVAN_SERVICES: PujaHavanService[] = [
  {
    id: "baglamukhi-puja",
    title: { hi: "माँ बगलामुखी पूजा", en: "Maa Baglamukhi Puja" },
    subtitle: {
      hi: "संकल्प, अभिषेक व विशेष पाठ",
      en: "Sankalp, Abhishek & Sacred Recitation",
    },
    description: {
      hi: "जीवन में शांति, सकारात्मक ऊर्जा एवं बाधा निवारण के संकल्प के साथ शास्त्रीय विधि से पूजा।",
      en: "Traditional worship performed with sacred mantras and sankalp for peace and clarity.",
    },
    image: "/media/puja/puja-1.jpg",
  },
  {
    id: "havan-yagya",
    title: { hi: "हवन एवं यज्ञ अनुष्ठान", en: "Havan & Yagya Rituals" },
    subtitle: {
      hi: "वैदिक मंत्रोच्चार व शुद्ध आहुति",
      en: "Vedic Mantras & Pure Offerings",
    },
    description: {
      hi: "वातावरण की शुद्धि, सुख-शांति और शुभ संकल्पों की पूर्ति के लिए वैदिक हवन अनुष्ठान।",
      en: "Sacred fire rituals conducted with pure samagri and traditional Vedic chants.",
    },
    image: "/media/havan/havan-1.jpg",
  },
  {
    id: "vishesh-anushthan",
    title: { hi: "विशेष अनुष्ठान व पाठ", en: "Special Anushthan & Path" },
    subtitle: {
      hi: "निर्धारित दिवसों का विशेष विधान",
      en: "Dedicated Multi-Part Rituals",
    },
    description: {
      hi: "भक्तों की आवश्यकता और शुभ मुहूर्त के अनुसार विशेष वैदिक पाठ एवं अनुष्ठान।",
      en: "Customized Vedic path and rituals scheduled according to auspicious timing and sankalp.",
    },
    image: "/media/puja/puja-2.jpg",
  },
  {
    id: "janmkundli-paramarsh",
    title: {
      hi: "जन्मकुंडली एवं धार्मिक मार्गदर्शन",
      en: "Kundli & Spiritual Guidance",
    },
    subtitle: {
      hi: "परामर्श, शुभ मुहूर्त व विधि",
      en: "Consultation, Muhurat & Guidance",
    },
    description: {
      hi: "पूजा, हवन, व्रत व शुभ मुहूर्त से जुड़े विषयों पर शास्त्रीय परामर्श एवं मार्गदर्शन।",
      en: "Traditional guidance regarding auspicious dates, ritual procedures, and temple visits.",
    },
    image: "/media/puja/puja-3.jpg",
  },
];

export const HAVAN_PACKAGES: HavanPackage[] = [
  {
    id: "samanya-havan",
    topTag: { hi: "शांति एवं शुभ आरंभ", en: "Peace & Auspicious Start" },
    title: { hi: "सामान्य हवन", en: "Samanya Havan" },
    subtitle: {
      hi: "सुख-शांति, सकारात्मक ऊर्जा एवं माँ की कृपा हेतु",
      en: "For household peace, positivity, and divine blessings",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹2,850", en: "₹2,850" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Time" },
    durationValue: { hi: "लगभग 1 घंटा", en: "Approx. 1 Hour" },
    points: [
      {
        hi: "संकल्प, गणेश-मातृका पूजन एवं वैदिक हवन आहुतियां",
        en: "Sankalp, initial puja, and sacred Vedic Havan offerings",
      },
      {
        hi: "पूजा व हवन की आवश्यक सामग्री सम्मिलित",
        en: "Standard Puja and Havan samagri included",
      },
    ],
  },
  {
    id: "vishesh-havan",
    topTag: { hi: "कष्ट व बाधा निवारण", en: "Obstacle & Stress Relief" },
    title: { hi: "विशेष हवन", en: "Vishesh Havan" },
    subtitle: {
      hi: "कार्य सिद्धि, उन्नति एवं बाधा निवारण हेतु",
      en: "For progress, harmony, and overcoming obstacles",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹5,600", en: "₹5,600" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Time" },
    durationValue: { hi: "लगभग 1.5 घंटे", en: "Approx. 1.5 Hours" },
    points: [
      {
        hi: "विस्तृत संकल्प, मंत्र जाप एवं विशेष हवन विधि",
        en: "Detailed sankalp, mantra chanting, and expanded Havan ritual",
      },
      {
        hi: "आवश्यक पूजन व हवन सामग्री सहित संपन्न",
        en: "Includes required ritual samagri",
      },
    ],
  },
  {
    id: "mahavishesh-41",
    topTag: { hi: "41 औषधीय विशेष", en: "With 41 Herbs" },
    badge: { hi: "विशेष अनुशंसित", en: "Recommended" },
    title: {
      hi: "महाविशेष हवन (41 औषधीय हवन)",
      en: "Mahavishesh Havan (41 Herbs)",
    },
    subtitle: {
      hi: "2 घंटे का 41 औषधीय महाविशेष हवन",
      en: "2-hour sacred Havan with 41 traditional herbs",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹11,700", en: "₹11,700" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Time" },
    durationValue: { hi: "2 घंटे का विशेष हवन", en: "Approx. 2 Hours" },
    points: [
      {
        hi: "41 विशेष औषधियों एवं शुद्ध सामग्री के साथ आहुति",
        en: "Performed with 41 selected herbs and pure offerings",
      },
      {
        hi: "संकल्प, पाठ एवं पूर्ण हवन विधि सम्मिलित",
        en: "Complete sankalp, recitation, and Havan ceremony",
      },
    ],
  },
  {
    id: "lal-mirch-tantrokt",
    topTag: { hi: "51 जड़ी-बूटी • विशेष हवन", en: "51 Herbs • Special Havan" },
    badge: { hi: "विशेष अनुशंसित", en: "Recommended" },
    title: {
      hi: "लाल मिर्च तांत्रोक्त हवन",
      en: "Lal Mirch Havan",
    },
    subtitle: {
      hi: "51 जड़ी-बूटी एवं सामान्य हवन सहित विशेष हवन",
      en: "Special Havan with 51 herbs and traditional offerings",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹11,700", en: "₹11,700" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Time" },
    durationValue: { hi: "लगभग 2 घंटे", en: "Approx. 2 Hours" },
    points: [
      {
        hi: "51 जड़ी-बूटियों एवं निर्दिष्ट सामग्री के साथ विधान",
        en: "Conducted with 51 traditional herbs and prescribed items",
      },
      {
        hi: "परामर्श एवं संकल्प के अनुसार पूर्ण विधि",
        en: "Full ritual guidance as per sankalp and consultation",
      },
    ],
  },
  {
    id: "lalita-mahavishesh",
    topTag: { hi: "108 जड़ी-बूटी युक्त", en: "With 108 Herbs" },
    badge: { hi: "महाविशेष अनुष्ठान", en: "Grand Ritual" },
    title: {
      hi: "ललिता त्रिपुरसुंदरी महाविशेष हवन",
      en: "Lalita Tripurasundari Mahavishesh Havan",
    },
    subtitle: {
      hi: "108 जड़ी-बूटी के साथ वैदिक महाविशेष हवन",
      en: "Vedic Mahavishesh Havan with 108 sacred herbs",
    },
    dakshinaLabel: { hi: "दक्षिणा एवं विधि", en: "Dakshina & Details" },
    dakshinaValue: { hi: "कॉल पर जानकारी लें", en: "Enquire on Call" },
    durationLabel: { hi: "अनुमानित समय", en: "Estimated Time" },
    durationValue: { hi: "2 घंटा / ढाई घंटे", en: "2 Hours / 2.5 Hours" },
    points: [
      {
        hi: "108 जड़ी-बूटियों के साथ विस्तृत वैदिक महाविशेष हवन",
        en: "Performed traditionally with 108 sacred herbs",
      },
      {
        hi: "अवधि: 2 से 2.5 घंटे — संपूर्ण विधि व विवरण हेतु कॉल करें",
        en: "Duration: 2 to 2.5 Hours — Call to understand full ritual details",
      },
    ],
    wide: true,
  },
];

export const HAVAN_TYPES: HavanTypeItem[] = [
  {
    title: { hi: "शांति हवन", en: "Shanti Havan" },
    subtitle: { hi: "सुख व शांति हेतु", en: "Peace & Harmony" },
    image: "/media/havan/havan-1.jpg",
  },
  {
    title: { hi: "नवग्रह हवन", en: "Navgraha Havan" },
    subtitle: { hi: "ग्रह संतुलन हेतु", en: "Planetary Balance" },
    image: "/media/havan/havan-2.jpg",
  },
  {
    title: { hi: "विशेष अनुष्ठान हवन", en: "Special Anushthan" },
    subtitle: { hi: "संकल्प पूर्ति हेतु", en: "Dedicated Sankalp" },
    image: "/media/havan/havan-3.jpg",
  },
  {
    title: { hi: "महायज्ञ हवन", en: "Mahayagya Havan" },
    subtitle: { hi: "सामूहिक व विशेष", en: "Grand Ceremony" },
    image: "/media/havan/havan-4.jpg",
  },
];

export const HAVAN_PROCESS_STEPS: StepItem[] = [
  {
    step: 1,
    title: { hi: "संकल्प एवं पूजन", en: "Sankalp & Puja" },
    description: {
      hi: "भक्त के नाम, गोत्र व संकल्प के साथ विधिपूर्वक पूजन प्रारंभ होता है।",
      en: "Ritual begins with devotee's name, gotra, and sacred sankalp.",
    },
  },
  {
    step: 2,
    title: { hi: "अग्नि प्रज्वलन", en: "Sacred Fire Ignition" },
    description: {
      hi: "वैदिक मंत्रों के उच्चारण के साथ हवन कुंड में अग्नि प्रज्वलित की जाती है।",
      en: "Sacred fire is kindled in the Havan kund with Vedic chants.",
    },
  },
  {
    step: 3,
    title: { hi: "मंत्रोच्चार एवं आहुति", en: "Mantras & Offerings" },
    description: {
      hi: "घी, समिधा, जड़ी-बूटी व शुद्ध सामग्री से मंत्रपूर्वक आहुतियां दी जाती हैं।",
      en: "Offerings of ghee, herbs, and pure samagri are made with mantras.",
    },
  },
  {
    step: 4,
    title: { hi: "पूर्णाहुति एवं आशीर्वाद", en: "Purnahuti & Blessings" },
    description: {
      hi: "पूर्णाहुति, आरती एवं शांति पाठ के साथ अनुष्ठान का समापन होता है।",
      en: "Concludes with Purnahuti, Aarti, Shanti Path, and blessings.",
    },
  },
];

export const HAVAN_BENEFITS: BenefitItem[] = [
  {
    title: {
      hi: "मन व वातावरण में शांति और सकारात्मक ऊर्जा का संचार",
      en: "Brings mental calm and positive energy to surroundings",
    },
  },
  {
    title: {
      hi: "परिवार में सद्भाव, एकता एवं शुभ संस्कारों की वृद्धि",
      en: "Encourages harmony, unity, and devotional values",
    },
  },
  {
    title: {
      hi: "शास्त्रोक्त विधि से संकल्प व आस्था को सुदृढ़ आधार",
      en: "Supports sincere sankalp through traditional Vedic practice",
    },
  },
  {
    title: {
      hi: "माँ बगलामुखी मंदिर, नलखेड़ा की पावन परंपरा का अनुभव",
      en: "Experience the sacred tradition of Maa Baglamukhi Temple, Nalkheda",
    },
  },
];

export const BOOKING_STEPS: StepItem[] = [
  {
    step: 1,
    title: { hi: "पूजा या हवन चुनें", en: "Select Puja or Havan" },
    description: {
      hi: "अपनी आवश्यकता व संकल्प के अनुसार सेवा या हवन पैकेज चुनें।",
      en: "Choose the ritual or Havan package matching your sankalp.",
    },
  },
  {
    step: 2,
    title: { hi: "कॉल या WhatsApp पर बात करें", en: "Call or Message on WhatsApp" },
    description: {
      hi: "तिथि, समय, सामग्री व संकल्प की जानकारी के लिए संपर्क करें।",
      en: "Connect to confirm date, time, samagri, and sankalp details.",
    },
  },
  {
    step: 3,
    title: { hi: "संकल्प एवं अनुष्ठान संपन्न", en: "Confirm & Perform Ritual" },
    description: {
      hi: "निर्धारित समय पर शास्त्रीय विधि से पूजा या हवन संपन्न कराया जाता है।",
      en: "Ritual is performed as scheduled following Vedic tradition.",
    },
  },
];

export const WHY_CHOOSE_ITEMS: BenefitItem[] = [
  {
    title: { hi: "वैदिक एवं शास्त्रीय विधि", en: "Traditional Vedic Method" },
  },
  {
    title: { hi: "नलखेड़ा मंदिर की पावन परंपरा", en: "Nalkheda Temple Heritage" },
  },
  {
    title: { hi: "शुद्ध सामग्री व स्पष्ट मार्गदर्शन", en: "Pure Samagri & Clear Guidance" },
  },
  {
    title: { hi: "त्वरित कॉल व WhatsApp सहायता", en: "Prompt Call & WhatsApp Support" },
  },
  {
    title: { hi: "भक्तों के प्रति समर्पित सेवा", en: "Devoted Service to Devotees" },
  },
];

export const GALLERY_TABS: { key: GalleryCategoryKey; label: LocalizedString }[] = [
  { key: "all", label: { hi: "सभी", en: "All" } },
  { key: "mandir", label: { hi: "मंदिर दृश्य", en: "Mandir" } },
  { key: "puja", label: { hi: "पूजा", en: "Puja" } },
  { key: "havan", label: { hi: "हवन", en: "Havan" } },
  { key: "videos", label: { hi: "वीडियो", en: "Videos" } },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "mandir-1",
    category: "mandir",
    type: "image",
    src: "/media/mandir/mandir-banner.jpg",
    title: { hi: "माँ बगलामुखी मंदिर परिसर", en: "Maa Baglamukhi Temple View" },
    caption: {
      hi: "नलखेड़ा स्थित पावन मंदिर प्रांगण का दृश्य।",
      en: "Sacred temple premises view at Nalkheda.",
    },
  },
  {
    id: "puja-1",
    category: "puja",
    type: "image",
    src: "/media/puja/puja-1.jpg",
    title: { hi: "वैदिक पूजा अनुष्ठान", en: "Vedic Puja Ritual" },
    caption: {
      hi: "संकल्प व मंत्रोच्चार के साथ पूजा विधि।",
      en: "Traditional worship with sankalp and mantras.",
    },
  },
  {
    id: "havan-1",
    category: "havan",
    type: "image",
    src: "/media/havan/havan-1.jpg",
    title: { hi: "पवित्र हवन कुंड", en: "Sacred Havan Kund" },
    caption: {
      hi: "शुद्ध सामग्री व आहुतियों के साथ हवन।",
      en: "Havan performed with pure offerings.",
    },
  },
  {
    id: "havan-2",
    category: "havan",
    type: "image",
    src: "/media/havan/havan-2.jpg",
    title: { hi: "विशेष यज्ञ विधान", en: "Special Yagya Ceremony" },
    caption: {
      hi: "सकारात्मक ऊर्जा व शांति हेतु अनुष्ठान।",
      en: "Ceremony for harmony and positivity.",
    },
  },
];