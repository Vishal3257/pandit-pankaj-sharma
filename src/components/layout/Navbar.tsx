"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, PANDIT_INFO } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Navbar() {
  const { locale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mantraText = t(PANDIT_INFO.baglamukhiMantra);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-200 bg-temple-bg/95 backdrop-blur">
      {/* Top Mantra Strip (Clean cream background, no orange bg) */}
      <div
        aria-label="Baglamukhi Mantra"
        className="w-full overflow-hidden border-b border-amber-200 bg-temple-bg py-1.5 text-temple-maroon"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 overflow-x-auto px-4 sm:px-6 text-[11px] sm:text-xs font-bold whitespace-nowrap">
          <span>{mantraText}</span>
          <span className="hidden md:inline">{mantraText}</span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo + Title */}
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

        {/* Desktop Nav Links */}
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

        {/* Right Side: Instagram & WhatsApp Icon-Only Circle Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://instagram.com/vishal_thakur3232"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-fuchsia-600 text-white shadow-sm transition hover:scale-105"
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

          {/* Mobile Menu Button */}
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

      {/* Mobile Dropdown */}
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