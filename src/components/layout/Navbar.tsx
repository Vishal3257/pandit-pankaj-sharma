"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { OmSymbol, PhoneIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Navbar() {
  const { locale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const mantraText = t(PANDIT_INFO.baglamukhiMantra);

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Moving Baglamukhi Mantra Bar */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-[11px] sm:px-6 sm:text-xs">
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="animate-mantra-marquee font-bold tracking-wide text-amber-50">
              <span className="mx-8">{mantraText}</span>
              <span className="mx-8">{mantraText}</span>
              <span className="mx-8">{mantraText}</span>
              <span className="mx-8">{mantraText}</span>
            </div>
          </div>

          <div className="shrink-0 pl-2">
            <LanguageSwitcher compact />
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <nav
        aria-label="Main navigation"
        className="border-b border-amber-200 bg-gradient-to-r from-temple-card via-amber-50/80 to-temple-card backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            {!logoError ? (
              <img
                src={PANDIT_INFO.logoImage}
                alt={t(PANDIT_INFO.brandTitle)}
                onError={() => setLogoError(true)}
                className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full border-2 border-amber-400 bg-white object-contain p-0.5 shadow-2xs"
              />
            ) : (
              <OmSymbol className="h-10 w-10 sm:h-11 sm:w-11 text-lg sm:text-xl" />
            )}
            <span className="truncate text-base sm:text-xl font-extrabold text-temple-maroon">
              {t(PANDIT_INFO.brandTitle)}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs xl:text-sm font-bold transition ${
                    active
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-2xs"
                      : "text-temple-text hover:bg-amber-100 hover:text-temple-maroon"
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-temple-whatsapp px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition hover:bg-green-700"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t(UI_LABELS.whatsappButton)}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-amber-300 bg-amber-50 text-temple-maroon lg:hidden"
            >
              <span className="text-base font-bold">{mobileMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-amber-200 bg-temple-card px-4 py-3 lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      active
                        ? "bg-amber-500 text-white"
                        : "text-temple-text hover:bg-amber-100"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={`tel:${PANDIT_INFO.primaryPhone}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs font-bold text-temple-maroon"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  <span>{t(UI_LABELS.callNow)}</span>
                </a>
                <a
                  href={getWhatsAppBookingUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-temple-whatsapp px-3 py-2.5 text-xs font-bold text-white"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>{t(UI_LABELS.whatsappConnect)}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}