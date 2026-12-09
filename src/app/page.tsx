"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickServiceStrip } from "@/components/home/QuickServiceStrip";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { HomeHavanSection } from "@/components/home/HomeHavanSection";
import { GalleryAndReviews } from "@/components/home/GalleryAndReviews";
import { BookingModal } from "@/components/shared/BookingModal";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export default function HomePage() {
  const { locale, t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  const handleOpenBooking = (serviceName?: string) => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-temple-bg text-temple-text">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenBooking={handleOpenBooking} />
        <QuickServiceStrip />
        <AboutPreview />
        <FeaturedServices onSelectService={handleOpenBooking} />
        <HomeHavanSection onSelectHavan={handleOpenBooking} />
        <GalleryAndReviews />

        <section
          aria-label="Call to Action"
          className="border-b border-amber-200 bg-gradient-to-r from-amber-100/80 via-temple-surface to-amber-100/80 py-8"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 md:flex-row md:text-left">
            <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-3">
              <span className="text-3xl sm:text-4xl" aria-hidden="true">
                🙏
              </span>
              <div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-temple-maroon">
                  {t({
                    hi: "माँ बगलामुखी की कृपा प्राप्त करें...",
                    en: "Seek the Blessings of Maa Baglamukhi...",
                  })}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-temple-text/80">
                  {t({
                    hi: "आज ही पूजा एवं हवन बुक करें और अपने जीवन को बनाएं आध्यात्मिक रूप से समृद्ध।",
                    en: "Book Puja & Havan today and enrich your spiritual path.",
                  })}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-temple-whatsapp px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-green-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t({ hi: "WhatsApp पर जुड़ें →", en: "Connect on WhatsApp →" })}</span>
              </a>
              <span className="text-xs font-medium text-temple-text/75">
                {t({
                  hi: "तुरंत संपर्क करें और पूजा बुक करें",
                  en: "Quick contact & ritual booking",
                })}
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={selectedService}
      />
    </div>
  );
}