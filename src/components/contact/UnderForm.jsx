"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
export default function UnderForm() {
  const t = useTranslations("Contact");
  return (
    <div className="under-form">
      <h2>{t("underForm.title")}</h2>
      <p>{t("underForm.description")}</p>
      <div  className="inline-flex items-center justify-center gap-2 hover:opacity-80 transition-opacity">
        <span className="get-started-txt bg-gradient-to-r from-[#005dff] to-[#5f5ca4] bg-clip-text text-transparent">
          {t("underForm.button")}
        </span>
    
      </div>
    </div>
  );
}
