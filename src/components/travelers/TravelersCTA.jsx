"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

export default function TravelersCTA() {
  const t = useTranslations("TravelersCTA");
  const { fiu, sc, scrollProps } = useMotionVariants();

  return (
    <section className="w-full flex flex-col items-center pb-14 pt-8 px-4 relative max-w-[1920px] mx-auto">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[150%] max-w-[1920px] bg-[#6E51E0]/10 blur-[40px] lg:blur-[120px] pointer-events-none hidden sm:block transform-gpu" />

      <motion.div {...scrollProps} variants={sc} className="flex flex-col items-center gap-4 lg:gap-6 text-center max-w-[900px] w-full z-10 mx-auto">
        <motion.h2 variants={fiu} className="text-2xl sm:text-4xl lg:text-[48px] leading-tight font-bold text-[#060B13] tracking-[-0.02em]">
          {t("title")}
        </motion.h2>

        <motion.p variants={fiu} className="text-base lg:text-lg font-normal leading-relaxed text-[#555555] max-w-[600px] px-4">
          {t("description")}
        </motion.p>

        {/* Store buttons */}
        <motion.div variants={fiu} className="flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-5 mt-6 lg:mt-8">
            <a href="https://play.google.com/store/apps/details?id=com.codeluminarity.hinetApp" target="_blank" rel="noopener noreferrer" className="hover:opacity-90 transition-all hover:scale-105 active:scale-95 block">
              <div className="w-[240px] sm:w-[250px] lg:w-[280px] aspect-[237/70] relative block">
                <Image src="/hero/google1.svg" alt="Google Play" fill unoptimized className="object-contain" />
              </div>
            </a>
            <a href="https://apps.apple.com/sa/app/hinet-%D9%87%D8%A7%D9%8A-%D9%86%D8%AA-esim/id6748906778" target="_blank" rel="noopener noreferrer" className="hover:opacity-90 transition-all hover:scale-105 active:scale-95 block">
              <div className="w-[240px] sm:w-[250px] lg:w-[280px] aspect-[237/70] relative block">
                <Image src="/hero/apple1.svg" alt="App Store" fill unoptimized className="object-contain" />
              </div>
            </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
