"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { HAVAN_PACKAGES } from "@/data/templeData";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface HomeHavanSectionProps {
  onSelectHavan?: (havanTitle: string) => void;
}

export function HomeHavanSection({ onSelectHavan }: HomeHavanSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="home-havan"
      aria-labelledby="home-havan-heading"
      className="border-b border-amber-200 bg-gradient-to-b from-amber-50/70 via-temple-surface/70 to-temple-bg py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div id="home-havan-heading">
          <SectionHeading
            title={{
              hi: "वैदिक हवन अनुष्ठान एवं विशेष यज्ञ",
              en: "Vedic Havan & Sacred Yagya",
            }}
            subtitle={{
              hi: "संकल्प एवं शास्त्रोक्त विधि से संपन्न होने वाले प्रमुख हवन अनुष्ठान",
              en: "Traditional Havan rituals performed with sankalp and Vedic guidance",
            }}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HAVAN_PACKAGES.map((pkg) => {
            const havanTitle = t(pkg.title);

            return (
              <article
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-temple-card p-4 sm:p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-500"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                      {t(pkg.topTag)}
                    </span>
                    {pkg.badge && (
                      <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {t(pkg.badge)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-base sm:text-lg font-extrabold text-temple-maroon">
                    {havanTitle}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-temple-text/80">
                    {t(pkg.subtitle)}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-amber-800">
                        {t(pkg.dakshinaLabel)}
                      </div>
                      <div className="text-sm sm:text-base font-extrabold text-temple-maroon">
                        {t(pkg.dakshinaValue)}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[11px] font-semibold text-amber-800">
                        {t(pkg.durationLabel)}
                      </div>
                      <div className="text-xs font-bold text-temple-text">
                        {t(pkg.durationValue)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-1">
                  {onSelectHavan ? (
                    <button
                      type="button"
                      onClick={() => onSelectHavan(havanTitle)}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-2xs transition hover:from-amber-600 hover:to-orange-700"
                    >
                      <span aria-hidden="true">🔥</span>
                      <span>{t({ hi: "परामर्श / बुक करें →", en: "Inquire / Book →" })}</span>
                    </button>
                  ) : (
                    <Link
                      href="/puja-havan#havan-packages"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-2xs transition hover:from-amber-600 hover:to-orange-700"
                    >
                      <span aria-hidden="true">🔥</span>
                      <span>{t({ hi: "विवरण देखें →", en: "View Details →" })}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <Link
            href="/puja-havan#havan-packages"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-amber-400 bg-white px-6 py-2.5 text-sm font-bold text-temple-maroon shadow-2xs transition hover:bg-amber-50"
          >
            <span>
              {t({
                hi: "सभी हवन विधि व पूर्ण विवरण देखें →",
                en: "See Full Havan Details & Process →",
              })}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}