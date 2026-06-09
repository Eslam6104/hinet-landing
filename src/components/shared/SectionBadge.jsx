import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "./animations";

/**
 * Reusable pill-shaped section badge used across Hero, HowItWorks, Why, FAQ, About.
 * @param {string} label — badge text (from translations)
 */
export default function SectionBadge({ label }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="rounded-full border border-[#E2E8F0] shadow-sm mb-8 bg-white flex py-2.5 px-3.5 justify-center items-center gap-1.5"
    >
      <Image src="/how/circle.svg" alt="" width={12} height={12} className="w-3 h-3" aria-hidden />
      <span className="text-[#3B82F6] text-sm font-medium tracking-wide">{label}</span>
    </motion.div>
  );
}
