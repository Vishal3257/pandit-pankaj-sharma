"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  GALLERY_ITEMS,
  GALLERY_TABS,
  type GalleryCategoryKey,
  type GalleryItem,
} from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function GalleryPage() {
  const { locale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GalleryCategoryKey>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeTab === "all") return true;
    if (activeTab === "videos") return item.type === "video";
    return item.category === activeTab;
  });

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-amber-200 bg-temple-surface/70 py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              title={{ hi: "मंदिर, पूजा एवं हवन गैलरी", en: "Mandir, Puja & Havan Gallery" }}
              subtitle={{
                hi: "माँ बगलामुखी मंदिर, नलखेड़ा के पावन दृश्य एवं अनुष्ठान झलकियां।",
                en: "Sacred glimpses of Maa Baglamukhi Temple, Nalkheda and traditional rituals.",
              }}
            />

            {/* Category Filter Tabs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {GALLERY_TABS.map((tab) => {
                const isSelected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
                      isSelected
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-2xs"
                        : "border border-amber-300 bg-white text-temple-maroon hover:bg-amber-50"
                    }`}
                  >
                    {t(tab.label)}
                  </button>
                );
              })}
            </div>

            {/* Gallery Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-amber-300 bg-temple-card shadow-sm transition hover:-translate-y-1 hover:border-amber-500"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-amber-100">
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        poster={item.poster}
                        muted
                        playsInline
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={t(item.title)}
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h2 className="text-sm sm:text-base font-extrabold text-temple-maroon">
                      {t(item.title)}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-temple-text/80">
                      {t(item.caption)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-2.5 text-sm font-bold text-white shadow transition hover:from-amber-600 hover:to-orange-700"
              >
                {t({
                  hi: "पूजा / हवन बुकिंग के लिए WhatsApp करें →",
                  en: "Inquire on WhatsApp for Booking →",
                })}
              </a>
            </div>
          </div>
        </section>
      </main>

      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-amber-300 bg-white p-4 shadow-xl"
          >
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-base font-extrabold text-temple-maroon">
                {t(selectedItem.title)}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg border border-amber-300 px-2.5 py-1 text-xs font-bold text-temple-maroon"
              >
                ✕
              </button>
            </div>
            {selectedItem.type === "video" ? (
              <video
                src={selectedItem.src}
                poster={selectedItem.poster}
                controls
                autoPlay
                className="max-h-[65vh] w-full rounded-xl bg-black object-contain"
              />
            ) : (
              <img
                src={selectedItem.src}
                alt={t(selectedItem.title)}
                className="max-h-[65vh] w-full rounded-xl object-contain"
              />
            )}
            <p className="mt-3 text-xs sm:text-sm text-temple-text/85">
              {t(selectedItem.caption)}
            </p>
          </div>
        </div>
      )}

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}