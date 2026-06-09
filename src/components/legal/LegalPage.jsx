"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

const tabVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

function Section({ section }) {
  return (
    <div className="mb-8 last:mb-0">
      <h2 className="text-lg font-bold text-[#0F172A] mb-3 leading-snug">
        {section.title}
      </h2>
      {section.content && (
        <p className="text-[#475569] leading-[1.85] text-base whitespace-pre-line">
          {section.content}
        </p>
      )}
      {section.items && (
        <ul className="space-y-2 mt-2">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[#475569] text-base leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2563EB] flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function LegalPage() {
  const t = useTranslations("Legal");
  const [active, setActive] = useState("terms");

  const termsData = t.raw("termsData");
  const privacyData = t.raw("privacyData");

  const sections = active === "terms" ? termsData : privacyData;

  const tabs = [
    { id: "terms", label: t("btnTerms") },
    { id: "privacy", label: t("btnPrivacy") }
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-24 pb-20 px-4">
      {/* Page header */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3">
          {active === "terms" ? t("titleTerms") : t("titlePrivacy")}
        </h1>
        <p className="text-[#64748B] text-base">
          {active === "terms" ? t("descTerms") : t("descPrivacy")}
        </p>
      </div>

      {/* Tab switcher — Native RTL friendly using inset-0 */}
      <div className="flex justify-center mb-10">
        <div className="relative grid grid-cols-2 items-center bg-white border border-[#E2E8F0] rounded-full p-1.5 shadow-sm gap-1 w-full max-w-sm sm:max-w-md">
          {tabs.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`relative flex items-center justify-center py-3 px-2 text-sm sm:text-base font-semibold rounded-full transition-colors duration-300 outline-none whitespace-nowrap ${
                  isActive ? "text-white" : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="legalTabBg"
                    className="absolute inset-0 bg-[#2563EB] rounded-full shadow-sm"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content card */}
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-10"
          >
            {sections.map((section, i) => (
              <div key={i}>
                <Section section={section} />
                {i < sections.length - 1 && (
                  <hr className="border-[#F1F5F9] mb-8" />
                )}
              </div>
            ))}

            {/* Contact CTA */}
            <div className="mt-10 p-5 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[#1E40AF] font-semibold text-sm text-center sm:text-start">
                {t("questions")}
              </p>
              <a
                href="mailto:support@hinet.sa"
                className="flex-shrink-0 px-5 py-2.5 bg-[#2563EB] text-white text-sm font-bold rounded-full hover:bg-[#1D4ED8] transition-colors"
              >
                support@hinet.sa
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
