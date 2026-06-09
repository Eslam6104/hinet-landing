"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Logo from "@/components/common/Logo";
import SwitchLang from "@/components/SwitchLang";

export default function MobileNav() {
  const t = useTranslations("Navigation");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "clip";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: "/#home", label: t("home") },
    { href: "/#how-it-works", label: t("howItWorks") },
    { href: "/#features", label: t("features") },
    { href: "/#testimonials", label: t("testimonials") },
    { href: "/#faq", label: t("faq") },
  ];

  return (
    <>
      {/* Hamburger button */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden relative z-[9999] text-[#1F2937]"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <img src="/header/menu.svg" alt="" width={35} height={35} className="w-[35px] h-[35px]" />
        )}
      </Button>

      {/* Sheet Content */}
      <div 
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}
      >
        <div 
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} 
          onClick={() => setIsOpen(false)} 
        />
        
        <div 
          className={`absolute inset-y-0 right-0 w-[280px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex flex-col h-full bg-white">
            <div className="p-6 border-b border-[#DEE5ED] flex items-center justify-between">
              <Logo width={45} height={45} />
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="h-6 w-6" />
              </Button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-6 px-6">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="px-4 py-3 rounded-xl text-lg font-medium text-[#4B5563] hover:text-[#1C5F9C] hover:bg-[#F8FAFC] transition-all" onClick={() => setIsOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* الجزء اللي كان ناقص: إضافة اللغة والترجمة */}
              <div className="mt-8 pt-6 border-t border-[#DEE5ED] flex items-center justify-between px-4">
                <span className="text-base text-[#4B5563] font-medium">{t("switchLanguage")}</span>
                <SwitchLang />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}