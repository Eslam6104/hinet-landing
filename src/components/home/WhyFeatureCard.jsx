import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/shared/animations";

/**
 * Single feature card inside the 2×2 "Why Choose HiNet" grid.
 * @param {string} icon — SVG icon path
 * @param {string} iconBg — background color class for the icon container
 * @param {string} title — feature title
 * @param {string} description — feature description
 */
export default function WhyFeatureCard({ icon, iconBg, title, description }) {
  return (
    <motion.div variants={fadeInUp} className="flex flex-col items-start gap-4 md:gap-5 w-full max-w-[272px]">
      <div className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl md:rounded-2xl ${iconBg}`}>
        <Image src={icon} alt="" width={24} height={24} className="w-5 h-5 md:w-6 md:h-6" aria-hidden />
      </div>
      <div className="flex flex-col gap-1.5 md:gap-2 text-start">
        <h3 className="text-sm md:text-xl font-bold text-[#060B13] leading-tight">{title}</h3>
        <p className="text-[#555555] text-[13px] md:text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
