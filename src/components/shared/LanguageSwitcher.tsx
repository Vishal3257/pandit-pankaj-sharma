"use client";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();
  return (
    <div
      className="inline-flex items-center rounded-full border border-amber-300 bg-temple-card p-0.5 text-xs font-semibold shadow-2xs"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLocale("hi")}
        className={`rounded-full transition ${
          compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1"
        } ${
          locale === "hi"
            ? "bg-amber-600 text-white"
            : "text-temple-text/80 hover:text-temple-maroon"
        }`}
      >
        हिं
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-full transition ${
          compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1"
        } ${
          locale === "en"
            ? "bg-amber-600 text-white"
            : "text-temple-text/80 hover:text-temple-maroon"
        }`}
      >
        EN
      </button>
    </div>
  );
}
