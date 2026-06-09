"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Floating category labels that orbit the B2B hero section.
 * Data-driven to avoid repetitive JSX.
 */
const LABELS = [
  { icon: "/hero/country.svg", text: "200+ Countries", bg: "#DBECF5", color: "#0284C7", cursor: "/hero/country-cursor.svg", cursorPos: "absolute -bottom-4 right-8", pos: "left-[2%] lg:left-[5%] top-[60px] lg:top-[100px]", rotation: { from: -15, to: -8 }, x: -30, delay: 0.6 },
  { icon: "/hero/dashbaord.svg", text: "Dashboard", bg: "#E8E6F7", color: "#8E79FF", cursor: "/hero/dashbaord-cursor.svg", cursorPos: "absolute -top-4 right-4", pos: "left-[5%] lg:left-[10%] top-[340px] lg:top-[380px]", rotation: { from: 40, to: 12 }, x: -40, delay: 0.8 },
  { icon: "/hero/api.svg", text: "REST API", bg: "#F5ECD9", color: "#FFB21E", cursor: "/hero/api-cursor.svg", cursorPos: "absolute -bottom-4 left-6", pos: "right-[2%] lg:right-[6%] top-[80px] lg:top-[120px]", rotation: { from: 15, to: 10 }, x: 30, delay: 0.7 },
  { icon: "/hero/tag.svg", text: "White-Label", bg: "#F0E3E2", color: "#F3785D", cursor: "/hero/tag-cursor.svg", cursorPos: "absolute -top-4 left-4", pos: "right-[4%] lg:right-[9%] top-[360px] lg:top-[370px]", rotation: { from: -40, to: -12 }, x: 40, delay: 0.9 },
];

export default function HeroFloatingLabels() {
  return (
    <>
      {LABELS.map((l) => (
        <motion.div
          key={l.text}
          initial={{ opacity: 0, x: l.x, rotate: l.rotation.from }}
          animate={{ opacity: 1, x: 0, rotate: l.rotation.to }}
          transition={{ delay: l.delay, duration: 0.8 }}
          className={`absolute ${l.pos} z-20 hidden md:block`}
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/50 shadow-sm relative" style={{ background: l.bg }}>
            <Image src={l.icon} alt="" width={24} height={24} aria-hidden />
            <span className="text-sm font-bold" style={{ color: l.color }}>{l.text}</span>
            <Image src={l.cursor} alt="" width={20} height={20} className={l.cursorPos} aria-hidden />
          </div>
        </motion.div>
      ))}
    </>
  );
}
