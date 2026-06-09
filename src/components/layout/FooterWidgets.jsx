import Image from "next/image";
import { Apple, Play } from "lucide-react";
import styles from "./Footer.module.css";

/**
 * Disabled social icon — rendered as a span until we have real handles.
 */
export function DisabledSocial({ src, alt }) {
  return (
    <span className={styles.socialDisabled} aria-label={`${alt} (coming soon)`} title="Coming soon">
      <Image src={src} alt={alt} width={24} height={24} className={styles.socialIcon} />
    </span>
  );
}

/**
 * Active social link — rendered as a regular anchor link.
 */
export function SocialLink({ href, src, alt }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label={alt}>
      <Image src={src} alt={alt} width={28} height={28} className={styles.socialLinkIcon} />
    </a>
  );
}

/**
 * App-store badge — opens the store in a new tab when `href` is provided.
 */
export function StoreBadge({ icon: Icon, label, sub, href }) {
  const content = (
    <>
      <Icon className={styles.storeIcon} aria-hidden="true" />
      <span className={styles.storeText}>
        <span className={styles.storeSub}>{sub}</span>
        <span className={styles.storeLabel}>{label}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles.storeBadge} aria-label={`Get HiNet on ${label}`}>
        {content}
      </a>
    );
  }

  return (
    <span className={styles.storeBadgeDisabled} aria-label={`${label} (coming soon)`} title="Coming soon">
      {content}
    </span>
  );
}
