import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/shared/animations";

/**
 * Single feature card — image on top, title + description below.
 * @param {string} image — path to the feature image
 * @param {string} title — feature title
 * @param {string} description — feature description
 * @param {React.ReactNode} [children] — custom card content (overrides image)
 */
export default function FeatureCard({ image, title, description, children }) {
  return (
    <motion.div variants={fadeInUp} className="rounded-md bg-white flex flex-col gap-4 sm:gap-6 h-full">
      {children ? (
        <div className="w-full flex flex-col gap-4">{children}</div>
      ) : (
        <div className="w-full bg-white rounded-md border border-gray-100/90 flex flex-col items-center justify-center overflow-hidden">
          <Image src={image} alt={title} width={596} height={250} className="w-full h-auto object-cover" />
        </div>
      )}
      <div className="flex flex-col gap-2 p-2 mt-auto">
        <h3 className="text-lg sm:text-xl font-bold text-[#060B13]">{title}</h3>
        <p className="text-[#555555] text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
