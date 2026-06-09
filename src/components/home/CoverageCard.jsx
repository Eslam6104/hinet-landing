"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * "Global Coverage" country list card — shows top countries with flags.
 * Extracted from Features.jsx to keep it under 100 lines.
 */
const COUNTRIES = [
  { name: "Saudi Arabia", flag: "/features/sa.svg", count: "4,280" },
  { name: "United Arab Emirates", flag: "/features/uae.svg", count: "1,520" },
  { name: "United Kingdom", flag: "/features/en.svg", count: "1,740" },
  { name: "Germany", flag: null, count: "2,890" },
];

export default function CoverageCard() {
  return (
    <div className="w-full bg-white rounded-xl border border-gray-200/70 flex flex-col shadow-sm pt-3 px-3 pb-2 relative overflow-hidden">
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100/80">
        <h4 className="text-base sm:text-lg font-bold text-[#060B13]">Top Countries</h4>
        <span className="text-[#3C57DA] text-[15px] sm:text-base font-medium">200+ countries</span>
      </div>

      <div className="flex flex-col relative">
        {COUNTRIES.map((c, i) => (
          <div key={c.name} className={`flex justify-between items-center py-3 sm:py-4 ${i < COUNTRIES.length - 1 ? "border-b border-gray-100/80" : ""}`}>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-7 h-5 rounded-[3px] overflow-hidden flex items-center justify-center">
                {c.flag ? (
                  <Image src={c.flag} alt={c.name} width={24} height={24} className="w-full h-full object-contain" />
                ) : (
                  /* Germany — CSS flag */
                  <div className="w-full h-full flex flex-col"><div className="flex-1 bg-black" /><div className="flex-1 bg-red-600" /><div className="flex-1 bg-yellow-400" /></div>
                )}
              </div>
              <span className="text-[#060B13] font-semibold text-sm sm:text-base">{c.name}</span>
            </div>
            <span className="text-[#060B13] font-bold text-sm sm:text-[17px]">{c.count}</span>
          </div>
        ))}

        {/* Faded USA row */}
        <div className="flex justify-between items-center py-4 opacity-20">
          <div className="flex items-center gap-4">
            <div className="w-7 h-5 bg-gray-200 rounded-[3px] flex items-center justify-center"><span className="text-[10px] text-gray-500">US</span></div>
            <span className="text-[#060B13] font-semibold text-sm sm:text-base">United States</span>
          </div>
          <span className="text-[#060B13] font-bold text-sm sm:text-[17px]">1,740</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent/10 z-10 pointer-events-none" />
      </div>
    </div>
  );
}
