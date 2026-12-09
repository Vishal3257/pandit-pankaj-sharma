export const WHATSAPP_NUMBER = "919644182421";
export const DISPLAY_WHATSAPP_NUMBER = "+91 96441 82421";

export type BookingLocale = "hi" | "en";

export function getWhatsAppBookingUrl(
  locale: BookingLocale = "hi",
  customMessage?: string
): string {
  const defaultMessage =
    locale === "en"
      ? "Namaste Pandit Ji, I would like to inquire about Puja / Havan booking at Maa Baglamukhi Temple, Nalkheda."
      : "नमस्ते पंडित जी, माँ बगलामुखी मंदिर, नलखेड़ा में पूजा / हवन बुकिंग के संबंध में जानकारी चाहिए।";

  const text = encodeURIComponent(customMessage ?? defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}