"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Floating stat cards that orbit the hero phone mockup.
 * Hidden on mobile to prevent loading heavy SVGs (tower.svg = 1.2MB) on iPhone.
 * Visible on sm (640px) and above.
 */
export default function HeroFloatingCards() {
  return (
    <>
      {/* Left side cards — hidden on mobile */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="hidden sm:block absolute sm:left-[calc(50%-250px)] lg:left-[calc(50%-450px)] sm:top-[0%] lg:top-[12%] sm:w-[150px] lg:w-auto animate-float z-20 transform-gpu will-change-transform backface-hidden"
      >
        <Image src="/hero/stats.svg" alt="Stats" width={240} height={100} className="w-full h-auto drop-shadow-xl" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="hidden sm:block absolute sm:left-[calc(50%-280px)] lg:left-[calc(50%-480px)] sm:bottom-[20%] lg:bottom-[25%] sm:w-[180px] lg:w-auto animate-float-delayed z-20 transform-gpu will-change-transform backface-hidden"
      >
        <Image src="/hero/tower.svg" alt="Tower" width={260} height={260} className="w-full h-auto drop-shadow-xl" />
      </motion.div>

      {/* Right side cards — hidden on mobile */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:block absolute sm:right-[calc(50%-250px)] lg:right-[calc(50%-450px)] sm:top-[0%] lg:top-[12%] sm:w-[150px] lg:w-auto animate-float z-20 transform-gpu will-change-transform backface-hidden"
      >
        <Image src="/hero/countries.svg" alt="Countries" width={260} height={100} className="w-full h-auto drop-shadow-xl" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="hidden sm:block absolute sm:right-[calc(50%-280px)] lg:right-[calc(50%-480px)] sm:bottom-[20%] lg:bottom-[25%] sm:w-[180px] lg:w-auto animate-float-delayed z-20 transform-gpu will-change-transform backface-hidden"
      >
        <Image src="/hero/top-country.svg" alt="Top Country" width={300} height={140} className="w-full h-auto drop-shadow-xl" />
      </motion.div>
    </>
  );
}
