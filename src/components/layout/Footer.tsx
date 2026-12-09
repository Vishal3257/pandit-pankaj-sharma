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

const INSTAGRAM_URL =
  "https://www.instagram.com/pt.pankajsharma_?utm_source=qr&bqrl=MXY2NHVidmhyZzNpNQ==";
const PRISM_URL = "https://prisminfotechsolution.com/";

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-amber-300 bg-gradient-to-b from-temple-surface to-amber-100/90 text-temple-text">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-amber-300 bg-temple-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${PANDIT_INFO.primaryPhone}`}
            className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-amber-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <PhoneIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-semibold text-temple-text/70">
                {t(UI_LABELS.callNow)}
              </div>
              <div className="text-sm font-bold text-temple-maroon">
                {PANDIT_INFO.displayPrimaryPhone}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3 rounded-xl p-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-semibold text-temple-text/70">
                {t({ hi: "मंदिर का पता", en: "Temple Address" })}
              </div>
              <div className="text-sm font-bold text-temple-maroon">
                {t(PANDIT_INFO.address)}
              </div>
            </div>
          </div>

          <a
            href={`mailto:${PANDIT_INFO.email}`}
            className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-amber-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <MailIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-semibold text-temple-text/70">
                {t({ hi: "Email Us", en: "Email Us" })}
              </div>
              <div className="text-sm font-bold text-temple-maroon">
                {PANDIT_INFO.email}
              </div>
            </div>
          </a>

          <div className="flex flex-col items-start justify-center border-t border-amber-200 pt-3 sm:border-t-0 sm:pt-0 lg:items-end lg:text-right">
            <div className="text-sm font-bold text-temple-maroon">
              {t(UI_LABELS.jaiMataDi)}
            </div>
            <div className="text-xs text-temple-text/75">
              {t(UI_LABELS.footerTagline)}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-amber-200 pt-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <OmSymbol className="h-9 w-9 text-lg" />
              <div>
                <div className="font-bold text-temple-maroon">
                  {t(PANDIT_INFO.brandTitle)}
                </div>
                <div className="text-xs text-temple-text/75">
                  {t(PANDIT_INFO.templeName)}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-temple-text/80">
              {t({
                hi: "वैदिक परंपरा, श्रद्धा और भक्ति के साथ माँ बगलामुखी मंदिर, नलखेड़ा में पूजा एवं हवन अनुष्ठान।",
                en: "Vedic rituals, puja, and havan guidance at Maa Baglamukhi Temple, Nalkheda with devotion and tradition.",
              })}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-temple-maroon shadow-2xs transition hover:scale-105 hover:bg-amber-50"
              >
                <InstagramIcon className="h-5 w-5 shrink-0" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div>
            <div className="text-sm font-bold text-temple-maroon">
              {t({ hi: "त्वरित लिंक", en: "Quick Links" })}
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-temple-text/85 hover:text-amber-700 hover:underline"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-bold text-temple-maroon">
              {t({ hi: "तुरंत संपर्क एवं परामर्श", en: "Direct Contact" })}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-temple-text/80">
              {t(PANDIT_INFO.fullAddress)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-temple-whatsapp px-3.5 py-2 text-xs font-bold text-white transition hover:bg-green-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t(UI_LABELS.whatsappConnect)}</span>
              </a>
              <a
                href={`tel:${PANDIT_INFO.secondaryPhone}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-bold text-temple-maroon transition hover:bg-amber-50"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>{PANDIT_INFO.displaySecondaryPhone}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-amber-200 pt-4 text-center text-xs text-temple-text/75 sm:flex-row">
          <div>
            © 2026 {t(PANDIT_INFO.brandTitle)} • {t(PANDIT_INFO.templeName)}
          </div>
          <div>
            Developed by{" "}
            <a
              href={PRISM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-temple-maroon underline decoration-amber-400 underline-offset-2 hover:text-amber-700"
            >
              Prism Infotech Solution
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}