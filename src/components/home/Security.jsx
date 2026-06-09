"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import SectionBadge from "@/components/shared/SectionBadge";
import Section from "@/components/shared/Section";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

const CARD_KEYS = ["secureApi", "isolatedEnv", "encryptedTrans", "auditLog"];

export default function Security() {
  const t = useTranslations("SecuritySection");
  const { fiu, sc, isMobile } = useMotionVariants();

  const mProps = isMobile
    ? { initial: false }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-100px" } };

  return (
    <Section className="bg-white">
      <motion.div {...mProps} variants={sc} className="flex flex-col w-full gap-10 lg:gap-14 items-center">
        {/* Top: content */}
        <div className="flex flex-col items-center text-center w-full max-w-3xl">
          <SectionBadge label={t("badge")} />
          <motion.h2 variants={fiu} className="text-2xl sm:text-[48px] font-bold text-[#060B13] mt-4 mb-4 tracking-tight leading-tight">
            {t("titleStart")}<span className="text-blue-600">{t("titleHighlight")}</span>{t("titleEnd")}
          </motion.h2>
          <motion.p variants={fiu} className="text-base sm:text-lg text-[#555555] leading-relaxed">{t("description")}</motion.p>
        </div>

        {/* Bottom: card grid */}
        <div className="w-full bg-[#F8F9FA] rounded-[32px] p-4 sm:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {CARD_KEYS.map((key) => (
            <div key={key} className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-gray-100/50">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center mb-4">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#060B13] mb-2 tracking-tight">{t(`cards.${key}.title`)}</h3>
              <p className="text-[#555555] text-sm sm:text-[15px] leading-relaxed">{t(`cards.${key}.description`)}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
