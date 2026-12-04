import React, { useEffect, useRef, useState } from "react";
import styles from "./ImageGallerySection.module.css";
import BrandInspirationSection from "../home/campaign/BrandInspirationSection.jsx";

const AUTOPLAY_MS = 3600;

/* Real moments at Inframantra, shown as an interactive expanding-panel gallery
   alongside the #RealEstateKeRealExperts video and advisory cards stacked vertically. */
const itemData = [
  { img: `/gallery/img2514.webp`, caption: "Celebrating Our Milestones" },
  { img: `/gallery/img5639.webp`, caption: "Times of India Award" },
  { img: `/gallery/a1.webp`, caption: "TOI Channel Partner of the Year" },
  { img: `/gallery/a2.webp`, caption: "Honoured for Performance" },
  { img: `/gallery/a3.webp`, caption: "Recognised as The Champions" },
  { img: `/gallery/brand.webp`, caption: "Celebrating Our Brand Ambassador" },
];

const ImageGallerySection = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  // Gentle auto-play so the gallery is alive on load and on touch devices.
  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % itemData.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  // Reveal panels with a staggered entrance once the section scrolls into view.
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setInView(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const ob = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          ob.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.igGallery} ${inView ? styles.in : ""}`}>
      <span className={styles.igGlowA} aria-hidden="true" />
      <span className={styles.igGlowB} aria-hidden="true" />

      <div className={styles.igInner}>
        {/* Top Header: Moments & Milestones | Frames of Excellence */}
        <div className={styles.igHeader}>
          <div className={styles.igHeaderLeft}>
            <span className={styles.igEyebrow}>
              <span className={styles.igEyebrowDot} />
              Moments &amp; Milestones
            </span>
            <h2 className={styles.igTitle}>
              <span>#RealEstateKeRealExperts</span> Inspiration
            </h2>
          </div>

        </div>

        {/* 2-Column Body:
            Left Column: Stacked Cards (Card 1: Culture/Events/Reviews/Hosting on top, Card 2: Guru Randhawa below)
            Right Column: Interactive Expanding Accordion Gallery */}
        <div className={styles.igBodyGrid}>
          {/* Left Column: Stacked Cards in place of the circled text */}
          <div className={styles.igCardsStackCol}>
            <BrandInspirationSection embedded={true} />
          </div>

          {/* Right Column: Expanding Accordion Gallery */}
          <div className={styles.igGalleryCol}>
            <div
              className={`${styles.igAccordion} ${paused ? styles.paused : ""}`}
              onMouseLeave={() => setPaused(false)}
            >
              {itemData.map((it, i) => (
                <figure
                  key={i}
                  className={`${styles.igPanel} ${i === active ? styles.active : ""}`}
                  style={{ animationDelay: `${0.12 + i * 0.09}s` }}
                  onMouseEnter={() => {
                    setActive(i);
                    setPaused(true);
                  }}
                  onClick={() => setActive(i)}
                >
                  <img
                    src={it.img}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={styles.igPanelBg}
                  />
                  <img src={it.img} alt={it.caption} loading="lazy" className={styles.igPanelImg} />
                  <span className={styles.igScrim} aria-hidden="true" />
                  <span className={styles.igShine} aria-hidden="true" />
                  <span className={styles.igRing} aria-hidden="true" />

                  <span className={styles.igVLabel} aria-hidden="true">
                    <span>{it.caption}</span>
                  </span>

                  <figcaption className={styles.igLabel}>
                    <span className={styles.igIndex}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.igLabelText}>{it.caption}</span>
                  </figcaption>

                  {i === active && (
                    <span key={active} className={styles.igProgress} aria-hidden="true" />
                  )}
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallerySection;
