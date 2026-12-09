"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { HAVAN_PACKAGES, PANDIT_INFO, PUJA_HAVAN_SERVICES } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

export default function ContactPage() {
  const { locale, t } = useLanguage();

  const [yajmanName, setYajmanName] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [topic, setTopic] = useState("");
  const [problemNote, setProblemNote] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const serviceOptions = [
    ...PUJA_HAVAN_SERVICES.map((item) => t(item.title)),
    ...HAVAN_PACKAGES.map((pkg) => t(pkg.title)),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!yajmanName.trim() || !phone.trim() || !topic.trim()) {
      setErrorMsg("कृपया यजमान का पूरा नाम, व्हाट्सएप / मोबाइल नंबर और विषय चुनें।");
      return;
    }

    setErrorMsg("");

    const lines = [
      "नमस्ते पंडित जी,",
      `यजमान का पूरा नाम: ${yajmanName.trim()}`,
      `व्हाट्सएप / मोबाइल नंबर: +91 ${phone.trim()}`,
    ];

    if (cityState.trim()) {
      lines.push(`शहर व राज्य: ${cityState.trim()}`);
    }
    if (preferredDate) {
      lines.push(`अपेक्षित तिथि: ${preferredDate}`);
    }
    lines.push(`हवन / अनुष्ठान / पूछताछ का विषय: ${topic.trim()}`);
    if (problemNote.trim()) {
      lines.push(`समस्या / प्रश्न: ${problemNote.trim()}`);
    }

    const url = getWhatsAppBookingUrl(locale, lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-labelledby="contact-hero-heading"
          className="border-b border-amber-200 bg-gradient-to-b from-amber-50 via-temple-bg to-temple-surface py-10 sm:py-12"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="text-xs sm:text-sm font-bold text-amber-700">
                ॥ हमसे संपर्क करें • माँ बगलामुखी मंदिर, नलखेड़ा ॥
              </p>
              <h1
                id="contact-hero-heading"
                className="mt-2 text-2xl sm:text-4xl font-extrabold text-temple-maroon"
              >
                संपर्क करें
              </h1>
              <p className="mt-2.5 text-xs sm:text-sm md:text-base leading-relaxed text-temple-text/80">
                पूजा, हवन, विशेष अनुष्ठान एवं मंदिर मार्गदर्शन के लिए कॉल या WhatsApp के माध्यम से संपर्क करें।
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border-4 border-amber-300 bg-white shadow-md">
                <img
                  src={PANDIT_INFO.heroBannerImage}
                  alt="माँ बगलामुखी मंदिर नलखेड़ा"
                  className="h-48 sm:h-56 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Cards + Form */}
        <section className="bg-temple-bg py-10 sm:py-12">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={`tel:${PANDIT_INFO.primaryPhone}`}
                className="flex flex-col items-center rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="mt-2.5 text-sm font-extrabold text-temple-maroon">
                  अभी कॉल करें
                </div>
                <div className="mt-1 text-xs font-semibold text-temple-text/80">
                  {PANDIT_INFO.displayPrimaryPhone}
                </div>
              </a>

              <a
                href={getWhatsAppBookingUrl("hi")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-temple-whatsapp">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div className="mt-2.5 text-sm font-extrabold text-temple-maroon">
                  WhatsApp पर जुड़ें
                </div>
                <div className="mt-1 text-xs font-semibold text-temple-text/80">
                  तुरंत परामर्श व बुकिंग
                </div>
              </a>

              <div className="flex flex-col items-center rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div className="mt-2.5 text-sm font-extrabold text-temple-maroon">
                  मंदिर का पता
                </div>
                <div className="mt-1 text-xs font-semibold text-temple-text/80">
                  {PANDIT_INFO.fullAddress.hi}
                </div>
              </div>

              <a
                href={`mailto:${PANDIT_INFO.email}`}
                className="flex flex-col items-center rounded-2xl border-2 border-amber-300 bg-temple-card p-5 text-center shadow-xs transition hover:-translate-y-1 hover:border-amber-500"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div className="mt-2.5 text-sm font-extrabold text-temple-maroon">
                  ईमेल संपर्क
                </div>
                <div className="mt-1 text-xs font-semibold text-temple-text/80">
                  {PANDIT_INFO.email}
                </div>
              </a>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Updated Hindi Form */}
              <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-5 sm:p-8 shadow-md lg:col-span-7">
                <SectionHeading
                  title={{
                    hi: "पूजा एवं हवन पूछताछ / बुकिंग फॉर्म",
                    en: "पूजा एवं हवन पूछताछ / बुकिंग फॉर्म",
                  }}
                  subtitle={{
                    hi: "अपना विवरण भरें और सीधे WhatsApp पर परामर्श / बुकिंग भेजें।",
                    en: "अपना विवरण भरें और सीधे WhatsApp पर परामर्श / बुकिंग भेजें।",
                  }}
                />

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-bold text-temple-maroon">
                      यजमान का पूरा नाम *
                    </label>
                    <input
                      type="text"
                      required
                      value={yajmanName}
                      onChange={(e) => setYajmanName(e.target.value)}
                      placeholder="उदा: रमेश चंद्र शर्मा"
                      className="w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-bold text-temple-maroon">
                      व्हाट्सएप / मोबाइल नंबर *
                    </label>
                    <div className="flex items-center overflow-hidden rounded-xl border border-amber-300 bg-white focus-within:border-amber-500">
                      <span className="border-r border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm font-bold text-temple-maroon">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        className="w-full bg-white px-3.5 py-2.5 text-sm text-temple-text outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs sm:text-sm font-bold text-temple-maroon">
                        आपका शहर व राज्य
                      </label>
                      <input
                        type="text"
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="उदा: इंदौर / जयपुर / दिल्ली"
                        className="w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs sm:text-sm font-bold text-temple-maroon">
                        अपेक्षित तिथि (वैकल्पिक)
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-bold text-temple-maroon">
                      हवन / अनुष्ठान / पूछताछ का विषय *
                    </label>
                    <select
                      required
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-amber-500"
                    >
                      <option value="">
                        -- कृपया हवन / अनुष्ठान / पूछताछ का विषय चुनें --
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value="सामान्य दर्शन एवं मार्गदर्शन">
                        सामान्य दर्शन एवं मार्गदर्शन
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-bold text-temple-maroon">
                      अपनी समस्या अथवा प्रश्न लिखें (वैकल्पिक)
                    </label>
                    <textarea
                      rows={4}
                      value={problemNote}
                      onChange={(e) => setProblemNote(e.target.value)}
                      placeholder="कृपया अपनी समस्या अथवा पूजा/हवन संबंधी कोई विशेष प्रश्न यहाँ लिखें..."
                      className="w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-amber-500"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-bold text-rose-600">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-extrabold text-white shadow transition hover:from-amber-600 hover:to-orange-700"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp पर विवरण भेजें →</span>
                  </button>
                </form>
              </div>

              {/* Right Column Guidance */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={PANDIT_INFO.panditPhoto}
                      alt="पंडित पंकज शर्मा जी"
                      className="h-16 w-16 shrink-0 rounded-full border-2 border-amber-400 object-cover object-top"
                    />
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-temple-maroon">
                        {PANDIT_INFO.brandTitle.hi} का संदेश
                      </h2>
                      <p className="text-xs font-semibold text-amber-800">
                        {PANDIT_INFO.templeName.hi}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                    माँ बगलामुखी मंदिर, नलखेड़ा में श्रद्धा और वैदिक परंपरा के साथ पूजा एवं हवन से जुड़ी किसी भी जानकारी या संकल्प के लिए आप सीधे कॉल या WhatsApp के माध्यम से संपर्क कर सकते हैं।
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/70 p-6 shadow-xs">
                  <h2 className="text-base sm:text-lg font-extrabold text-temple-maroon">
                    सीधी सहायता एवं संपर्क नंबर
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-temple-text/80">
                    अधिक जानकारी एवं तिथि निर्धारण के लिए नीचे दिए गए नंबरों पर बात करें:
                  </p>
                  <div className="mt-4 space-y-2.5 text-sm font-bold text-temple-maroon">
                    <div>
                      मुख्य संपर्क:{" "}
                      <a
                        href={`tel:${PANDIT_INFO.primaryPhone}`}
                        className="underline decoration-amber-400"
                      >
                        {PANDIT_INFO.displayPrimaryPhone}
                      </a>
                    </div>
                    <div>
                      वैकल्पिक संपर्क:{" "}
                      <a
                        href={`tel:${PANDIT_INFO.secondaryPhone}`}
                        className="underline decoration-amber-400"
                      >
                        {PANDIT_INFO.displaySecondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>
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