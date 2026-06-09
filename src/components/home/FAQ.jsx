"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Accordion } from "@/components/ui/accordion";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import FAQItem from "./FAQItem";
import { useMotionVariants } from "@/components/shared/useMotionVariants";

const QUESTIONS = ["q1", "q2", "q3", "q4"];

export default function FAQ({ contactHref = "/contactUs" }) {
  const t = useTranslations("FAQ");
  const { fiu, sc, scrollProps, isMobile } = useMotionVariants();

  // Accordion side has a different motion shape (slide-from-right). On mobile
  // we still want it static — skip the whileInView entirely.
  const accordionProps = isMobile
    ? { initial:true }
    : {
        initial: { opacity: 0, x: 30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.8, ease: "easeOut" },
      };

  return (
    <section id="faq" className="w-full flex flex-col items-center lg:py-20 py-6 px-4 overflow-x-clip scroll-mt-28">
      <div className="w-full max-w-[1280px] flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
        {/* Left side — title + CTA */}
        <motion.div
          {...scrollProps}
          variants={sc}
          className="flex-1 flex flex-col items-start lg:max-w-[450px]"
        >
          {/* Badge */}
          <div className="rounded-full border border-[#E2E8F0] shadow-sm bg-white inline-flex py-2.5 px-3.5 items-center gap-1.5 mb-8">
            <img src="/how/circle.svg" alt="" width={12} height={12} className="w-3 h-3" />
            <span className="text-[#3B82F6] text-sm font-medium tracking-wide">{t("badge")}</span>
          </div>

          <motion.h2
            variants={fiu}
            className="text-2xl sm:text-[32px] font-semibold text-black mb-6"
          >
            {t("title")}
          </motion.h2>
          <motion.p
            variants={fiu}
            className="text-lg sm:text-xl text-[#646575] font-normal mb-10"
          >
            {t("description")}
          </motion.p>

          <motion.div variants={fiu}>
            <Link href={contactHref} className="inline-flex items-center gap-2.5 px-8 py-3.5 text-white font-semibold transition-all hover:opacity-90 active:scale-95 shadow-md rounded-full border border-[#EFF0F5] bg-gradient-to-r from-[#005DFF] to-[#5F5CA4]">
              {t("contactUs")}
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right side — accordion */}
        <motion.div
          {...accordionProps}
          className="flex-1 w-full"
        >
          <Accordion
            type="single"
            collapsible
            defaultValue="q1"
            className="w-full space-y-8"
          >
            {QUESTIONS.map((qKey) => (
              <FAQItem
                key={qKey}
                qKey={qKey}
                question={t(`questions.${qKey}.question`)}
                answer={t(`questions.${qKey}.answer`)}
              />
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
