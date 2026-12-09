"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language Selector"
      className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50/90 p-0.5 shadow-2xs"
    >
      <button
        type="button"
        onClick={() => setLocale("hi")}
        className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition ${
          locale === "hi"
            ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-2xs"
            : "text-temple-maroon hover:bg-amber-100"
        }`}
      >
        हिन्दी
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition ${
          locale === "en"
            ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-2xs"
            : "text-temple-maroon hover:bg-amber-100"
        }`}
      >
        EN
      </button>
    </div>
  );
}