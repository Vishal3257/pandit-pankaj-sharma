"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PANDIT_EDUCATION_LIST,
  PANDIT_INFO,
  PANDIT_QUALITIES,
  TRUST_PILLARS,
} from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

const QUALITY_ICONS = ["ॐ", "🙏", "📖", "✨", "🪔"];
const TRUST_ICONS = ["🛡️", "📜", "🤝", "🪔", "💛"];

const PANDIT_GALLERY_PHOTOS = [
  {
    src: "/media/pandit/pandit-1.jpg",
    caption: { hi: "वैदिक मार्गदर्शन", en: "Vedic Guidance" },
  },
  {
    src: "/media/pandit/pandit-2.jpg",
    caption: { hi: "धार्मिक सेवा", en: "Spiritual Service" },
  },
  {
    src: "/media/pandit/pandit-3.jpg",
    caption: { hi: "पूजा एवं संकल्प", en: "Puja & Sankalp" },
  },
  {
    src: "/media/pandit/pandit-4.jpg",
    caption: { hi: "नलखेड़ा मंदिर दर्शन", en: "Nalkheda Darshan" },
  },
];

const GUIDANCE_HIGHLIGHTS = [
  {
    icon: "🪷",
    title: { hi: "माँ बगलामुखी पूजन विधि", en: "Baglamukhi Puja Vidhi" },
    desc: {
      hi: "शास्त्रोक्त विधि, पीले वस्त्र एवं शुद्ध सामग्री के साथ संकल्प पूजन और आराधना का मार्गदर्शन।",
      en: "Guidance on scriptural ritual steps, sankalp, and sacred offerings at Nalkheda.",
    },
  },
  {
    icon: "🔥",
    title: { hi: "हवन एवं विशेष यज्ञ", en: "Havan & Special Yagya" },
    desc: {
      hi: "सामान्य, विशेष, औषधीय एवं तांत्रोक्त हवन अनुष्ठानों की पूर्ण प्रक्रिया व शुभ मुहूर्त परामर्श।",
      en: "Complete guidance and muhurat coordination for Samanya, Vishesh, and special Havan rituals.",
    },
  },
  {
    icon: "📜",
    title: { hi: "जन्मकुंडली व शुभ मुहूर्त", en: "Kundli & Muhurat Guidance" },
    desc: {
      hi: "धार्मिक अनुष्ठान, शुभ समय एवं पारंपरिक मार्गदर्शन के लिए व्यक्तिगत परामर्श।",
      en: "Traditional consultation for auspicious timing and spiritual clarity.",
    },
  },
];

