import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import clsx from "clsx";
import { useEffect, useState } from "react";

export default function NavMenu() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState("");

  const normalizedPath =
    pathname === "" ? "/" : pathname;

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash);

    updateHash();
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const isHomePage = normalizedPath === "/";

  const navLinks = [
    {
      href: "/#home",
      label: t("home"),
      active: isHomePage && (currentHash === "" || currentHash === "#home"),
    },
    {
      href: "/#how-it-works",
      label: t("howItWorks"),
      active: isHomePage && currentHash === "#how-it-works",
    },
    {
      href: "/#features",
      label: t("features"),
      active: isHomePage && currentHash === "#features",
    },
    {
      href: "/#testimonials",
      label: t("testimonials"),
      active: isHomePage && currentHash === "#testimonials",
    },
    {
      href: "/#faq",
      label: t("faq"),
      active: isHomePage && currentHash === "#faq",
    },
  ];

  return (
    <nav className="flex items-center gap-2">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={clsx(
            "rounded-[100px] px-[20px] py-[12px] text-[15px] font-medium transition-all duration-300 ease-out",
            link.active
              ? "bg-[#F4F6F9] text-[#1C5F9C]"
              : "text-[#4B5563] hover:bg-[#F4F6F9] hover:text-[#1C5F9C]"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

