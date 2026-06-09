"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionBadge from "@/components/shared/SectionBadge";
import Section from "@/components/shared/Section";
import FeatureCard from "./FeatureCard";
import PerformanceCard from "./PerformanceCard";
import CoverageCard from "./CoverageCard";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

export default function Features() {
  const t = useTranslations("FeaturesSection");
  const { fiu, sc, scrollProps } = useMotionVariants();

  return (
    <Section className="bg-white">
      <motion.div {...scrollProps} variants={sc} className="flex flex-col items-center text-center w-full">
        {/* Header */}
        <SectionBadge label={t("badge")} />
        <motion.h2 variants={fiu} className="text-2xl sm:text-[48px] font-bold text-[#060B13] mb-4 tracking-tight leading-tight max-w-[800px]">
          {t("titleStart")}<span className="text-blue-600">{t("titleHighlight")}</span>{t("titleEnd")}
        </motion.h2>
        <motion.p variants={fiu} className="text-base sm:text-lg text-[#555555] max-w-[800px] leading-relaxed mb-10 lg:mb-16">
          {t("description")}
        </motion.p>

        {/* Cards Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 text-start">
          {/* Card 1: Real-Time Analytics */}
          <FeatureCard image="/features/orders.svg" title={t("cards.analytics.title")} description={t("cards.analytics.description")} />

          {/* Card 2: White Label */}
          <FeatureCard title={t("cards.whiteLabel.title")} description={t("cards.whiteLabel.description")}>
            <div className="w-full bg-white rounded-md border border-gray-100/90 flex flex-col items-center justify-center overflow-hidden gap-4">
              <Image src="/features/white-label.svg" alt="White-Label" width={596} height={79} className="w-full h-auto object-contain" />
              <Image src="/features/white-label.svg" alt="" width={596} height={79} className="w-full h-auto object-contain" />
              <Image src="/features/white-label.svg" alt="" width={596} height={79} className="w-full h-auto object-contain opacity-50" />
            </div>
          </FeatureCard>

          {/* Card 3: Performance Monitor */}
          <FeatureCard title={t("cards.performance.title")} description={t("cards.performance.description")}>
            <PerformanceCard />
          </FeatureCard>

          {/* Card 4: Global Coverage */}
          <FeatureCard title={t("cards.coverage.title")} description={t("cards.coverage.description")}>
            <CoverageCard />
          </FeatureCard>
        </div>
      </motion.div>
    </Section>
  );
}
