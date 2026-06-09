"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import styles from "./Footer.module.css";
import { DisabledSocial, SocialLink } from "./FooterWidgets";

export default function Footer() {
  const tNav = useTranslations("Navigation");
  const tFooter = useTranslations("Footer");
  const pathname = usePathname();

  /* Hide footer on auth pages */
  if (pathname.startsWith("/auth/")) return null;

  return (
    <footer className={styles.footer}>
      {/* Background shapes */}
      <Image src="/footer/circle.svg" alt="" width={300} height={300} className={styles.circleTopRight} />
      <Image src="/footer/circle1.svg" alt="" width={300} height={300} className={styles.circleBottomLeft} />

      {/* Navigation links */}
      <div className={styles.links}>
        <Link href="/#home" className={styles.link}>{tNav("home")}</Link>
        <Link href="/#how-it-works" className={styles.link}>{tNav("howItWorks")}</Link>
        <Link href="/#features" className={styles.link}>{tNav("features")}</Link>
        <Link href="/#testimonials" className={styles.link}>{tNav("testimonials")}</Link>
        <Link href="/#faq" className={styles.link}>{tNav("faq")}</Link>
        <Link href="/business" className={styles.businessLink}>
          {tNav("forBusiness")}
          <ChevronRight className={`${styles.businessIcon} rtl:rotate-180`} />
        </Link>
      </div>


      {/* Social icons */}
      <div className={styles.socials}>
        <SocialLink href="https://www.facebook.com/HiNet.eSIM" src="/footer/facebook.svg" alt="Facebook" />
        <SocialLink href="https://www.instagram.com/hinet.esim" src="/footer/insta.svg" alt="Instagram" />
        <SocialLink href="https://www.linkedin.com/company/hinet-esim" src="/footer/linkedin.svg" alt="LinkedIn" />
      </div>

      <div className={styles.brand}>HiNet</div>

      {/* Brand + legal */}
      <div className={styles.bottomBar}>
        <span>{tFooter("rights")}</span>
        <Link href="/legal" className={styles.link} style={{ fontSize: "12px" }}>{tFooter("privacy")}</Link>
      </div>
    </footer>
  );
}
