"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, PANDIT_INFO } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mantraText = t(PANDIT_INFO.baglamukhiMantra);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-200 bg-temple-bg/95 backdrop-blur">
      {/* Top Mantra Strip + Same-Line Hindi / English Pill */}
      <div
        aria-label="Baglamukhi Mantra and Language Switcher"
        className="flex h-9 w-full items-center justify-between gap-3 border-b border-amber-200/80 bg-temple-bg px-3 sm:px-6"
      >
        <div className="min-w-0 flex-1 overflow-hidden text-[#D97706]">
          <div className="animate-mantra-marquee text-[11px] sm:text-xs font-bold whitespace-nowrap">
            <div className="flex shrink-0 items-center gap-12 pr-12">
              <span>{mantraText}</span>
              <span>{mantraText}</span>
              <span>{mantraText}</span>
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-12 pr-12"
            >
              <span>{mantraText}</span>
              <span>{mantraText}</span>
              <span>{mantraText}</span>
            </div>
          </div>
        </div>

        {/* Hindi / English Pill on the same top line */}
        <div
          role="group"
          aria-label="Language Selector"
          className="inline-flex shrink-0 items-center rounded-full border border-amber-300 bg-[#FFF3D6] p-0.5 shadow-2xs"
        >
          <button
            type="button"
            onClick={() => setLocale("hi")}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
              locale === "hi"
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-2xs"
                : "text-temple-maroon hover:bg-amber-100/80"
            }`}
          >
            हिन्दी
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
              locale === "en"
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-2xs"
                : "text-temple-maroon hover:bg-amber-100/80"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={PANDIT_INFO.logoImage}
            alt={t(PANDIT_INFO.brandTitle)}
            className="h-10 w-10 rounded-full border border-amber-300 object-cover object-top"
          />
          <span className="text-sm sm:text-base font-extrabold text-temple-maroon">
            {t(PANDIT_INFO.brandTitle)}
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-xs xl:text-sm font-bold transition ${
                  isActive
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-2xs"
                    : "text-temple-maroon hover:bg-amber-100/70"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        {/* Right Side: Instagram & WhatsApp Circle Icons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://instagram.com/vishal_thakur3232"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 text-white shadow-sm transition hover:scale-105"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>

          <a
            href={getWhatsAppBookingUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition hover:scale-105 hover:bg-[#1ebe5d]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300 bg-white text-temple-maroon lg:hidden"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-amber-200 bg-temple-bg px-4 py-3 lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2 text-sm font-bold ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white"
                      : "text-temple-maroon hover:bg-amber-100/70"
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}