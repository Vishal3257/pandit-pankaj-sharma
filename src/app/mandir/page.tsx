"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PhoneIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

const MANDIR_PHOTOS = [
  {
    src: "/media/mandir/mandir-banner.jpg",
    caption: {
      hi: "माँ बगलामुखी मंदिर मुख्य दर्शन",
      en: "Maa Baglamukhi Temple Main View",
    },
  },
  {
    src: "/media/mandir/mandir-1.jpg",
    caption: {
      hi: "पवित्र मंदिर परिसर एवं प्रांगण",
      en: "Sacred Temple Courtyard",
    },
  },
  {
    src: "/media/mandir/mandir-2.jpg",
    caption: {
      hi: "नलखेड़ा मंदिर शिखर दर्शन",
      en: "Nalkheda Temple Shikhar",
    },
  },
  {
    src: "/media/mandir/mandir-3.jpg",
    caption: {
      hi: "श्रद्धालुओं के दर्शन एवं वातावरण",
      en: "Devotee Darshan & Atmosphere",
    },
  },
];

const MYSTERIES_AND_FAITH = [
  {
    icon: "🪷",
    title: {
      hi: "त्रिशक्ति एवं पीत स्वरूप की मान्यता",
      en: "Trishakti & Golden-Yellow Tradition",
    },
    desc: {
      hi: "परंपरा के अनुसार यहाँ माँ बगलामुखी को बगलामुखी, लक्ष्मी और सरस्वती—तीनों रूपों में पूजित माना जाता है और पीले रंग व हल्दी-पुष्प का विशेष महत्व है।",
      en: "According to temple tradition, Maa Baglamukhi is revered with aspects of wisdom, grace, and devotion, with yellow hues and sacred offerings holding special significance.",
    },
  },
  {
    icon: "🔥",
    title: {
      hi: "हवन कुंड एवं जड़ी-बूटी यज्ञ परंपरा",
      en: "Havan Kund & Sacred Herb Tradition",
    },
    desc: {
      hi: "मंदिर प्रांगण में वैदिक मंत्रोच्चार के साथ विभिन्न संकल्पों के लिए हवन की प्राचीन परंपरा जीवंत है, जिससे सकारात्मक ऊर्जा और शांति की अनुभूति होती है।",
      en: "Vedic havan ceremonies with mantras and sankalp are a living tradition here, fostering calm and spiritual focus.",
    },
  },
  {
    icon: "✨",
    title: {
      hi: "भक्तों की आस्था एवं चमत्कारिक विश्वास",
      en: "Devotee Faith & Reassuring Experiences",
    },
    desc: {
      hi: "देश-प्रदेश से आने वाले अनेक श्रद्धालु कठिन परिस्थितियों, विवादों या मानसिक तनाव के समय माँ के दरबार में संकल्प लेकर शांति व संबल मिलने का अनुभव साझा करते हैं।",
      en: "Many devotees visiting from across India share personal experiences of inner strength, clarity, and reassurance after offering prayers with sankalp.",
    },
  },
];

const TRAVEL_ROUTES = [
  {
    icon: "🛣️",
    mode: { hi: "सड़क मार्ग (Road)", en: "By Road" },
    details: {
      hi: "नलखेड़ा मध्य प्रदेश के आगर मालवा जिले में स्थित है। यह उज्जैन, आगर मालवा, शाजापुर, झालावाड़ और कोटा/रामगंजमंडी मार्गों से सड़क द्वारा सुगमता से जुड़ा है। निजी वाहन, टैक्सी या बस से सीधे मंदिर पहुँचा जा सकता है।",
      en: "Nalkheda is in Agar Malwa district, Madhya Pradesh, well connected by road from Ujjain, Agar Malwa, Shajapur, Jhalawar, and Kota/Ramganjmandi routes via bus, taxi, or private vehicle.",
    },
  },
  {
    icon: "🚆",
    mode: { hi: "निकटतम रेलवे स्टेशन (Train)", en: "Nearest Railway Stations" },
    details: {
      hi: "आस-पास के प्रमुख रेल संपर्क मार्गों में उज्जैन जंक्शन, मक्सी जंक्शन, नागदा और कोटा जंक्शन शामिल हैं। स्टेशन से बस या टैक्सी के माध्यम से नलखेड़ा पहुँचा जा सकता है।",
      en: "Nearby rail hubs include Ujjain Junction, Maksi Junction, Nagda, and Kota Junction, followed by a road transfer via bus or cab to Nalkheda.",
    },
  },
  {
    icon: "✈️",
    mode: { hi: "निकटतम एयरपोर्ट (Air)", en: "Nearest Airports" },
    details: {
      hi: "हवाई मार्ग से आने वाले श्रद्धालुओं के लिए देवी अहिल्याबाई होल्कर एयरपोर्ट (इंदौर) प्रमुख निकटतम विकल्प है, जहाँ से सड़क मार्ग द्वारा नलखेड़ा के लिए यात्रा की जा सकती है।",
      en: "Devi Ahilya Bai Holkar Airport (Indore) is the primary nearby airport, connected to Nalkheda by road.",
    },
  },
];

