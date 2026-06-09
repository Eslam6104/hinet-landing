"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Plane } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import HeroFloatingCards from "./HeroFloatingCards";
import bgImg from "@/assets/images/background.jpeg";
// تصحيح ذهبي: استدعاء الـ Hook المخصص لمنع اللغوشة
import { useMotionVariants } from "@/components/shared/useMotionVariants";

export default function TravelersHero() {
  const t = useTranslations("TravelersHero");
  const buttonsRef = useRef(null);
  const [highlight, setHighlight] = useState(false);

  // تفعيل الـ Hook لتعطيل الأنيميشن تلقائياً على الشاشات الأقل من 1024px لحماية المعالج
  const { fiu, sc, si } = useMotionVariants();

  /* Trigger pulse when user arrives via #get-app anchor */
  useEffect(() => {
    const trigger = () => {
      if (typeof window === "undefined" || window.location.hash !== "#get-app") return;
      setTimeout(() => {
        buttonsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        setHighlight(true);
        setTimeout(() => setHighlight(false), 2100);
      }, 150);
    };
    trigger();
    window.addEventListener("hashchange", trigger);
    return () => window.removeEventListener("hashchange", trigger);
  }, []);

  return (
    <section 
      id="home" 
      // زيادة الـ Padding العلوي (pt-36 بدلاً من 28) لإنزال المحتوى بعيداً عن اللوجو
      className="w-full flex flex-col items-center pt-10 lg:pt-20 pb-6 lg:pb-12 px-4 overflow-x-clip bg-cover bg-center bg-no-repeat relative"
    >
      <Image
        src={bgImg}
        alt="Background"
        fill
        priority
        placeholder="blur"
        className="object-cover object-center -z-10"
      />
      <motion.div variants={sc} initial="hidden" animate="visible" className="flex flex-col items-center gap-6 lg:gap-10 text-center max-w-[1200px] w-full">
        {/* Text content */}
        <div className="flex flex-col items-center gap-6 lg:gap-10 max-w-[900px]">
          {/* Badge */}
          <motion.div variants={fiu} className="inline-flex items-center gap-2 px-1 pe-3 py-1 bg-white border border-[#E2E8F0] rounded-full shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <Image src="/hero/plus.svg" alt="Launch" width={24} height={24} />
            <span className="text-sm font-medium text-[#1E293B]">{t("launchBadge")}</span>
            <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#1E293B] transition-colors rtl:rotate-180" />
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fiu} className="text-2xl sm:text-[42px] lg:text-[62px] leading-[1.2] lg:leading-[68px] font-semibold text-[#060B13] tracking-[-0.02em] px-2">
            {t("titleStart")}
            <span className="relative inline-block">
              <span className="bg-clip-text text-transparent bg-brand-gradient px-2">{t("titleHighlight")}</span>
              <motion.div className="hidden sm:block absolute top-0 pointer-events-none -start-16 will-change-transform" animate={{ x: [0, 80, 160], y: [0, -10, 5], rotate: [15, 25, 15], opacity: [0, 1, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}>
                <Plane className="w-6 h-6 sm:w-8 sm:h-8 text-[#005DFF] transform-gpu" />
              </motion.div>
            </span>
            {t("titleMiddle")}
            <span className="hidden sm:inline"><br /></span>
            {t("titleEnd")}
          </motion.h1>

          {/* Description */}
          <motion.p variants={fiu} className="text-base lg:text-xl font-normal leading-relaxed text-[#555555] max-w-[650px] px-4">
            {t("description")}
          </motion.p>

          {/* Store buttons */}
          {/* تصحيح جذري لقفزة وتحرك الأزرار: استبدال الأزرار بـ Next.js Image مع تثبيت الـ Aspect Ratio وحجز المساحة مسبقاً في الـ DOM */}
          <motion.div id="get-app" ref={buttonsRef} variants={fiu} className={`flex flex-col sm:flex-row items-center gap-4 lg:gap-5 mt-4 lg:mt-10 scroll-mt-28 ${highlight ? "get-app-highlight" : ""}`}>
            <a href="https://play.google.com/store/apps/details?id=com.codeluminarity.hinetApp" target="_blank" rel="noopener noreferrer" aria-label="Get HiNet on Google Play" className="store-btn-link hover:opacity-90 transition-all flex-shrink-0">
              <div className="w-[240px] sm:w-[250px] lg:w-[280px] aspect-[237/70] relative block">
                <Image 
                  src="/hero/google1.svg" 
                  alt="Get it on Google Play" 
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 250px, 280px"
                  className="object-contain" 
                />
              </div>
            </a>
            <a href="https://apps.apple.com/sa/app/hinet-%D9%87%D8%A7%D9%8A-%D9%86%D8%AA-esim/id6748906778" target="_blank" rel="noopener noreferrer" aria-label="Download HiNet on the App Store" className="store-btn-link hover:opacity-90 transition-all flex-shrink-0">
              <div className="w-[240px] sm:w-[250px] lg:w-[280px] aspect-[237/70] relative block">
                <Image 
                  src="/hero/apple1.svg" 
                  alt="Download on the App Store" 
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 250px, 280px"
                  className="object-contain" 
                />
              </div>
            </a>
          </motion.div>

          {/* Social Icons under store buttons */}
          <motion.div variants={fiu} className="flex items-center justify-center gap-5 mt-2 z-20">
            <a 
              href="https://www.facebook.com/HiNet.eSIM" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-12 h-12 bg-white border border-[#E2E8F0] rounded-full hover:scale-110 hover:shadow-md hover:border-blue-200 active:scale-95 transition-all duration-300 shadow-sm"
              aria-label="Facebook"
            >
              <Image 
                src="/hero/facebook.svg" 
                alt="Facebook" 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain" 
              />
            </a>
            <a 
              href="https://www.instagram.com/hinet.esim" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-12 h-12 bg-white border border-[#E2E8F0] rounded-full hover:scale-110 hover:shadow-md hover:border-blue-200 active:scale-95 transition-all duration-300 shadow-sm"
              aria-label="Instagram"
            >
              <Image 
                src="/hero/instagram.svg" 
                alt="Instagram" 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain" 
              />
            </a>
            <a 
              href="https://www.linkedin.com/company/hinet-esim" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-12 h-12 bg-white border border-[#E2E8F0] rounded-full hover:scale-110 hover:shadow-md hover:border-blue-300 active:scale-95 transition-all duration-300 shadow-sm"
              aria-label="LinkedIn"
            >
              <Image 
                src="/hero/linkedin.svg" 
                alt="LinkedIn" 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain" 
              />
            </a>
          </motion.div>
        </div>

        {/* Hero image section */}
        <div className="relative w-full mt-6 sm:mt-8 lg:mt-12 flex justify-center items-center min-h-[300px] sm:min-h-[400px] lg:min-h-[600px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 max-w-[1920px] bg-[#6E51E0]/20 hidden sm:block sm:blur-[20px] lg:blur-[80px] pointer-events-none" />
          <HeroFloatingCards />
          
          <motion.div variants={si} className="relative z-10 w-full flex justify-center sm:px-0 transform-gpu will-change-transform backface-hidden">
            <div className="relative flex justify-center w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[550px] translate-x-12 md:translate-x-[5.5rem] lg:translate-x-8">
              <Image
                src="/hero/hero-new.png"
                alt="HiNet eSIM app on a phone"
                width={740}
                height={962}
                className="w-full h-auto object-contain"
                priority
                unoptimized
                sizes="(max-width: 640px) 420px, (max-width: 1024px) 520px, 550px"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
