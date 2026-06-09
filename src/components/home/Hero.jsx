"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import HeroFloatingLabels from "./HeroFloatingLabels";
import { useMotionVariants } from "@/components/shared/useMotionVariants";
import newHeroImg from "@/assets/images/new-hero.png";

export default function Hero() {
  const t = useTranslations("Hero");
  
  // استدعاء الهوك لمنع كراش الموبايل ولغوشة الأنيميشن في الـ RTL
  const { sc, fiu, si } = useMotionVariants();

  return (
    // تعديل جذري: تغيير overflow-hidden إلى overflow-clip لحماية الـ Scroll في الـ iOS
    <section className="relative w-full flex flex-col items-center pt-28 lg:pt-36 pb-0 px-4 overflow-clip bg-[#FBFCFD]">
      {/* Background gradient glow - hidden on mobile to prevent iOS GPU overload */}
      <div className="absolute pointer-events-none z-0 w-[120%] h-[800px] top-[45%] opacity-40 hidden sm:block" style={{ background: "linear-gradient(35deg, #eef2ff, #3960F9)", filter: "blur(80px)" }} />

      {/* will-change removed: framer-motion auto-applies it for the duration
          of the entry animation; leaving it on permanently created a
          standalone GPU compositing layer that flickered during iOS
          momentum scroll (each scroll frame re-promoted the layer). */}
  <motion.div variants={sc} initial="hidden" animate="visible" className="relative flex flex-col items-center text-center max-w-[1240px] w-full z-10">
        <HeroFloatingLabels />

        {/* Badge */}
        <motion.div variants={fiu} className="relative inline-flex rounded-full mb-8 shadow-sm p-px" style={{ background: "linear-gradient(120deg, #2563EB 0%, #E2E8F0 30%, transparent 100%)" }}>
          <div className="flex items-center gap-2 px-4 py-1.5 bg-white rounded-full">
            <Image src="/hero/star.svg" alt="" width={24} height={24} aria-hidden />
            <span className="text-[13px] font-bold text-[#475569]">{t("launchBadge")}</span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1 variants={fiu} className="text-[32px] sm:text-[52px] lg:text-[72px] leading-[1.1] font-bold text-[#0F172A] tracking-tight mb-8">
          <span className="text-[#2563EB]">{t("titleStart")}{t("titleHighlight")}</span>
          {t("titleMiddle")}
          <br className="hidden sm:block" />
          {t("titleEnd")}
        </motion.h1>

        {/* Description */}
        <motion.p variants={fiu} className="text-base lg:text-xl text-[#64748B] max-w-[780px] mb-12 leading-relaxed px-4">
          {t("description")}
        </motion.p>

        {/* Buttons */}
        <motion.div variants={fiu} className="flex flex-col sm:flex-row items-center gap-4 mb-2 lg:mb-16 w-full sm:w-auto">
          {/* تحسين: إضافة w-full في الموبايل لمنع قفزات الـ Layout Shift وضبط اتجاه السهم للـ RTL */}
      
          <Link href="/contactUs?type=business" className="flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 text-[#2563EB] font-bold rounded-full border border-[#EFF0F5] bg-black/[0.04] transition-all hover:bg-black/[0.08] group w-full sm:w-auto">
            {t("bookDemo")}
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Hero Image */}
        <motion.div variants={si} className="relative w-full max-w-[1100px] flex justify-center mt-2 lg:mt-4 transform-gpu will-change-transform backface-hidden">
          <div className="hidden sm:block absolute -left-[5%] sm:-left-[10%] lg:-left-[20%] top-[10%] lg:top-[5%] w-[150px] sm:w-[250px] lg:w-[400px] aspect-[2/1] -z-10 pointer-events-none">
            <Image src="/hero/could.svg" alt="" width={400} height={200} className="w-full h-full object-cover opacity-10" />
          </div>
          <div className="hidden sm:block absolute -right-[5%] sm:-right-[10%] lg:-right-[35%] bottom-[10%] w-[150px] sm:w-[250px] lg:w-[400px] aspect-[2/1] -z-10 pointer-events-none">
            <Image src="/hero/could.svg" alt="" width={400} height={200} className="w-full h-full object-cover opacity-10" />
          </div>
          <div className="relative w-full" style={{ maskImage: "linear-gradient(180deg, white 40%, transparent 100%)", WebkitMaskImage: "linear-gradient(180deg, white 40%, transparent 100%)" }}>
            <Image src={newHeroImg} alt="HiNet B2B Dashboard" className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.08)]" priority placeholder="blur" quality={85} sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1100px" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}