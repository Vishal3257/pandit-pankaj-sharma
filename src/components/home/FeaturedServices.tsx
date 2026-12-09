"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PUJA_HAVAN_SERVICES } from "@/data/templeData";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface FeaturedServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function FeaturedServices({ onSelectService }: FeaturedServicesProps) {
  const { t } = useLanguage();
  const featured = PUJA_HAVAN_SERVICES.filter((item) => item.featuredHome);

  return (
    <section
      aria-labelledby="featured-services-heading"
      className="border-b border-amber-200 bg-temple-surface/70 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div id="featured-services-heading">
          <SectionHeading
            title={{
              hi: "हमारी प्रमुख पूजा सेवाएं",
              en: "Featured Puja & Havan Services",
            }}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {featured.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card shadow-sm transition hover:-translate-y-1 hover:border-amber-500"
            >
              <div>
                <div className="h-36 sm:h-32 w-full overflow-hidden bg-amber-100">
                  <img
                    src={service.image}
                    alt={`${t(service.title)} — माँ बगलामुखी मंदिर नलखेड़ा`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 text-center">
                  <h3 className="text-sm sm:text-base font-extrabold text-temple-maroon">
                    {t(service.title)}
                  </h3>
                  <div className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-temple-text/80">
                    <span>{t(service.subtitle)}</span>
                    {onSelectService ? (
                      <button
                        type="button"
                        onClick={() => onSelectService(t(service.title))}
                        aria-label={`${t(service.title)} परामर्श`}
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white transition hover:bg-amber-600"
                      >
                        →
                      </button>
                    ) : (
                      <Link
                        href="/puja-havan"
                        aria-label={`${t(service.title)} विवरण`}
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white transition hover:bg-amber-600"
                      >
                        →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}