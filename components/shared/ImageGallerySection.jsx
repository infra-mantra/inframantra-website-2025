import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import styles from "./ImageGallerySection.module.css";
import BrandInspirationSection from "../home/campaign/BrandInspirationSection.jsx";

/* Real moments at Inframantra, shown in a photo gallery
   alongside the #RealEstateKeRealExperts video and advisory cards stacked vertically. */
const itemData = [
  { img: `/gallery/img2514.webp`, caption: "Celebrating Our Milestones" },
  { img: `/gallery/img5639.webp`, caption: "Times of India Award" },
  { img: `/gallery/a1.webp`, caption: "TOI Channel Partner of the Year" },
  { img: `/gallery/a2.webp`, caption: "Honoured for Performance" },
  { img: `/gallery/a3.webp`, caption: "Recognised as The Champions" },
  { img: `/gallery/brand.webp`, caption: "Celebrating Our Brand Ambassador" },
];

const ImageGallerySection = ({ cultureVideos, ambassadorVideos }) => {
  const [active, setActive] = useState(0);
  const dialogRef = useRef(null);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  // Reveal the section as it scrolls into view.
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

  const current = itemData[active];
  const openGallery = (index) => {
    setActive(index);
    dialogRef.current.showModal();
  };
  const stepPhoto = (direction) =>
    setActive((index) => (index + direction + itemData.length) % itemData.length);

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

        <div className={styles.igBodyGrid}>
          <div className={styles.igCardsStackCol}>
            <BrandInspirationSection
              embedded
              cultureVideos={cultureVideos}
              ambassadorVideos={ambassadorVideos}
            />
          </div>

          <div className={styles.igGalleryCol}>
            <section className={styles.igRecognition} aria-labelledby="home-recognition-heading">
              <div className={styles.igRecognitionHeader}>
                <h3 id="home-recognition-heading">Milestones &amp; Recognition</h3>
              </div>
              <ul className={styles.igRecognitionGrid}>
                {itemData.map(({ img, caption }, index) => (
                  <li key={img}>
                    <button type="button" onClick={() => openGallery(index)} aria-haspopup="dialog">
                      <span className={styles.igWallFrame} style={{ "--ig-photo": `url("${img}")` }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt="" loading="lazy" decoding="async" />
                      </span>
                      <span className={styles.igWallCaption}>{caption}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
            <dialog ref={dialogRef} className={styles.igDialog} aria-label="Milestone photo">
              <button type="button" className={styles.igDialogClose} onClick={() => dialogRef.current.close()} aria-label="Close photo">
                <FiX aria-hidden="true" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.igDialogPhoto} src={current.img} alt={current.caption} loading="lazy" />
              <div className={styles.igDialogCaption}>
                <button type="button" onClick={() => stepPhoto(-1)} aria-label="Previous photo">
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <span aria-live="polite">{current.caption}</span>
                <button type="button" onClick={() => stepPhoto(1)} aria-label="Next photo">
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
            </dialog>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallerySection;
