"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionBadge from "@/components/shared/SectionBadge";
import Section from "@/components/shared/Section";
import WhyFeatureCard from "./WhyFeatureCard";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

/** Feature grid data — icon paths + Tailwind bg colors */
const FEATURES = [
  { key: "security", icon: "/why/shield.svg", iconBg: "bg-[#FF4F4F]/10" },
  { key: "speed",    icon: "/why/speed.svg",  iconBg: "bg-[#8B5CF6]/10" },
  { key: "setup",    icon: "/why/qr.svg",     iconBg: "bg-[#F97316]/10" },
  { key: "delivery", icon: "/why/thunder.svg", iconBg: "bg-[#22C55E]/10" },
];

export default function Why() {
  const t = useTranslations("Why");
  const { fiu, sc, isMobile } = useMotionVariants();

  const mProps = isMobile
    ? { initial: false }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-100px" } };

  return (
    <Section id="features" className="scroll-mt-28">
      <div className="flex flex-col lg:flex-row items-start justify-between w-full gap-10 lg:gap-12 xl:gap-20">
        
        {/* Left Column: Header & Grid */}
        <div className="flex flex-col w-full lg:w-[50%] max-w-[650px]">
          {/* Header */}
          <motion.div {...mProps} variants={fiu} className="flex flex-col items-start w-full">
            <SectionBadge label={t("badge")} />
            <h2 className="text-2xl sm:text-[48px] font-bold text-[#060B13] mb-4 tracking-tight leading-tight text-start">
              {t("titleStart")}<span className="text-[#005DFF]">{t("titleHighlight")}</span>
            </h2>
            <p className="text-base sm:text-xl text-[#555555] leading-relaxed text-start max-w-[550px]">{t("description")}</p>
          </motion.div>

          {/* Feature grid */}
          <motion.div {...mProps} variants={sc} className="grid grid-cols-2 w-full mt-10 lg:mt-[72px]">
            {FEATURES.map((f, i) => (
              <div key={f.key} className={`flex flex-col items-start w-full py-4 ${i % 2 === 0 ? "pe-3 md:pe-9" : "ps-3 md:ps-9"} ${i < 2 ? "border-b border-[#E2E8F0] md:pb-[30px]" : "md:pt-[30px]"} ${i % 2 === 0 ? "border-e border-[#E2E8F0]" : ""}`}>
                <WhyFeatureCard icon={f.icon} iconBg={f.iconBg} title={t(`features.${f.key}.title`)} description={t(`features.${f.key}.description`)} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Quote & Phones */}
        <div className="flex flex-col w-full lg:w-[50%]">
          {/* Quote (only visible on desktop, aligned right) */}
          <motion.div {...mProps} variants={fiu} className="hidden lg:flex flex-col items-end w-full mb-10 lg:mb-[72px]">
            <p className="text-[#888888] text-base leading-relaxed font-medium max-w-[350px] text-end pt-2">{t("quote")}</p>
          </motion.div>

          {/* Phone mockup - GPU accelerated container */}
          <div className="relative w-full flex justify-center lg:justify-end transform-gpu will-change-transform backface-hidden">
            <Image
              src="/why/iphones.svg"
              alt="HiNet App Interface"
              width={512}
              height={452}
              className="w-full h-auto max-w-[350px] sm:max-w-[500px] lg:max-w-none lg:w-[600px] object-contain"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </Section>
  );
}
