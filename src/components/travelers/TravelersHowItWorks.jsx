"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionBadge from "@/components/shared/SectionBadge";
import Section from "@/components/shared/Section";
import { useMotionVariants } from "@/components/shared/useMotionVariants";
import phoneImg from "@/../public/how/phone.jpeg";

const STEPS = ["step1", "step2", "step3"];

export default function TravelersHowItWorks() {
  const t = useTranslations("TravelersHowItWorks");
  const { fiu, sc, scrollProps, isMobile } = useMotionVariants();

  // Phone image uses a different motion shape (slide-from-right). On mobile
  // we want NO IntersectionObserver triggers (iOS scroll-flicker fix).
  const phoneProps = isMobile
    ? { initial: false }
    : {
        initial: { opacity: 0, x: 50, scale: 0.95 },
        whileInView: { opacity: 1, x: 0, scale: 1 },
        viewport: { once: false, margin: "-100px" },
        transition: { duration: 0.8, ease: "easeOut" },
      };

  return (
    <Section id="how-it-works" className="felx justify-center align-center scroll-mt-28">
      {/* Header */}
      <motion.div {...scrollProps} variants={sc} className="flex flex-col items-center text-center max-w-[1200px] w-full">
        <SectionBadge label={t("badge")} />
        <motion.h2 variants={fiu} className="text-2xl sm:text-[48px] font-bold text-[#060B13] mb-6 tracking-tight leading-tight">
          <span className="text-[#005DFF]">{t("titleHighlight")}</span>
          {t("titleEnd")}
        </motion.h2>
        <motion.p variants={fiu} className="text-base sm:text-xl text-[#555555] max-w-[800px] leading-relaxed font-normal">
          {t("description")}
        </motion.p>
      </motion.div>

      {/* Content: steps + phone image */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center mt-10 lg:mt-16 w-full gap-8 lg:gap-10">
        {/* Steps column */}
        <motion.div {...scrollProps} variants={sc} className="flex flex-col gap-3 lg:gap-6 w-full lg:w-[50%] max-w-[650px]">
          {STEPS.map((step, i) => (
            <motion.div
              key={step}
              variants={fiu}
              className={`flex flex-col justify-center items-start gap-2.5 p-4 sm:py-4 sm:ps-5 sm:pe-[22px] w-full transition-colors duration-300 ${
                i === 0 ? "rounded-[22px] border-e-[2.5px] border-[#005DFF] bg-white shadow-sm" : "rounded-2xl hover:bg-gray-50 bg-transparent"
              }`}
            >
              <h3 className="text-[15px] sm:text-[22px] font-bold text-[#060B13] text-start">{t(`steps.${step}.title`)}</h3>
              <p className="text-sm sm:text-lg text-[#555555] font-normal leading-relaxed text-start max-w-[500px]">{t(`steps.${step}.description`)}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Phone mockup image */}
        <motion.div {...phoneProps} className="relative w-full lg:w-[50%] flex justify-center lg:justify-end">
          <Image src={phoneImg} alt="App Interface" className="w-full h-auto max-w-[320px] sm:max-w-[400px] lg:max-w-none lg:w-[537px] object-contain" />
        </motion.div>
      </div>
    </Section>
  );
}
