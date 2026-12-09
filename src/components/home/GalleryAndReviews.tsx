"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { GALLERY_PHOTOS, TESTIMONIALS_DATA } from "@/data/templeData";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function GalleryAndReviews() {
  const { t } = useLanguage();
  const [reviewIndex, setReviewIndex] = useState(0);

  const previewPhotos = GALLERY_PHOTOS.slice(0, 4);
  const currentReview = TESTIMONIALS_DATA[reviewIndex];

  const prevReview = () => {
    setReviewIndex((prev) =>
      prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1
    );
  };

  const nextReview = () => {
    setReviewIndex((prev) =>
      prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      aria-label="Gallery and Devotee Testimonials"
      className="border-b border-amber-200 bg-temple-bg py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-center lg:col-span-6">
            <SectionHeading title={{ hi: "हमारी Gallery", en: "Our Gallery" }} />

            <div className="mt-3 grid w-full grid-cols-2 gap-2.5 sm:gap-3">
              {previewPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="overflow-hidden rounded-xl border-2 border-amber-300 bg-white shadow-xs"
                >
                  <img
                    src={photo.image}
                    alt={`${t(photo.title)} — नलखेड़ा`}
                    className="h-24 sm:h-32 w-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5">
              <Link
                href="/gallery"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:from-amber-600 hover:to-orange-700"
              >
                <span>{t({ hi: "सभी फोटो देखें →", en: "View All Photos →" })}</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-6">
            <SectionHeading
              title={{ hi: "भक्तों के अनुभव", en: "Devotee Testimonials" }}
            />

            <div className="mt-3 flex w-full items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous testimonial"
                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-amber-300 bg-white font-bold text-temple-maroon shadow-2xs transition hover:bg-amber-100"
              >
                ‹
              </button>

              <div className="flex min-w-0 flex-1 flex-col items-center gap-3 rounded-2xl border-2 border-amber-300 bg-temple-card p-4 text-center shadow-sm sm:flex-row sm:text-left">
                <img
                  src={currentReview.avatar}
                  alt={currentReview.name}
                  className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-full border-2 border-amber-400 object-cover"
                />

                <div className="min-w-0">
                  <div className="text-sm font-bold text-amber-500">
                    {"★".repeat(currentReview.rating)}
                  </div>

                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-temple-text/85">
                    “{t(currentReview.quote)}”
                  </p>

                  <div className="mt-2 text-xs sm:text-sm font-bold text-temple-maroon">
                    - {currentReview.name}, {t(currentReview.city)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={nextReview}
                aria-label="Next testimonial"
                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-amber-300 bg-white font-bold text-temple-maroon shadow-2xs transition hover:bg-amber-100"
              >
                ›
              </button>
            </div>

            <div className="mt-4 flex items-center gap-1.5">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setReviewIndex(idx)}
                  aria-label={`Review ${idx + 1}`}
                  className={`h-2 rounded-full transition ${
                    idx === reviewIndex ? "w-4 bg-amber-600" : "w-2 bg-amber-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}