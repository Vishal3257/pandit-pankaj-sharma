import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "पंडित पंकज शर्मा | माँ बगलामुखी मंदिर, नलखेड़ा",
    template: "%s | पंडित पंकज शर्मा — नलखेड़ा",
  },
  description:
    "माँ बगलामुखी मंदिर, नलखेड़ा में वैदिक पूजा, हवन, विशेष अनुष्ठान एवं मार्गदर्शन के लिए संपर्क करें।",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={plusJakartaSans.variable}>
      <body className="min-h-screen w-full overflow-x-hidden bg-temple-bg font-sans text-temple-text antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}