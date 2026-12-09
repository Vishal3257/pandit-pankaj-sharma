"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, TESTIMONIALS_DATA } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PhoneIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

const EXPERIENCE_TAGS = [
  { hi: "बगलामुखी पूजा अनुभव", en: "Baglamukhi Puja" },
  { hi: "हवन अनुष्ठान", en: "Havan Ritual" },
  { hi: "सरल पूजा बुकिंग", en: "Smooth Booking" },
  { hi: "सकारात्मक मार्गदर्शन", en: "Spiritual Guidance" },
  { hi: "अनुभवी विधि-विधान", en: "Vedic Tradition" },
  { hi: "मंदिर दर्शन अनुभव", en: "Temple Experience" },
];

const DEVOTEE_HIGHLIGHTS = [
  {
    icon: "🙏",
    title: { hi: "स्पष्ट एवं शांत मार्गदर्शन", en: "Clear & Calm Guidance" },
    desc: {
      hi: "भक्तों को पूजा व हवन से पहले संकल्प, समय और विधि की सरल जानकारी मिलती है, जिससे यात्रा व अनुष्ठान सहज रहता है।",
      en: "Devotees receive clear guidance on sankalp, timing, and ritual steps beforehand for a smooth experience.",
    },
  },
  {
    icon: "🔥",
    title: { hi: "श्रद्धापूर्ण हवन वातावरण", en: "Devotional Havan Setting" },
    desc: {
      hi: "वैदिक मंत्रोच्चार और परंपरागत विधि के साथ होने वाले हवन से श्रद्धालुओं को शांति व सकारात्मकता की अनुभूति होती है।",
      en: "Chanting and traditional offerings create a peaceful, uplifting atmosphere during rituals.",
    },
  },
  {
    icon: "📞",
    title: { hi: "सीधा संपर्क एवं सहयोग", en: "Direct Support & Clarity" },
    desc: {
      hi: "कॉल या WhatsApp के माध्यम से तिथि, मुहूर्त और आवश्यक जानकारी के लिए सीधा संवाद संभव रहता है।",
      en: "Direct call and WhatsApp support helps coordinate dates, muhurat, and general inquiries easily.",
    },
  },
];

export default function TestimonialsPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-labelledby="testimonials-hero-heading"
          className="border-b border-amber-200 bg-gradient-to-b from-amber-50 via-temple-bg to-temple-surface py-10 sm:py-12 text-center"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-xs sm:text-sm font-bold text-amber-700">
              {t({
                hi: "॥ श्रद्धालुओं के विचार एवं आस्था ॥",
                en: "|| Devotee Reflections & Faith ||",
              })}
            </p>
            <h1
              id="testimonials-hero-heading"
              className="mt-2 text-2xl sm:text-4xl font-extrabold text-temple-maroon"
            >
              {t({ hi: "भक्तों के अनुभव", en: "Devotee Testimonials" })}
            </h1>
            <p className="mt-2.5 text-xs sm:text-sm md:text-base text-temple-text/80">
              {t({
                hi: "माँ बगलामुखी मंदिर, नलखेड़ा में पूजा एवं हवन अनुष्ठान से जुड़े श्रद्धालुओं के अनुभव।",
                en: "Experiences shared by devotees who sought puja, havan, and guidance in Nalkheda.",
              })}
            </p>

            {/* Quick Summary Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold text-temple-maroon">
              <span className="rounded-full border border-amber-300 bg-white px-3.5 py-1.5 shadow-2xs">
                ★ 5.0 {t({ hi: "श्रद्धालु रेटिंग", en: "Devotee Rating" })}
              </span>
              <span className="rounded-full border border-amber-300 bg-white px-3.5 py-1.5 shadow-2xs">
                🪷 {t({ hi: "नलखेड़ा वैदिक परंपरा", en: "Nalkheda Tradition" })}
              </span>
              <span className="rounded-full border border-amber-300 bg-white px-3.5 py-1.5 shadow-2xs">
                💬 {t({ hi: "कॉल एवं WhatsApp सहायता", en: "Call & WhatsApp Support" })}
              </span>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section
          aria-label="Devotee Reviews"
          className="border-b border-amber-200 bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              title={{ hi: "भक्तों की राय", en: "Words from Devotees" }}
              subtitle={{
                hi: "विभिन्न शहरों से आए भक्तों द्वारा साझा किए गए आध्यात्मिक अनुभव",
                en: "Reflections shared by visitors across cities",
              }}
            />

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-temple-card p-5 shadow-sm transition hover:-translate-y-1 hover:border-amber-500"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.avatar}
                          alt={`${item.name} — ${t(item.city)}`}
                          className="h-12 w-12 shrink-0 rounded-full border-2 border-amber-300 object-cover object-top"
                        />
                        <div>
                          <h2 className="text-sm sm:text-base font-extrabold text-temple-maroon">
                            {item.name}
                          </h2>
                          <p className="text-xs font-medium text-temple-text/70">
                            {t(item.city)}
                          </p>
                        </div>
                      </div>
                      <div
                        className="text-sm text-amber-500 shrink-0"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {"★".repeat(item.rating)}
                      </div>
                    </div>

                    <div className="mt-3">
                      <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        {t(EXPERIENCE_TAGS[idx % EXPERIENCE_TAGS.length])}
                      </span>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                      “{t(item.quote)}”
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Devotee Highlights & CTA */}
        <section className="bg-temple-surface/70 py-10 sm:py-12">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div>
              <SectionHeading
                title={{
                  hi: "श्रद्धालुओं द्वारा सराही गई प्रमुख बातें",
                  en: "Highlights Shared by Visitors",
                }}
              />

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {DEVOTEE_HIGHLIGHTS.map((point) => (
                  <article
                    key={point.title.en}
                    className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 shadow-xs transition hover:border-amber-500"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xl"
                        aria-hidden="true"
                      >
                        {point.icon}
                      </span>
                      <h3 className="text-base font-extrabold text-temple-maroon">
                        {t(point.title)}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                      {t(point.desc)}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-temple-surface to-amber-100 p-5 sm:p-6 text-center sm:flex-row sm:text-left">
              <div>
                <h2 className="text-base sm:text-xl font-extrabold text-temple-maroon">
                  {t({
                    hi: "अपना अनुभव साझा करें या पूजा के लिए जुड़ें",
                    en: "Share Your Experience or Inquire for Puja",
                  })}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-temple-text/80">
                  {t({
                    hi: "पूजा, हवन या दर्शन से जुड़े किसी भी प्रश्न के लिए WhatsApp या कॉल करें।",
                    en: "Reach out on WhatsApp or call for puja, havan, or darshan details.",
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