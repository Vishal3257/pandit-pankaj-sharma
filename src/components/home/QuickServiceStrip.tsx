"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { QUICK_STRIP_ITEMS } from "@/data/templeData";

export function QuickServiceStrip() {
  const { t } = useLanguage();
  const icons = ["🪷", "🔥", "🔱", "📜", "🪔", "🙏"];

  return (
    <section
      aria-label="Quick ritual services"
      className="border-b border-amber-300 bg-gradient-to-r from-amber-50 via-temple-surface to-amber-50 py-3.5"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-6">
          {QUICK_STRIP_ITEMS.map((item, idx) => (
            <Link
              key={item.label.en}
              href={item.href}
              className="flex min-h-[42px] items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-amber-300 bg-temple-card px-2.5 sm:px-3 py-2 text-center text-xs sm:text-sm font-bold text-temple-maroon shadow-2xs transition hover:-translate-y-0.5 hover:border-amber-500 hover:bg-amber-50"
            >
              <span className="text-sm sm:text-base shrink-0" aria-hidden="true">
                {icons[idx % icons.length]}
              </span>
              <span className="leading-tight">{t(item.label)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}