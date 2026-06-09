"use client";

import Image from "next/image";

/**
 * Reusable testimonial card
 */
export default function TestimonialCard({ quote, name, role, avatar, featured = false }) {
  if (featured) {
    return (
      <div className="bg-white rounded-2xl    p-6 flex-shrink-0 flex flex-col lg:flex-row items-center gap-5 lg:gap-7 transition-all duration-500 w-[280px] sm:w-[320px] lg:w-[650px] max-w-full">
        {/* Person photo - Hidden on mobile, shown on desktop */}
        <div className="hidden lg:block flex-shrink-0">
          <Image
            src={avatar}
            alt={name}
            width={200}
            height={250}
            className="rounded-lg object-cover w-[200px] h-[250px]"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-start gap-4 lg:max-w-xs w-full">
          <div className="w-full flex justify-start">
            <Image src="/about/quote.svg" alt="" width={32} height={32} className="w-6 h-6 lg:w-8 lg:h-8 opacity-50 flex-shrink-0" aria-hidden />
          </div>
          <p className="text-[14px] lg:text-lg font-medium text-[#555] leading-relaxed text-start whitespace-normal break-words w-full">
            &ldquo;{quote}&rdquo;
          </p>
          
          {/* Avatar and info */}
          <div className="flex items-center gap-3 w-full mt-auto pt-2">
            <Image src={avatar} alt={name} width={40} height={40} className="w-10 h-10 rounded-full object-cover lg:hidden flex-shrink-0" />
            <div className="flex flex-col items-start">
              <span className="text-[14px] lg:text-base font-medium text-black leading-5">{name}</span>
              <span className="text-[12px] lg:text-sm font-light text-[#555] leading-5">{role}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Compact side card ─── */
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex-shrink-0 flex flex-col justify-start items-start gap-4 w-[280px] sm:w-[300px] lg:w-[336px] h-[178px] transition-all duration-500 max-w-full">
      <div className="w-full flex justify-start">
        <Image src="/about/quote.svg" alt="" width={20} height={20} className="w-5 h-5 opacity-50 flex-shrink-0" aria-hidden />
      </div>

      <p className="text-[13px] lg:text-sm font-medium text-[#555] leading-relaxed text-start whitespace-normal break-words w-full line-clamp-2 overflow-hidden">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="flex items-center gap-3 w-full mt-auto pt-2">
        <Image src={avatar} alt={name} width={40} height={40} className="w-9 h-9 lg:w-10 lg:h-10 rounded-full object-cover flex-shrink-0" />
        <div className="flex flex-col items-start">
          <span className="text-[13px] lg:text-sm font-medium text-black leading-[18px]">{name}</span>
          <span className="text-[11px] lg:text-xs font-light text-[#555] leading-[18px]">{role}</span>
        </div>
      </div>
    </div>
  );
}
