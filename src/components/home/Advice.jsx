"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import Section from "@/components/shared/Section";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

export default function Advice() {
  const t = useTranslations("Advice");
  // Use shared motion variants so mobile gets static no-animation props +
  // scrollProps that skip IntersectionObserver entirely on mobile (the iOS
  // scroll-flicker fix).
  const { fiu, sc, scrollProps } = useMotionVariants();

  return (
    <Section className="pb-12 pt-8 px-4 relative max-w-[1920px]">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-0 w-full h-[150%] max-w-[1920px] bg-[#6E51E0]/10 blur-[40px] lg:blur-[120px] pointer-events-none hidden sm:block transform-gpu" />

      <motion.div
        {...scrollProps}
        variants={sc}
        className="flex flex-col items-center gap-[16px] lg:gap-[24px] text-center max-w-[900px] w-full z-10 mx-auto"
      >
        {/* Heading */}
        <motion.h2
          variants={fiu}
          className="text-[28px] sm:text-[36px] lg:text-[48px] leading-tight font-bold text-[#060B13] tracking-[-0.02em] font-sans"
        >
          {t("title")}
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={fiu}
          className="text-[16px] lg:text-[18px] font-normal leading-relaxed text-[#555555] max-w-[700px] font-sans px-4"
        >
          {t("description")}
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={fiu}
          className="flex flex-col items-center justify-center w-full mt-6 lg:mt-8 px-4"
        >
          <Link
            href="/contactUs?type=business"
            className="inline-flex items-center justify-center self-stretch h-[77px] py-[14px] px-[20px] rounded-[32px] border border-white bg-black/[0.04] transition-colors hover:bg-black/[0.08] text-[#3C57DA] font-semibold text-[15px] sm:text-[18px] gap-2 w-full max-w-[500px] mx-auto"
          >
            <span className="inline-flex items-center gap-2 flex-wrap justify-center">
              <span>{t("button")}</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-shrink-0"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </Section>
  );
}
