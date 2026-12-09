"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  BOOKING_STEPS,
  HAVAN_BENEFITS,
  HAVAN_PACKAGES,
  HAVAN_PROCESS_STEPS,
  HAVAN_TYPES,
  PANDIT_INFO,
  PUJA_HAVAN_SERVICES,
  WHY_CHOOSE_ITEMS,
} from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BookingModal } from "@/components/shared/BookingModal";
import { PhoneIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

const HAVAN_STEP_ICONS = ["🪷", "🔥", "🪔", "🙏"];
const BOOKING_STEP_ICONS = ["📋", "📞", "✅"];
const WHY_CHOOSE_ICONS = ["🕉️", "🏛️", "💛", "⚡", "🤝"];

export default function PujaHavanPage() {
  const { locale, t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  const openWithService = (serviceName: string) => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-labelledby="puja-havan-hero-heading"
          className="border-b border-amber-200 bg-gradient-to-b from-amber-50 via-temple-bg to-temple-surface py-10 sm:py-14"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="text-xs sm:text-sm font-bold text-amber-700">
                {t({
                  hi: "॥ पूजा एवं हवन सेवाएं • वैदिक अनुष्ठान ॥",
                  en: "|| Puja & Havan Services • Vedic Rituals ||",
                })}
              </p>

              <h1
                id="puja-havan-hero-heading"
                className="mt-2 text-2xl sm:text-4xl xl:text-5xl font-extrabold text-temple-maroon"
              >
                {t({ hi: "पूजा एवं हवन सेवाएं", en: "Puja & Havan Services" })}
              </h1>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-temple-text/85">
                {t({
                  hi: "माँ बगलामुखी मंदिर, नलखेड़ा में पूजा, विशेष अनुष्ठान एवं हवन यज्ञ शास्त्रोक्त विधि-विधान और शुद्ध सामग्री के साथ संपन्न कराए जाते हैं।",
                  en: "Traditional Puja, special rituals, and sacred Havan ceremonies performed at Maa Baglamukhi Temple, Nalkheda following Vedic customs.",
                })}
              </p>

              <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                <a
                  href="#puja"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow transition hover:from-amber-600 hover:to-orange-700"
                >
                  {t({ hi: "पूजा सेवाएं देखें", en: "Explore Puja" })}
                </a>
                <a
                  href="#havan-packages"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-amber-400 bg-white px-5 py-2.5 text-sm font-bold text-temple-maroon transition hover:bg-amber-50"
                >
                  {t({ hi: "हवन पैकेज व विधि", en: "Havan Packages" })}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-4 border-amber-300 bg-white shadow-lg">
                <img
                  src="/media/mandir/mandir-banner.jpg"
                  alt="माँ बगलामुखी मंदिर नलखेड़ा — पूजा एवं हवन अनुष्ठान"
                  className="h-56 sm:h-68 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Part 1: Puja & Havan Services Grid */}
        <section
          id="puja"
          className="border-b border-amber-200 bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              title={{
                hi: "हमारी प्रमुख पूजा एवं हवन सेवाएं",
                en: "Puja, Havan & Ritual Offerings",
              }}
              subtitle={{
                hi: "अपने संकल्प के अनुसार पूजा या हवन सेवा चुनें और तुरंत परामर्श लें।",
                en: "Select a Puja or Havan offering to inquire or schedule.",
              }}
            />

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PUJA_HAVAN_SERVICES.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card shadow-sm transition hover:-translate-y-1 hover:border-amber-500"
                >
                  <div>
                    <div className="h-48 sm:h-44 w-full overflow-hidden bg-amber-100">
                      <img
                        src={item.image}
                        alt={`${t(item.title)} — नलखेड़ा`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="p-4">
                      <h2 className="text-base font-extrabold text-temple-maroon">
                        {t(item.title)}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-amber-800">
                        {t(item.subtitle)}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-temple-text/80">
                        {t(item.description)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-amber-100 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => openWithService(t(item.title))}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-bold text-white transition hover:from-amber-600 hover:to-orange-700"
                    >
                      <span>
                        {t({ hi: "परामर्श / बुक करें →", en: "Consult / Book →" })}
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Part 2: Detailed Havan Packages Section */}
        <section
          id="havan-packages"
          aria-labelledby="havan-packages-heading"
          className="border-b border-amber-200 bg-temple-surface/80 py-10 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div id="havan-packages-heading">
              <SectionHeading
                title={{
                  hi: "हवन अनुष्ठान एवं दक्षिणा विवरण",
                  en: "Havan Packages & Ritual Details",
                }}
                subtitle={{
                  hi: "शास्त्रीय विधि एवं संकल्प के अनुसार हवन चयन करें — कॉल या WhatsApp से तुरंत परामर्श लें।",
                  en: "Choose a Havan ritual by sankalp and connect via Call or WhatsApp.",
                }}
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {HAVAN_PACKAGES.map((pkg) => {
                const serviceLabel = t(pkg.title);
                const whatsappMsg =
                  locale === "en"
                    ? `Namaste Pandit Ji, I would like to inquire / book: ${serviceLabel}.`
                    : `नमस्ते पंडित जी, मुझे "${serviceLabel}" के संबंध में जानकारी / बुकिंग करनी है।`;

                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-temple-card p-5 sm:p-6 shadow-md transition hover:border-amber-500 ${
                      pkg.wide ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                          {t(pkg.topTag)}
                        </span>

                        {pkg.badge && (
                          <span className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-1 text-xs font-bold text-white shadow-2xs">
                            {t(pkg.badge)}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-temple-maroon">
                        {serviceLabel}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-temple-text/80">
                        {t(pkg.subtitle)}
                      </p>

                      <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/90 p-3.5 sm:flex-row sm:items-center">
                        <div>
                          <div className="text-xs font-semibold text-amber-800">
                            {t(pkg.dakshinaLabel)}
                          </div>
                          <div className="mt-0.5 text-lg sm:text-xl font-extrabold text-temple-maroon">
                            {t(pkg.dakshinaValue)}
                          </div>
                        </div>

                        <div className="sm:text-right">
                          <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                            <span aria-hidden="true">🕒</span>
                            <span>{t(pkg.durationLabel)}</span>
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-amber-900">
                            {t(pkg.durationValue)}
                          </div>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {pkg.points.map((pt) => (
                          <li
                            key={pt.en}
                            className="flex items-start gap-2 text-xs sm:text-sm font-medium text-temple-text/90"
                          >
                            <span
                              className="mt-0.5 font-bold text-orange-600 shrink-0"
                              aria-hidden="true"
                            >
                              ✓
                            </span>
                            <span>{t(pt)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 space-y-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => openWithService(serviceLabel)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition hover:from-amber-600 hover:to-orange-600"
                      >
                        <span aria-hidden="true">🪷</span>
                        <span>
                          {pkg.id === "lalita-mahavishesh"
                            ? t({
                                hi: `${serviceLabel} — अभी पूछताछ करें`,
                                en: `${serviceLabel} — Enquire Now`,
                              })
                            : t({
                                hi: `${serviceLabel} — अभी बुक करें`,
                                en: `${serviceLabel} — Book Now`,
                              })}
                        </span>
                      </button>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <a
                          href={`tel:${PANDIT_INFO.primaryPhone}`}
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-temple-maroon shadow-2xs transition hover:border-amber-400 hover:bg-amber-50/70"
                        >
                          <PhoneIcon className="h-4 w-4 text-rose-500 shrink-0" />
                          <span>
                            {t({
                              hi: "मार्गदर्शन के लिए कॉल करें",
                              en: "Call for Guidance",
                            })}
                          </span>
                        </a>

                        <a
                          href={getWhatsAppBookingUrl(locale, whatsappMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-temple-maroon shadow-2xs transition hover:border-amber-400 hover:bg-amber-50/70"
                        >
                          <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
                          <span>
                            {t({
                              hi: "WhatsApp चैट",
                              en: "WhatsApp Chat",
                            })}
                          </span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Part 3: Havan Significance, Types & Process */}
        <section
          id="havan"
          className="border-b border-amber-200 bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <SectionHeading
              title={{
                hi: "हवन: महत्व, प्रकार एवं प्रक्रिया",
                en: "Havan: Purpose, Types & Process",
              }}
              subtitle={{
                hi: "वैदिक मंत्रोच्चार एवं शुद्ध आहुतियों के साथ संपन्न होने वाला पवित्र हवन विधान।",
                en: "Sacred fire rituals performed with Vedic mantras, sankalp, and offerings.",
              }}
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-6 shadow-xs lg:col-span-5">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    🔥
                  </span>
                  <h3 className="text-lg font-extrabold text-temple-maroon">
                    {t({ hi: "हवन क्या है?", en: "What is Havan?" })}
                  </h3>
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                  {t({
                    hi: "हवन वैदिक यज्ञ की एक पवित्र परंपरा है, जिसमें संकल्प व मंत्रोच्चार के साथ अग्नि में शुद्ध आहुतियां दी जाती हैं। यह वातावरण की शुद्धि, सकारात्मक ऊर्जा एवं मानसिक शांति का माध्यम माना जाता है।",
                    en: "Havan is a traditional Vedic fire ritual in which offerings are made with mantras and sankalp for peace, clarity, and a harmonious atmosphere.",
                  })}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 sm:p-6 shadow-xs lg:col-span-7">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    🪔
                  </span>
                  <h3 className="text-lg font-extrabold text-temple-maroon">
                    {t({ hi: "हवन के प्रकार", en: "Types of Havan" })}
                  </h3>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {HAVAN_TYPES.map((typeItem) => (
                    <div
                      key={typeItem.title.en}
                      className="overflow-hidden rounded-xl border border-amber-200 bg-amber-50/60 text-center transition hover:border-amber-400"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-amber-100">
                        <img
                          src={typeItem.image}
                          alt={`${t(typeItem.title)} — नलखेड़ा`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="p-2.5">
                        <div className="text-xs sm:text-sm font-bold text-temple-maroon">
                          {t(typeItem.title)}
                        </div>
                        <div className="mt-0.5 text-[11px] text-temple-text/75">
                          {t(typeItem.subtitle)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-center text-xl font-extrabold text-temple-maroon">
                {t({ hi: "हवन की प्रक्रिया", en: "Havan Process Steps" })}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HAVAN_PROCESS_STEPS.map((step, idx) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500"
                  >
                    <div className="flex items-center justify-center">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-2xl shadow-2xs"
                        aria-hidden="true"
                      >
                        {HAVAN_STEP_ICONS[idx % HAVAN_STEP_ICONS.length]}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-extrabold text-temple-maroon">
                      {t(step.title)}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-temple-text/80">
                      {t(step.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-6 shadow-xs lg:col-span-7">
                <h3 className="text-lg font-extrabold text-temple-maroon">
                  {t({ hi: "हवन के लाभ", en: "Significance & Benefits" })}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {HAVAN_BENEFITS.map((benefit) => (
                    <li
                      key={benefit.title.en}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-temple-text"
                    >
                      <span
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-bold text-white"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{t(benefit.title)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/70 p-6 text-center shadow-xs lg:col-span-5">
                <span className="text-2xl" aria-hidden="true">
                  🪷
                </span>
                <p className="mt-2.5 text-base sm:text-xl font-extrabold leading-snug text-temple-maroon">
                  {t({
                    hi: "“श्रद्धा और विधिवत संकल्प के साथ किया गया हवन मन व वातावरण में सकारात्मक ऊर्जा का संचार करता है।”",
                    en: "“A ritual performed with sincere sankalp and devotion brings peace and clarity.”",
                  })}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Part 4: Booking Process & Why Choose Us */}
        <section className="bg-temple-surface/60 py-10 sm:py-12">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
            <div>
              <SectionHeading
                title={{
                  hi: "पूजा एवं हवन बुकिंग की आसान प्रक्रिया",
                  en: "Simple Booking Steps",
                }}
              />
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {BOOKING_STEPS.map((b, idx) => (
                  <div
                    key={b.step}
                    className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500"
                  >
                    <div className="flex items-center justify-center">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-2xl shadow-2xs"
                        aria-hidden="true"
                      >
                        {BOOKING_STEP_ICONS[idx % BOOKING_STEP_ICONS.length]}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-extrabold text-temple-maroon">
                      {t(b.title)}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-temple-text/80">
                      {t(b.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                title={{
                  hi: "हमारी सेवाएं क्यों चुनें?",
                  en: "Why Choose Our Guidance",
                }}
              />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {WHY_CHOOSE_ITEMS.map((item, idx) => (
                  <div
                    key={item.title.en}
                    className="flex flex-col items-center justify-center rounded-2xl border-2 border-amber-300 bg-temple-card p-4 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500 hover:shadow-md"
                  >
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-xl"
                      aria-hidden="true"
                    >
                      {WHY_CHOOSE_ICONS[idx % WHY_CHOOSE_ICONS.length]}
                    </div>
                    <h3 className="mt-2.5 text-xs sm:text-sm font-extrabold text-temple-maroon">
                      {t(item.title)}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-temple-surface to-amber-100 p-6 text-center">
              <p className="text-base sm:text-lg font-extrabold text-temple-maroon">
                {t({
                  hi: "“धर्म की राह पर, हमेशा आपके साथ...”",
                  en: "“Guiding You on the Path of Faith & Tradition...”",
                })}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={getWhatsAppBookingUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-[#1ebe5d]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>
                    {t({
                      hi: "WhatsApp से अभी संपर्क करें →",
                      en: "Connect via WhatsApp →",
                    })}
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

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={selectedService}
      />
    </div>
  );
}