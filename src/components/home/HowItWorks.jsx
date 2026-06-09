"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionBadge from "@/components/shared/SectionBadge";
import Section from "@/components/shared/Section";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

const STEPS = [
  { key: "step1", label: "Step 01" },
  { key: "step2", label: "Step 02" },
  { key: "step3", label: "Step 03" },
  { key: "step4", label: "Step 04" },
];

/* Shared card className - no hover:shadow transition-all on mobile (causes repaints) */
const CARD_CLS =
  "w-full bg-white p-6 sm:p-8 rounded-[24px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 h-full flex flex-col justify-center lg:hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] lg:transition-shadow";

export default function HowItWorks() {
  const t = useTranslations("HowItWorks");
  const { fiu, sc, isMobile } = useMotionVariants();

  /* On mobile: skip whileInView entirely (no IntersectionObserver overhead) */
  const mProps = isMobile
    ? { initial: false }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-100px" } };

  return (
    <Section className="bg-white">
      {/* Header */}
      <motion.div
        {...mProps}
        variants={sc}
        className="flex flex-col items-center text-center w-full"
      >
        <SectionBadge label={t("badge")} />
        <motion.h2 variants={fiu} className="text-2xl sm:text-[48px] font-bold text-[#060B13] mt-4 mb-4 tracking-tight leading-tight">
          <span className="text-[#005DFF]">{t("titleHighlight")}</span>
          {t("titleEnd")}
        </motion.h2>
        <motion.p variants={fiu} className="text-base sm:text-lg text-[#555555] max-w-[800px] leading-relaxed">
          {t("description")}
        </motion.p>
      </motion.div>

      {/* Grid Layout */}
      <div className="w-full mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-10 xl:gap-16 items-center">
        {/* Logo - Center on Desktop, Top on Mobile/Tablet */}
        <div className="order-1 sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 flex justify-center w-full z-10 mb-4 lg:mb-0">
          <div className="bg-white rounded-[32px] border border-[#e5efff] p-12 flex items-center justify-center w-[280px] sm:w-[350px] lg:w-[330px] xl:w-[350px] h-[300px] sm:h-[450px] lg:h-[480px] shadow-sm mx-auto">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={400}
              height={400}
              className="w-[140px] sm:w-[200px] lg:w-[180px] xl:w-[200px] h-auto object-contain"
            />
          </div>
        </div>

        {/* Step 1 */}
        <div className={`order-2 lg:col-start-1 lg:row-start-1 lg:max-w-[400px] lg:justify-self-start ${CARD_CLS}`}>
          <span className="text-[#005DFF] font-semibold text-[14px] bg-blue-50 w-fit px-4 py-1.5 rounded-full mb-4">{STEPS[0].label}</span>
          <h3 className="text-xl sm:text-[24px] font-bold text-[#060B13] mb-3">{t(`steps.${STEPS[0].key}.title`)}</h3>
          <p className="text-[#555555] text-[15px] sm:text-base leading-relaxed text-start">{t(`steps.${STEPS[0].key}.description`)}</p>
        </div>

        {/* Step 2 */}
        <div className={`order-3 lg:col-start-3 lg:row-start-1 lg:max-w-[400px] lg:justify-self-end ${CARD_CLS}`}>
          <span className="text-[#005DFF] font-semibold text-[14px] bg-blue-50 w-fit px-4 py-1.5 rounded-full mb-4">{STEPS[1].label}</span>
          <h3 className="text-xl sm:text-[24px] font-bold text-[#060B13] mb-3">{t(`steps.${STEPS[1].key}.title`)}</h3>
          <p className="text-[#555555] text-[15px] sm:text-base leading-relaxed text-start">{t(`steps.${STEPS[1].key}.description`)}</p>
        </div>

        {/* Step 3 */}
        <div className={`order-4 lg:col-start-1 lg:row-start-2 lg:max-w-[400px] lg:justify-self-start ${CARD_CLS}`}>
          <span className="text-[#005DFF] font-semibold text-[14px] bg-blue-50 w-fit px-4 py-1.5 rounded-full mb-4">{STEPS[2].label}</span>
          <h3 className="text-xl sm:text-[24px] font-bold text-[#060B13] mb-3">{t(`steps.${STEPS[2].key}.title`)}</h3>
          <p className="text-[#555555] text-[15px] sm:text-base leading-relaxed text-start">{t(`steps.${STEPS[2].key}.description`)}</p>
        </div>

        {/* Step 4 */}
        <div className={`order-5 lg:col-start-3 lg:row-start-2 lg:max-w-[400px] lg:justify-self-end ${CARD_CLS}`}>
          <span className="text-[#005DFF] font-semibold text-[14px] bg-blue-50 w-fit px-4 py-1.5 rounded-full mb-4">{STEPS[3].label}</span>
          <h3 className="text-xl sm:text-[24px] font-bold text-[#060B13] mb-3">{t(`steps.${STEPS[3].key}.title`)}</h3>
          <p className="text-[#555555] text-[15px] sm:text-base leading-relaxed text-start">{t(`steps.${STEPS[3].key}.description`)}</p>
        </div>
      </div>
    </Section>
  );
}
