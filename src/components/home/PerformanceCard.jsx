"use client";
import Image from "next/image";
/**
 * "Performance Monitor" card content — two stat boxes stacked.
 * Extracted from Features.jsx to keep it under 100 lines.
 */
export default function PerformanceCard() {
  return (
    <>
      <div className="w-full rounded-xl border border-gray-200/70 p-5 sm:p-6 flex flex-col relative shadow-sm">
        <div className="absolute top-5 sm:top-6 end-5 sm:end-6 w-9 h-9">
          <Image src="/features/arrows.svg" alt="" width={24} height={24} className="w-full h-full object-contain" aria-hidden />
        </div>
        <h4 className="text-[#333333] text-[15px] sm:text-[17px] mb-4">Total API Requests</h4>
        <div className="text-[#1062FE] text-[32px] sm:text-[46px] font-bold tracking-tight leading-none mb-3">15,647</div>
        <p className="text-[#888888] text-[13px] sm:text-sm">Monitor incoming API traffic with accuracy</p>
      </div>

      <div className="w-full rounded-xl border border-gray-200/70 p-5 sm:p-6 flex flex-col relative shadow-sm">
        <div className="absolute top-5 sm:top-6 end-5 sm:end-6 w-9 h-9">
          <Image src="/features/tick.svg" alt="" width={36} height={36} className="w-full h-full object-contain" aria-hidden />
        </div>
        <h4 className="text-[#333333] text-[15px] sm:text-[17px] mb-4">Successful Orders</h4>
        <div className="text-[#1062FE] text-[32px] sm:text-[46px] font-bold tracking-tight leading-none">12,483</div>
      </div>
    </>
  );
}
