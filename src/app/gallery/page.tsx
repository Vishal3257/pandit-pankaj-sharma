"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { GALLERY_PHOTOS, GalleryPhotoItem } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

type CategoryFilter = "all" | GalleryPhotoItem["category"] | "videos";

interface GalleryVideoItem {
  id: string;
  title: { hi: string; en: string };
  src: string;
}

const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: "v-1",
    title: {
      hi: "मंदिर एवं अनुष्ठान वीडियो झलक",
      en: "Temple & Ritual Video Glimpse",
    },
    src: "/media/videos/video-1.mp4",
  },
];

export default function GalleryPage() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhotoItem | null>(
    null
  );

  const categories: {
    id: CategoryFilter;
    label: { hi: string; en: string };
  }[] = [
    { id: "all", label: { hi: "सभी चित्र", en: "All Photos" } },
    { id: "mandir", label: { hi: "मंदिर दर्शन", en: "Mandir" } },
    { id: "puja", label: { hi: "पूजा", en: "Puja" } },
    { id: "havan", label: { hi: "हवन", en: "Havan" } },
    { id: "special", label: { hi: "विशेष अनुष्ठान", en: "Special" } },
    { id: "videos", label: { hi: "वीडियो", en: "Videos" } },
  ];

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "videos") return [];
    if (activeCategory === "all") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const showVideos = activeCategory === "all" || activeCategory === "videos";

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        <section
          aria-labelledby="gallery-hero-heading"
          className="border-b border-amber-200 bg-gradient-to-b from-amber-50 via-temple-bg to-temple-surface py-10 sm:py-12 text-center"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-xs sm:text-sm font-bold text-amber-700">
              {t({
                hi: "॥ माँ बगलामुखी मंदिर • नलखेड़ा ॥",
                en: "|| Maa Baglamukhi Temple • Nalkheda ||",
              })}
            </p>
            <h1
              id="gallery-hero-heading"
              className="mt-2 text-2xl sm:text-4xl font-extrabold text-temple-maroon"
            >
              {t({
                hi: "मंदिर एवं अनुष्ठान गैलरी",
                en: "Temple & Ritual Gallery",
              })}
            </h1>
            <p className="mt-2.5 text-xs sm:text-sm md:text-base text-temple-text/80">
              {t({
                hi: "माँ बगलामुखी मंदिर, नलखेड़ा में पूजा, हवन एवं धार्मिक अनुष्ठानों के पवित्र चित्र व वीडियो।",
                en: "Photographs and videos from temple darshan, puja, and havan rituals in Nalkheda.",
              })}
            </p>
          </div>
        </section>

        <section
          aria-label="Gallery Photos and Videos"
          className="bg-temple-bg py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              title={{ hi: "पवित्र झलकियां", en: "Sacred Glimpses" }}
              subtitle={{
                hi: "किसी भी चित्र पर क्लिक करके बड़ा दृश्य देखें या वीडियो चलाएं।",
                en: "Tap any photo for a larger view or play ritual videos.",
              }}
            />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition ${
                      isActive
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xs"
                        : "border border-amber-300 bg-white text-temple-text hover:bg-amber-50"
                    }`}
                  >
                    {t(cat.label)}
                  </button>
                );
              })}
            </div>

            {filteredPhotos.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredPhotos.map((photo) => (
                  <article
                    key={photo.id}
                    onClick={() => setLightboxPhoto(photo)}
                    className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card shadow-sm transition hover:-translate-y-1 hover:border-amber-500"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-amber-100">
                      <img
                        src={photo.image}
                        alt={`${t(photo.title)} — माँ बगलामुखी मंदिर नलखेड़ा`}
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5 text-center">
                      <h2 className="text-sm font-bold text-temple-maroon">
                        {t(photo.title)}
                      </h2>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {showVideos && (
              <div className="mt-10">
                <h2 className="text-center text-lg sm:text-xl font-extrabold text-temple-maroon">
                  {t({ hi: "अनुष्ठान एवं मंदिर वीडियो", en: "Ritual & Temple Videos" })}
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {GALLERY_VIDEOS.map((vid) => (
                    <article
                      key={vid.id}
                      className="overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card shadow-sm transition hover:border-amber-500"
                    >
                      <div className="aspect-video w-full overflow-hidden bg-black">
                        <video
                          src={vid.src}
                          controls
                          preload="metadata"
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-3.5 text-center">
                        <h3 className="text-sm font-bold text-temple-maroon">
                          {t(vid.title)}
                        </h3>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-temple-surface to-amber-100 p-5 sm:p-6 text-center sm:flex-row sm:text-left">
              <p className="text-base sm:text-lg font-extrabold text-temple-maroon">
                {t({
                  hi: "पूजा या हवन के लिए संपर्क करें...",
                  en: "Connect for Puja or Havan...",
                })}
              </p>
              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-temple-whatsapp px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-green-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>
                  {t({ hi: "WhatsApp पर जुड़ें →", en: "Connect on WhatsApp →" })}
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-amber-200 px-4 py-3">
              <h3 className="text-sm sm:text-base font-bold text-temple-maroon">
                {t(lightboxPhoto.title)}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-temple-maroon hover:bg-amber-100"
              >
                ✕ {t({ hi: "बंद करें", en: "Close" })}
              </button>
            </div>
            <div className="bg-black/95 p-2 sm:p-4">
              <img
                src={lightboxPhoto.image}
                alt={`${t(lightboxPhoto.title)} — नलखेड़ा`}
                className="max-h-[75vh] w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}