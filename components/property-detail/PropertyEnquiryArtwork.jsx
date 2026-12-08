import styles from "./PropertyPageFloatingContact.module.css";

export default function PropertyEnquiryArtwork({ inline = false, compact = false }) {
  const className = [
    styles.imEnqHero,
    inline && styles.imEnqHeroInline,
    compact && styles.imEnqHeroCompact,
  ].filter(Boolean).join(" ");

  return (
    <picture className={className}>
      {!inline && (
        <source
          media="(width > 768px)"
          srcSet="/guruCollection/guru-enquiry-portrait-480.webp?v=face 480w, /guruCollection/guru-enquiry-portrait-960.webp?v=face 960w"
          sizes="(max-width: 904px) 45vw, 400px"
        />
      )}
      <img
        src="/guruCollection/guru-enquiry-mobile-480.webp?v=peek2"
        srcSet="/guruCollection/guru-enquiry-mobile-480.webp?v=peek2 480w, /guruCollection/guru-enquiry-mobile-960.webp?v=peek2 960w"
        sizes={compact ? "172px" : "(max-width: 480px) calc(100vw - 56px), 420px"}
        alt="Guru Randhawa, Inframantra brand ambassador"
        loading={inline ? "lazy" : undefined}
        width={960}
        height={480}
      />
    </picture>
  );
}
