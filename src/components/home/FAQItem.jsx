import Image from "next/image";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

/**
 * Single FAQ accordion row with custom plus/x toggle icon.
 * @param {string} qKey — question key (e.g. "q1")
 * @param {string} question — question text
 * @param {string} answer — answer text
 */
export default function FAQItem({ qKey, question, answer }) {
  return (
    <AccordionItem
      value={qKey}
      className="group border-b border-[#E2E8F0] py-6 sm:py-8 w-full transition-all duration-300"
    >
      <AccordionTrigger className="hover:no-underline py-0 w-full [&>svg]:hidden">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex-shrink-0">
              <Image src="/faq/messege.svg" alt="" width={24} height={24} className="w-6 h-6 object-contain" aria-hidden />
            </div>
            <h3 className="transition-colors text-start text-sm sm:text-xl font-semibold text-[#111113]">
              {question}
            </h3>
          </div>

          {/* Toggle icon */}
          <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 flex items-center justify-center rounded-full text-white transition-all shadow-sm overflow-hidden ms-4 bg-gradient-to-br from-[#005DFF] to-[#4D74FF]">
            <div className="group-data-[state=open]:hidden">
              <Image src="/faq/plus.svg" alt="" width={20} height={20} className="w-3.5 h-3.5 sm:w-5 sm:h-5 brightness-0 invert" aria-hidden />
            </div>
            <div className="hidden group-data-[state=open]:block">
              <Image src="/faq/x.svg" alt="" width={20} height={20} className="w-5 h-5 brightness-0 invert" aria-hidden />
            </div>
          </div>
        </div>
      </AccordionTrigger>

      <AccordionContent className="pt-4 pb-0 w-full">
        <p className="text-[13px] sm:text-base ps-0 sm:ps-10 text-[#646575] font-normal leading-[150%] tracking-[-0.096px]">
          {answer}
        </p>
      </AccordionContent>
    </AccordionItem>
  );
}
