"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";

interface HeroSectionProps {
  onOpenBooking?: (serviceName?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="hero-temple-heading"
      className="relative overflow-hidden border-b-2 border-amber-300 bg-gradient-to-b from-amber-100/80 via-temple-bg to-temple-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 py-7 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-12">
        <div className="text-center lg:col-span-6 lg:text-left">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-800">
            <span className="h-[1px] w-5 sm:w-7 bg-amber-400" />
            <span aria-hidden="true">🪷</span>
            <span>{t(UI_LABELS.jaiMataDi)}</span>
            <span aria-hidden="true">🪷</span>
            <span className="h-[1px] w-5 sm:w-7 bg-amber-400" />
          </div>

          <h1
            id="hero-temple-heading"
            className="mt-2 text-2xl sm:text-4xl xl:text-5xl font-extrabold leading-tight text-temple-maroon"
          >
            {t({ hi: "माँ बगलामुखी मंदिर", en: "Maa Baglamukhi Temple" })}
          </h1>

          <p className="mt-0.5 text-xl sm:text-2xl xl:text-3xl font-extrabold text-amber-700">
            {t({ hi: "नलखेड़ा", en: "Nalkheda" })}
          </p>

          <p className="mt-3 text-sm sm:text-base xl:text-lg font-bold text-temple-maroon/90">
            {t({
              hi: "“आस्था, भक्ति और दिव्य शक्तियों का संगम”",
              en: "“A Sacred Confluence of Faith, Devotion & Vedic Tradition”",
            })}
          </p>

          <p className="mt-2 text-xs sm:text-sm xl:text-base leading-relaxed text-temple-text/85">
            {t({
              hi: "माँ बगलामुखी की कृपा से जीवन में सुख, शांति और सफलता प्राप्त करें।",
              en: "Seek peace, harmony, and divine blessings with traditional Vedic puja & havan.",
            })}
          </p>

          <div className="mt-5 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center lg:justify-start">
            {onOpenBooking ? (
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:from-amber-600 hover:to-orange-700"
              >
                <span aria-hidden="true">🪷</span>
                <span>{t({ hi: "पूजा बुक करें →", en: "Book Puja →" })}</span>
              </button>
            ) : (
              <Link
                href="/puja-havan"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:from-amber-600 hover:to-orange-700"
              >
                <span aria-hidden="true">🪷</span>
                <span>{t({ hi: "पूजा बुक करें →", en: "Book Puja →" })}</span>
              </Link>
            )}

            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-amber-400 bg-white px-5 py-2.5 text-sm font-bold text-temple-maroon shadow-2xs transition hover:bg-amber-50"
            >
              <span>{t({ hi: "हमारे बारे में जानें →", en: "About Pandit Ji →" })}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-4 border-amber-300 bg-white shadow-xl">
              <img
                src={PANDIT_INFO.heroBannerImage}
                alt="माँ बगलामुखी मंदिर नलखेड़ा परिसर दृश्य"
                className="h-56 sm:h-72 lg:h-80 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}