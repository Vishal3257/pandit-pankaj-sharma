"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { EIGHT_SANKALP, PANDIT_INFO } from "@/data/templeData";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function AboutPreview() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="about-pandit-heading"
      className="border-b border-amber-200 bg-temple-bg py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          <div className="mx-auto w-full max-w-xs lg:col-span-3 lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card p-2 shadow-md">
              <img
                src={PANDIT_INFO.panditPhoto}
                alt="पंडित पंकज शर्मा जी माँ बगलामुखी मंदिर नलखेड़ा"
                className="h-64 sm:h-72 w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col items-center text-center lg:col-span-5">
            <div id="about-pandit-heading">
              <SectionHeading
                title={{
                  hi: "पंडित पंकज शर्मा जी के बारे में",
                  en: "About Pandit Pankaj Sharma",
                }}
              />
            </div>

            <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed text-temple-text/85">
              {t({
                hi: "आध्यात्मिक ज्ञान, वैदिक परंपरा और वर्षों के अनुभव के साथ, पंडित पंकज शर्मा जी माँ बगलामुखी की उपासना और वैदिक कर्मकांड के माध्यम से भक्तों के जीवन में सकारात्मक ऊर्जा का संचार करते हैं।",
                en: "Grounded in Vedic tradition, devotion, and years of ritual experience, Pandit Pankaj Sharma guides devotees through traditional Puja and Havan at Nalkheda.",
              })}
            </p>

            <div className="mt-5 sm:mt-6">
              <Link
                href="/about"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:from-amber-600 hover:to-orange-700"
              >
                <span>{t({ hi: "और पढ़ें →", en: "Read More →" })}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border-2 border-amber-300 bg-temple-card p-4 sm:p-5 shadow-md">
              <h3 className="border-b border-amber-200 pb-2 text-center text-base sm:text-lg font-extrabold text-temple-maroon">
                {t({ hi: "हमारे 8 संकल्प", en: "Our 8 Sankalps" })}
              </h3>

              <ul className="mt-3 space-y-2">
                {EIGHT_SANKALP.map((item) => (
                  <li
                    key={item.title.en}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-temple-text"
                  >
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span>{t(item.title)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}