export default function AboutPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-labelledby="about-hero-heading"
          className="relative overflow-hidden border-b border-amber-200 bg-gradient-to-b from-amber-50 via-temple-bg to-temple-surface py-10 sm:py-14"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white px-4 py-1 text-xs font-bold text-amber-800 shadow-2xs">
                <span aria-hidden="true">🪷</span>
                <span>
                  {t({
                    hi: "॥ हमारे पूज्य पंडित जी ॥",
                    en: "|| Our Revered Pandit Ji ||",
                  })}
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-3 text-2xl sm:text-4xl xl:text-5xl font-extrabold text-temple-maroon"
              >
                {t({ hi: "पंडित पंकज शर्मा जी", en: "Pandit Pankaj Sharma" })}
              </h1>

              <p className="mt-2.5 text-sm sm:text-base md:text-lg font-bold text-amber-800">
                {t({
                  hi: "आध्यात्मिक ज्ञान, भक्ति और सेवा का प्रतीक – माँ बगलामुखी मंदिर, नलखेड़ा",
                  en: "A Path of Vedic Tradition, Devotion & Service – Maa Baglamukhi Temple, Nalkheda",
                })}
              </p>

              <div className="mt-4 inline-block rounded-full border border-amber-300 bg-amber-100/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-temple-maroon">
                {t({
                  hi: "धर्म, संस्कृति और आस्था के सच्चे साधक",
                  en: "Dedicated to Dharma, Culture & Devotion",
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-4 border-amber-300 bg-white shadow-lg">
                <img
                  src={PANDIT_INFO.heroBannerImage}
                  alt="माँ बगलामुखी मंदिर नलखेड़ा परिसर दृश्य"
                  className="h-52 sm:h-64 w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pandit Ji Profile, Experience & 4 Photos Showcase */}
        <section
          aria-label="Pandit Ji Biography and Experience"
          className="border-b border-amber-200 bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
                <div className="overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card p-3 shadow-md">
                  <img
                    src="/media/pandit/pandit-1.jpg"
                    alt="पंडित पंकज शर्मा जी — माँ बगलामुखी मंदिर नलखेड़ा"
                    className="h-72 sm:h-80 w-full rounded-xl object-cover object-top"
                  />
                  <div className="mt-3 text-center">
                    <div className="text-lg font-extrabold text-temple-maroon">
                      {t(PANDIT_INFO.brandTitle)}
                    </div>
                    <div className="text-xs font-semibold text-amber-800">
                      {t(PANDIT_INFO.templeName)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-4">
                <SectionHeading title={PANDIT_INFO.brandTitle} centered={false} />
                <p className="text-xs sm:text-sm md:text-base leading-relaxed text-temple-text/85">
                  {t({
                    hi: "माँ बगलामुखी मंदिर, नलखेड़ा के पंडित पंकज शर्मा जी वैदिक विधि-विधान, हवन एवं धार्मिक अनुष्ठानों के माध्यम से श्रद्धालुओं को शास्त्रसम्मत मार्गदर्शन प्रदान करते हैं। वे आस्था, परंपरा और सेवा भाव के साथ भक्तों के संकल्पों को विधिवत संपन्न कराने के लिए समर्पित हैं।",
                    en: "Pandit Pankaj Sharma at Maa Baglamukhi Temple, Nalkheda guides devotees through traditional Vedic rituals, puja, and havan with devotion, clarity, and adherence to scriptural customs.",
                  })}
                </p>

                <blockquote className="mt-5 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 text-xs sm:text-sm italic font-semibold text-temple-maroon shadow-2xs">
                  {t({
                    hi: "“धर्म ही जीवन का आधार है, और सेवा ही हमारा संकल्प”",
                    en: "“Dharma is the foundation of life, and service is our sacred resolve”",
                  })}
                  <span className="mt-1 block not-italic text-xs font-bold text-amber-800">
                    — {t(PANDIT_INFO.brandTitle)}
                  </span>
                </blockquote>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 shadow-md">
                  <h2 className="border-b border-amber-200 pb-2.5 text-lg font-extrabold text-temple-maroon">
                    {t({ hi: "शिक्षा एवं अनुभव", en: "Experience & Background" })}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {PANDIT_EDUCATION_LIST.map((item) => (
                      <li
                        key={item.title.en}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-temple-text"
                      >
                        <span
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700"
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                        <span>{t(item.title)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pandit Ji 4 Photos Strip */}
            <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-4 sm:p-5 shadow-xs">
              <h2 className="text-center text-base sm:text-lg font-extrabold text-temple-maroon">
                {t({
                  hi: "पंडित जी के सेवा एवं दर्शन चित्र",
                  en: "Pandit Ji Gallery",
                })}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
                {PANDIT_GALLERY_PHOTOS.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-xl border border-amber-300 bg-amber-50/50 shadow-2xs"
                  >
                    <img
                      src={photo.src}
                      alt={`${t(photo.caption)} — पंडित पंकज शर्मा`}
                      className="h-56 sm:h-52 w-full object-cover object-top"
                    />
                    <figcaption className="p-2.5 text-center text-xs font-bold text-temple-maroon">
                      {t(photo.caption)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Qualities */}
        <section
          aria-labelledby="qualities-heading"
          className="border-b border-amber-200 bg-temple-surface/70 py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div id="qualities-heading">
              <SectionHeading
                title={{
                  hi: "पंडित जी की विशेषताएं",
                  en: "Core Qualities",
                }}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PANDIT_QUALITIES.map((q, idx) => (
                <article
                  key={q.title.en}
                  className="flex flex-col items-center justify-center rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500 hover:shadow-md"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300 bg-gradient-to-br from-amber-100 to-orange-100 text-xl font-bold text-temple-maroon shadow-2xs"
                    aria-hidden="true"
                  >
                    {QUALITY_ICONS[idx % QUALITY_ICONS.length]}
                  </div>
                  <h3 className="mt-3 text-sm sm:text-base font-extrabold text-temple-maroon">
                    {t(q.title)}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Guidance Highlights + Sankalp + Trust Pillars + CTA */}
        <section className="bg-temple-bg py-10 sm:py-12">
          <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12 px-4 sm:px-6">
            {/* Extra Guidance Data */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {GUIDANCE_HIGHLIGHTS.map((item) => (
                <article
                  key={item.title.en}
                  className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 shadow-xs transition hover:border-amber-500"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xl"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <h2 className="text-base font-extrabold text-temple-maroon">
                      {t(item.title)}
                    </h2>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                    {t(item.desc)}
                  </p>
                </article>
              ))}
            </div>

            {/* Sankalp Box */}
            <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border-2 border-amber-300 bg-temple-card p-5 sm:p-7 shadow-sm md:grid-cols-12">
              <div className="md:col-span-7">
                <SectionHeading
                  title={{ hi: "हमारा संकल्प", en: "Our Sankalp" }}
                  centered={false}
                />
                <p className="mt-1 text-xs sm:text-sm md:text-base leading-relaxed text-temple-text/85">
                  {t({
                    hi: "हमारा उद्देश्य है कि प्रत्येक भक्त तक वैदिक परंपरा, धार्मिक आस्था और सकारात्मक ऊर्जा पहुँचे। हम माँ बगलामुखी की कृपा से सभी के जीवन में सुख, शांति और सद्भाव की कामना करते हैं।",
                    en: "Our aim is to share Vedic tradition, devotion, and positive spiritual guidance with every devotee seeking peace and harmony.",
                  })}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/70 p-5 text-center shadow-2xs md:col-span-5">
                <span className="text-2xl" aria-hidden="true">
                  🪷
                </span>
                <p className="mt-2 text-sm sm:text-base md:text-lg font-extrabold leading-snug text-temple-maroon">
                  {t({
                    hi: "“आस्था, विश्वास और सेवा – यही है हमारा संकल्प”",
                    en: "“Faith, Devotion & Service – Our Guiding Sankalp”",
                  })}
                </p>
              </div>
            </div>

            {/* Trust Pillars with Distinct Icons */}
            <div aria-labelledby="trust-heading">
              <div id="trust-heading">
                <SectionHeading
                  title={{
                    hi: "हम पर क्यों करें विश्वास?",
                    en: "Why Devotees Trust Us",
                  }}
                />
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {TRUST_PILLARS.map((pillar, idx) => (
                  <article
                    key={pillar.title.en}
                    className="flex flex-col items-center justify-center rounded-2xl border-2 border-amber-300 bg-temple-card p-4 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500 hover:shadow-md"
                  >
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-xl shadow-2xs"
                      aria-hidden="true"
                    >
                      {TRUST_ICONS[idx % TRUST_ICONS.length]}
                    </span>
                    <h3 className="mt-2.5 text-xs sm:text-sm font-extrabold text-temple-maroon">
                      {t(pillar.title)}
                    </h3>
                  </article>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-temple-surface to-amber-100 p-5 sm:p-6 text-center sm:flex-row sm:text-left">
              <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
                <span className="text-2xl sm:text-3xl" aria-hidden="true">
                  🙏
                </span>
                <h2 className="text-base sm:text-xl font-extrabold text-temple-maroon">
                  {t({
                    hi: "माँ बगलामुखी की कृपा से हमेशा आपके साथ...",
                    en: "With the Grace of Maa Baglamukhi...",
                  })}
                </h2>
              </div>

              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-temple-whatsapp px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-green-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>
                  {t({
                    hi: "WhatsApp पर जुड़ें →",
                    en: "Connect on WhatsApp →",
                  })}
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}