"use client";
import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, PUJA_HAVAN_SERVICES } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "./SocialIcons";
interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}
export function BookingModal({
  isOpen,
  onClose,
  defaultService,
}: BookingModalProps) {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    defaultService || PUJA_HAVAN_SERVICES[0].title.hi
  );
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);
  if (!isOpen) return null;
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message =
      locale === "en"
        ? `Namaste Pandit Ji, I would like to inquire about:\n• Service: ${service}\n• Name: ${name || "Devotee"}\n• Phone: ${phone || "Not shared"}\n• Preferred Date: ${date || "Flexible"}\n• Notes: ${notes || "None"}`
        : `नमस्ते पंडित जी, पूजा/हवन परामर्श हेतु विवरण:\n• सेवा: ${service}\n• नाम: ${name || "भक्त"}\n• मोबाइल: ${phone || "उपलब्ध नहीं"}\n• प्रस्तावित तिथि: ${date || "सुविधानुसार"}\n• विशेष संकल्प/संदेश: ${notes || "नहीं"}`;
    window.open(getWhatsAppBookingUrl(locale, message), "_blank", "noopener,noreferrer");
    onClose();
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border-2 border-amber-300 bg-temple-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-amber-200 pb-3">
          <div>
            <p className="text-xs font-semibold text-amber-700">
              {t({ hi: "॥ जय माँ बगलामुखी ॥", en: "|| Jai Maa Baglamukhi ||" })}
            </p>
            <h3 className="text-xl font-bold text-temple-maroon">
              {t({
                hi: "पूजा एवं हवन परामर्श",
                en: "Puja & Havan Inquiry",
              })}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg px-2.5 py-1 text-lg font-bold text-temple-text/70 hover:bg-amber-100 hover:text-temple-maroon"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleWhatsAppSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-temple-text">
              {t({ hi: "आपका नाम *", en: "Your Name *" })}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t({ hi: "पूरा नाम लिखें", en: "Enter your full name" })}
              className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-amber-600"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-temple-text">
                {t({ hi: "मोबाइल नंबर *", en: "Mobile Number *" })}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9XXXX XXXXX"
                className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-temple-text">
                {t({ hi: "प्रस्तावित तिथि", en: "Preferred Date" })}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-amber-600"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-temple-text">
              {t({ hi: "पूजा / हवन सेवा चुनें", en: "Select Puja / Havan Service" })}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-amber-600"
            >
              {PUJA_HAVAN_SERVICES.map((item) => (
                <option key={item.id} value={t(item.title)}>
                  {t(item.title)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-temple-text">
              {t({
                hi: "संकल्प / अतिरिक्त संदेश",
                en: "Sankalp / Additional Message",
              })}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t({
                hi: "अपना संकल्प या कोई प्रश्न लिखें...",
                en: "Write your sankalp or question...",
              })}
              className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-amber-600"
            />
          </div>
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-temple-whatsapp px-4 py-2.5 text-sm font-bold text-white shadow transition hover:bg-green-700"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {t({
                hi: "WhatsApp पर विवरण भेजें",
                en: "Send Details on WhatsApp",
              })}
            </button>
            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400 bg-amber-50 px-4 py-2.5 text-sm font-bold text-temple-maroon transition hover:bg-amber-100"
            >
              <PhoneIcon className="h-4 w-4" />
              {t({ hi: "कॉल करें", en: "Call Now" })}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
