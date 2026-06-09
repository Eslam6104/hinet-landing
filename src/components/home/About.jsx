"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import SectionBadge from "@/components/shared/SectionBadge";
import Section from "@/components/shared/Section";
import TestimonialCard from "./TestimonialCard";
import { useMotionVariants } from "@/components/shared/useMotionVariants";
const AVATARS = { t1: "/about/profile-right.svg", t2: "/about/person.svg", t3: "/about/profile-right.svg" };
const KEYS = ["t1", "t2", "t3"];

export default function About() {
  const t = useTranslations("About");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { fiu, sc, isMobile } = useMotionVariants();

  const [activeIndex, setActiveIndex] = useState(1);
  const [isMobileSize, setIsMobileSize] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const check = () => setIsMobileSize(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const scroll = (action) => {
    if (action === "next") {
      setActiveIndex(prev => Math.min(prev + 1, KEYS.length - 1));
    } else {
      setActiveIndex(prev => Math.max(prev - 1, 0));
    }
  };

  const getOffset = (i, activeIdx) => {
    const diff = i - activeIdx;
    if (diff === 0) return 0;

    const featuredW = isMobileSize ? 290 : 650;
    const compactW  = isMobileSize ? 290 : 336;
    const gap       = isMobileSize ? 20  : 28;

    const featuredToCompact = (featuredW / 2) + gap + (compactW / 2);
    const compactToCompact  = compactW + gap;

    let dist = diff > 0
      ? featuredToCompact + (diff - 1) * compactToCompact
      : -(featuredToCompact + (Math.abs(diff) - 1) * compactToCompact);

    return dist * (isRTL ? -1 : 1);
  };

  const headerProps = isMobile
    ? { initial: false }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-100px" } };

  return (
    <Section id="testimonials" className="scroll-mt-28">
      {/* Header */}
      <motion.div {...headerProps} variants={sc} className="flex flex-col items-center text-center max-w-[1200px] w-full">
        <SectionBadge label={t("badge")} />
        <motion.h2 variants={fiu} className="text-2xl sm:text-[48px] font-bold text-[#060B13] mb-6 tracking-tight leading-tight">
          {t("titleStart")}<span className="text-[#005DFF]">{t("titleHighlight")}</span>
        </motion.h2>
        <motion.p variants={fiu} className="text-base sm:text-xl text-[#555555] max-w-[800px] leading-relaxed">
          {t("description")}
        </motion.p>
      </motion.div>

      {/* Carousel wrapper — promoted to its own GPU compositing layer */}
      <div className="w-full max-w-[1400px] flex flex-col items-center mt-6 lg:mt-10">

        {/* Fixed height container — will-change isolates repaints from rest of page */}
        <div
          className="relative w-full h-[280px] lg:h-[350px] flex justify-center items-center overflow-hidden"
          style={{ willChange: "transform", transform: "translateZ(0)" }}
        >
          {mounted && KEYS.map((key, i) => {
            const isFeatured = i === activeIndex;
            return (
              <motion.div
                key={key}
                className="absolute"
                initial={false}
                animate={{
                  x: getOffset(i, activeIndex),
                  opacity: isFeatured ? 1 : 0.6,
                  scale: isFeatured ? 1 : 0.95,
                  zIndex: isFeatured ? 20 : 10,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                style={{ willChange: "transform, opacity" }}
              >
                <TestimonialCard
                  quote={t(`testimonials.${key}.quote`)}
                  name={t(`testimonials.${key}.name`)}
                  role={t(`testimonials.${key}.role`)}
                  avatar={AVATARS[key]}
                  featured={isFeatured}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Nav dots & Arrows */}
        <div className="w-full flex items-center justify-center lg:justify-end gap-6 mt-6 lg:mt-8">
          <button
            onClick={() => scroll("prev")}
            disabled={activeIndex === 0}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${activeIndex === 0 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#EBF2FF] hover:bg-blue-100 text-[#005DFF]"}`}
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
          </button>

          <div className="flex gap-2">
            {KEYS.map((_, i) => (
              <div
                key={i}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === activeIndex ? "w-6 bg-[#005DFF]" : "w-2.5 bg-[#E2E8F0]"}`}
              />
            ))}
          </div>

          <button
            onClick={() => scroll("next")}
            disabled={activeIndex === KEYS.length - 1}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${activeIndex === KEYS.length - 1 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#EBF2FF] hover:bg-blue-100 text-[#005DFF]"}`}
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </Section>
  );
}
