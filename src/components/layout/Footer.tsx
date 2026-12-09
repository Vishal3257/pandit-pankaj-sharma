"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import {
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  OmSymbol,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/shared/SocialIcons";

const INSTAGRAM_URL = "https://instagram.com/vishal_thakur3232";

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="w-full border-t border-amber-200 bg-temple-surface text-temple-text">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Top CTA Banner Card (Solid Cream, No Gradient) */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-300 bg-temple-bg p-5 shadow-2xs lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-extrabold text-amber-700">
              {t({
                hi: "|| जय माँ बगलामुखी ||",
                en: "|| Jai Maa Baglamukhi ||",
              })}
            </p>
            <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-temple-maroon">
              {t({
                hi: "पूजा, हवन एवं शुभ मुहूर्त मार्गदर्शन के लिए संपर्क करें",
                en: "Connect for Puja, Havan & Muhurat Guidance",
              })}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2 text-xs sm:text-sm font-extrabold text-white shadow-sm transition hover:from-amber-600 hover:to-orange-600"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>
                {t({
                  hi: "WhatsApp पर जुड़ें",
                  en: "Connect on WhatsApp",
                })}
              </span>
            </a>

            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-amber-300 bg-white px-5 py-2 text-xs sm:text-sm font-extrabold text-temple-maroon shadow-2xs transition hover:bg-amber-50"
            >
              <PhoneIcon className="h-4 w-4 text-rose-500" />
              <span>{t(UI_LABELS.callNow)}</span>
            </a>
          </div>
        </div>

        {/* Main 3-Column Footer Content */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Column 1: Brand & Overview */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-300 bg-white shadow-2xs">
                <OmSymbol className="h-6 w-6 text-xl" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold text-temple-maroon">
                  {t(PANDIT_INFO.brandTitle)}
                </div>
                <div className="text-xs font-semibold text-amber-800">
                  {t(PANDIT_INFO.templeName)}
                </div>
              </div>
            </div>

            <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-temple-text/80">
              {t({
                hi: "नलखेड़ा (जिला आगर मालवा, म.प्र.) में माँ बगलामुखी की पारंपरिक वैदिक पूजा, हवन, विशेष अनुष्ठान एवं शुभ मुहूर्त मार्गदर्शन।",
                en: "Traditional Vedic Baglamukhi Puja, Havan, special rituals, and Muhurat guidance at Nalkheda (Dist. Agar Malwa, M.P.).",
              })}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-extrabold text-temple-maroon">
              {t(UI_LABELS.quickLinksTitle)}
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm font-medium text-temple-text/85">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:font-bold hover:text-amber-700"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details + Social Icons */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-extrabold text-temple-maroon">
              {t({ hi: "संपर्क विवरण", en: "Contact Details" })}
            </h3>

            <div className="mt-3 space-y-2.5 text-xs sm:text-sm text-temple-text/85">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{t(PANDIT_INFO.locationLine)}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-amber-700" />
                <a
                  href={`tel:${PANDIT_INFO.primaryPhone}`}
                  className="font-semibold hover:text-amber-700"
                >
                  {PANDIT_INFO.displayPrimaryPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-amber-700" />
                <a
                  href={`mailto:${PANDIT_INFO.email}`}
                  className="hover:text-amber-700"
                >
                  {PANDIT_INFO.email}
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 text-white shadow-sm transition hover:scale-105"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>

              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition hover:scale-105 hover:bg-[#1ebe5d]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-amber-200 pt-4 text-xs text-temple-text/75 sm:flex-row">
          <div className="font-semibold text-temple-maroon">
            {t({
              hi: "|| जय माँ बगलामुखी || • पंडित पंकज शर्मा",
              en: "|| Jai Maa Baglamukhi || • Pandit Pankaj Sharma",
            })}
          </div>

          <div className="text-center sm:text-right">
            <span>
              {t({
                hi: "© 2026 सर्वाधिकार सुरक्षित",
                en: "Copyright 2026 - All rights reserved",
              })}
            </span>
            <span className="mx-2">|</span>
            <span>
              {t({
                hi: "Designed by Prism Infotech Solution",
                en: "Designed by Prism Infotech Solution",
              })}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}