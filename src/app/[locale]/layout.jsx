import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Plus_Jakarta_Sans, Lexend, Noto_Sans_Arabic } from "next/font/google";
import "../globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
});

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isArabic = locale === "ar";
  return {
    title: isArabic
      ? "HiNet — شرائح eSIM عالمية للسفر بلا حدود"
      : "HiNet — Global eSIM, Never Land Without a Connection",
    description: isArabic
      ? "بيانات محلية بأسعار محلية في أكثر من 190 دولة — بدون رسوم تجوال وبدون شرائح فعلية."
      : "Instant local data at local prices in 190+ countries. No roaming fees, no physical SIM cards.",
  };
}

// src/app/[locale]/layout.jsx
// أضف السطر ده في بداية الملف لضمان معالجة الـ Font و الـ CSS قبل عرض الصفحة
export default async function LocaleLayout({ children, params }) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const isArabic = locale === "ar";
  
  return (
    <html lang={locale} dir={isArabic ? "rtl" : "ltr"} className="scroll-smooth" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${plusJakartaSans.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          {/* نحط min-h-screen عشان المتصفح يحجز مساحة الصفحة قبل ما المحتوى يحمل */}
          <main className="min-h-screen">
             <Navbar />
             {children}
             <Footer />
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}