export default function MandirPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-labelledby="mandir-hero-heading"
          className="border-b border-amber-200 bg-gradient-to-b from-amber-50 via-temple-bg to-temple-surface py-10 sm:py-14"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="text-xs sm:text-sm font-bold text-amber-700">
                {t({
                  hi: "॥ सिद्ध शक्तिपीठ • नलखेड़ा, मध्य प्रदेश ॥",
                  en: "|| Sacred Shakti Dham • Nalkheda, M.P. ||",
                })}
              </p>

              <h1
                id="mandir-hero-heading"
                className="mt-2 text-2xl sm:text-4xl xl:text-5xl font-extrabold text-temple-maroon"
              >
                {t({
                  hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
                  en: "Maa Baglamukhi Temple, Nalkheda",
                })}
              </h1>

              <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-temple-text/85">
                {t({
                  hi: "यह पवित्र मंदिर मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा कस्बे में लखुंदर नदी के तट पर स्थित है। इतिहास, लोक-मान्यता, रहस्य और श्रद्धालुओं की अटूट आस्था इस धाम को विशेष बनाती है।",
                  en: "Located in Nalkheda town of Agar Malwa district, Madhya Pradesh along the Lakhundar River, this temple is renowned for its heritage, sacred traditions, and devotee faith.",
                })}
              </p>

              <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                <Link
                  href="/puja-havan"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow transition hover:from-amber-600 hover:to-orange-700"
                >
                  {t({ hi: "पूजा एवं हवन सेवाएं →", en: "Puja & Havan Services →" })}
                </Link>
                <a
                  href="#how-to-reach"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-amber-400 bg-white px-5 py-2.5 text-sm font-bold text-temple-maroon transition hover:bg-amber-50"
                >
                  {t({ hi: "आने-जाने के रास्ते", en: "How to Reach" })}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-4 border-amber-300 bg-white shadow-lg">
                <img
                  src={PANDIT_INFO.heroBannerImage}
                  alt="माँ बगलामुखी मंदिर नलखेड़ा का भव्य दृश्य"
                  className="h-56 sm:h-68 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Location & History */}
        <section
          aria-label="Temple Location and History"
          className="border-b border-amber-200 bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <article className="rounded-2xl border-2 border-amber-300 bg-temple-card p-6 shadow-xs lg:col-span-5">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    📍
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-temple-maroon">
                    {t({ hi: "कहाँ स्थित है मंदिर?", en: "Where Is the Temple?" })}
                  </h2>
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                  {t({
                    hi: "माँ बगलामुखी मंदिर नलखेड़ा (तहसील नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश) में लखुंदर नदी के किनारे बसा हुआ है। यह शांत व आध्यात्मिक वातावरण भक्तों को गहरी श्रद्धा और एकाग्रता का अनुभव कराता है।",
                    en: "Maa Baglamukhi Temple is situated in Nalkheda town, Agar Malwa district, Madhya Pradesh, beside the Lakhundar River, offering a serene spiritual setting.",
                  })}
                </p>
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-bold text-temple-maroon">
                  {t(PANDIT_INFO.fullAddress)}
                </div>
              </article>

              <article className="rounded-2xl border-2 border-amber-300 bg-temple-card p-6 shadow-xs lg:col-span-7">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    📜
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-temple-maroon">
                    {t({
                      hi: "मंदिर का इतिहास एवं पौराणिक मान्यता",
                      en: "History & Sacred Heritage",
                    })}
                  </h2>
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                  {t({
                    hi: "लोक-मान्यता और पौराणिक कथाओं के अनुसार इस पावन स्थल का संबंध द्वापर युग से जोड़ा जाता है। कहा जाता है कि कुरुक्षेत्र युद्ध में विजय व संकट निवारण के लिए भगवान श्रीकृष्ण के मार्गदर्शन में महाराज युधिष्ठिर ने यहाँ आराधना व हवन किया था। समय के साथ यह स्थल मालवा क्षेत्र की प्रमुख धार्मिक धरोहर के रूप में प्रसिद्ध हुआ।",
                    en: "According to oral tradition and folklore, the site is linked to the Dwapara era, where Pandavas are said to have performed sacred worship and offerings for guidance and strength. Over centuries, it has stood as a major spiritual landmark in Malwa.",
                  })}
                </p>
              </article>
            </div>

            {/* 4 Temple Photos Strip */}
            <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-4 sm:p-5 shadow-xs">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MANDIR_PHOTOS.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-xl border border-amber-300 bg-amber-50/50 shadow-2xs"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-amber-100">
                      <img
                        src={photo.src}
                        alt={`${t(photo.caption)} — नलखेड़ा`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="p-2.5 text-center text-xs font-bold text-temple-maroon">
                      {t(photo.caption)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mysteries & Miraculous Faith */}
        <section
          aria-labelledby="mysteries-heading"
          className="border-b border-amber-200 bg-temple-surface/70 py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div id="mysteries-heading">
              <SectionHeading
                title={{
                  hi: "रहस्य, मान्यताएं एवं चमत्कारिक आस्था",
                  en: "Mysteries, Traditions & Faith",
                }}
                subtitle={{
                  hi: "परंपरागत मान्यताएं और श्रद्धालुओं द्वारा अनुभव की जाने वाली आध्यात्मिक आस्था",
                  en: "Sacred customs and personal experiences shared by devotees",
                }}
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MYSTERIES_AND_FAITH.map((item) => (
                <article
                  key={item.title.en}
                  className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 shadow-xs transition hover:-translate-y-1 hover:border-amber-500"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xl"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <h3 className="text-base font-extrabold text-temple-maroon">
                      {t(item.title)}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                    {t(item.desc)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lakhundar River */}
        <section
          aria-labelledby="river-heading"
          className="border-b border-amber-200 bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-temple-card to-orange-50/60 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl" aria-hidden="true">
                  🌊
                </span>
                <h2
                  id="river-heading"
                  className="text-xl sm:text-2xl font-extrabold text-temple-maroon"
                >
                  {t({
                    hi: "लखुंदर नदी का महत्व",
                    en: "Significance of the Lakhundar River",
                  })}
                </h2>
              </div>

              <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-temple-text/85">
                {t({
                  hi: "नलखेड़ा में माँ बगलामुखी मंदिर के समीप प्रवाहित लखुंदर नदी का स्थानीय जनजीवन और धार्मिक परंपरा में विशेष स्थान है। श्रद्धालु मंदिर दर्शन से पूर्व व पश्चात पवित्रता, शांति और प्रकृति के सान्निध्य का अनुभव करते हैं। नदी के तट और आसपास का हरित वातावरण इस तीर्थ स्थल को शांत व साधना-अनुकूल बनाता है।",
                  en: "Flowing near Maa Baglamukhi Temple in Nalkheda, the Lakhundar River holds an important place in local tradition and temple surroundings, adding calm and natural beauty to the pilgrimage experience.",
                })}
              </p>
            </div>
          </div>
        </section>

        {/* How to Reach */}
        <section
          id="how-to-reach"
          aria-labelledby="reach-heading"
          className="bg-temple-surface/60 py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div id="reach-heading">
              <SectionHeading
                title={{
                  hi: "मंदिर आने-जाने के रास्ते",
                  en: "How to Reach Nalkheda Temple",
                }}
                subtitle={{
                  hi: "सड़क, रेल और हवाई मार्ग से नलखेड़ा पहुँचने की सरल जानकारी",
                  en: "Travel options by road, rail, and air to reach Maa Baglamukhi Temple",
                }}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {TRAVEL_ROUTES.map((route) => (
                <article
                  key={route.mode.en}
                  className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 shadow-xs transition hover:border-amber-500"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xl"
                      aria-hidden="true"
                    >
                      {route.icon}
                    </span>
                    <h3 className="text-base font-extrabold text-temple-maroon">
                      {t(route.mode)}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                    {t(route.details)}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-temple-surface to-amber-100 p-5 sm:p-6 text-center sm:flex-row sm:text-left">
              <div>
                <h2 className="text-base sm:text-xl font-extrabold text-temple-maroon">
                  {t({
                    hi: "दर्शन, पूजा या हवन मार्गदर्शिका के लिए संपर्क करें",
                    en: "Need Guidance for Darshan, Puja or Havan?",
                  })}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-temple-text/80">
                  {t({
                    hi: "पंडित पंकज शर्मा जी से कॉल या WhatsApp पर परामर्श लें।",
                    en: "Connect with Pandit Pankaj Sharma via Call or WhatsApp.",
                  })}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={getWhatsAppBookingUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-temple-whatsapp px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-green-700"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>
                    {t({ hi: "WhatsApp पर जुड़ें →", en: "Connect on WhatsApp →" })}
                  </span>
                </a>
                <a
                  href={`tel:${PANDIT_INFO.primaryPhone}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-400 bg-white px-5 py-2.5 text-sm font-bold text-temple-maroon transition hover:bg-amber-50"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>{PANDIT_INFO.displayPrimaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}