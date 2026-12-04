import styles from "./BrandingBanner.module.css";

export default function BrandingBanner({ className, compact = false }) {
  const banner = (
    <picture className={compact ? styles.compactBanner : className}>
      <source media="(max-width: 767px)" srcSet="/banner/banner-750x436.webp" width="750" height="436" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/banner/banner-2000x436.webp"
        alt="Inframantra. Real value. Expert guidance. Zero brokerage."
        className={className}
        width="2000"
        height="436"
        fetchpriority={compact ? undefined : "high"}
      />
    </picture>
  );

  return compact ? (
    <aside className={styles.articleAd} aria-label="Advertisement">
      <span className={styles.adLabel} aria-hidden="true">Advertisement</span>
      {banner}
    </aside>
  ) : banner;
}
