"use client";

import { useEffect, useState } from "react";
import {
  fadeInUp,
  staggerContainer,
  scaleIn,
  staticVariant,
  staticContainer,
} from "./animations";

/**
 * الحل الجذري النهائي:
 *
 * السبب الحقيقي للـ FOUC:
 * framer-motion عند التعامل مع initial="hidden" على السيرفر (SSR)
 * يحقن style="opacity:0; transform:translateY(20px)" مباشرة في الـ HTML.
 * المتصفح يعرض هذا الـ HTML المخفي، ثم بعد تحميل الـ JS يُنفذ الـ Hydration
 * ويُعيد الرسم - فتحصل الرمشة البيضاء (White Flash / FOUC).
 *
 * الحل:
 * 1. السيرفر والكلاينت في أول رندر يشتركان في نفس الحالة: animate="visible"
 *    مع staticVariant (opacity:1, transform:none) - لا يوجد إخفاء.
 * 2. useEffect يعمل فقط بعد انتهاء الـ Hydration.
 * 3. على الديسكتوب بعد الـ Hydration: الأنيميشن يُفعَّل.
 * 4. على الموبايل: العناصر ظاهرة دائماً وثابتة - لا jank ولا flicker.
 */
export function useMotionVariants() {
  // false: تطابق مع السيرفر تماماً في الرندر الأول
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    setMounted(true);

    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isStatic = !mounted || isMobile;

  const scrollProps = isStatic
    ? { initial: false }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, margin: "-100px" },
      };

  return {
    fiu: isStatic ? staticVariant : fadeInUp,
    sc: isStatic ? staticContainer : staggerContainer,
    si: isStatic ? staticVariant : scaleIn,
    scrollProps,
    isMobile: isStatic,
  };
}