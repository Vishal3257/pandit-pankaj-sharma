"use client";
import React from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { LotusDivider } from "./SocialIcons";
interface SectionHeadingProps {
  title: LocalizedString | string;
  subtitle?: LocalizedString | string;
  showDivider?: boolean;
  centered?: boolean;
}
export function SectionHeading({
  title,
  subtitle,
  showDivider = true,
  centered = true,
}: SectionHeadingProps) {
  const { t } = useLanguage();
  return (
    <div className={centered ? "text-center" : "text-left"}>
      {showDivider && centered ? (
        <div className="inline-flex flex-col items-center">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="text-lg sm:text-xl text-amber-600" aria-hidden="true">
              🪷
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-temple-maroon tracking-tight">
              {t(title)}
            </h2>
            <span className="text-lg sm:text-xl text-amber-600" aria-hidden="true">
              🪷
            </span>
          </div>
          <LotusDivider className="mt-1.5 mb-2" />
        </div>
      ) : (
        <>
          <h2 className="text-2xl sm:text-3xl font-bold text-temple-maroon tracking-tight">
            {t(title)}
          </h2>
          {showDivider && <LotusDivider className="mt-2 mb-3 justify-start" />}
        </>
      )}
      {subtitle && (
        <p
          className={`mt-1 text-sm sm:text-base text-temple-text/80 ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {t(subtitle)}
        </p>
      )}
    </div>
  );
}
