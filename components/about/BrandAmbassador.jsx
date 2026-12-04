"use client";

import React, { useState } from "react";
import styles from "./AboutUs.module.css";
import RightSlideModal from "../property-detail/Modal.jsx";

const BrandAmbassador = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Full text content to show inside modal
  const fullText = (
    <>
      Inframantra is proud to have global music sensation{" "}
      <span className={styles.highlightName}>Guru Randhawa</span> as our Brand Ambassador. His
      dynamic personality and worldwide recognition perfectly align with our vision of innovation,
      trust, and excellence in the real estate sector.
      <br />
      <br />
      As a celebrated artist with millions of fans globally,{" "}
      <span className={styles.highlightName}>Guru Randhawa</span> brings a vibrant energy and
      credibility to our brand. His association enhances our visibility, connects us with a broader
      audience, and reinforces our commitment to delivering quality and value in every project.
      <br />
      <br />
      By partnering with <span className={styles.highlightName}>Guru Randhawa</span>, Inframantra
      not only celebrates creativity and talent but also inspires confidence among customers,
      stakeholders, and partners, positioning us as a trusted and forward-thinking leader in the
      real estate industry.
    </>
  );

  return (
    <>
      <div className={styles.aboutUsPageWrapper}>
        {/* ================= BRAND AMBASSADOR SECTION (SERVICE CARD ARCHITECTURE) ================= */}
        <section className={styles.storySectionWrapper} aria-labelledby="brand-ambassador-heading">
          <div className={styles.sectionHeader}>
            <h2 id="brand-ambassador-heading" className={styles.headingTitleStory}>
              Brand Ambassador
            </h2>
          </div>

          <article className={styles.storyCard}>
            {/* Compact Media Box (Max 320px, Height 210px) */}
            <div className={styles.storyMedia}>
              <picture>
                <source type="image/webp" srcSet="/guruCollection/guru-solo-landscape.webp" />
                <img
                  className={styles.storyImg}
                  src="/guruCollection/guru-solo-landscape.jpg"
                  alt="Guru Randhawa - Official Brand Ambassador"
                  width={640}
                  height={420}
                  loading="lazy"
                />
              </picture>
            </div>

            {/* Content Side with Tag, Title, Desc, Features & Action Button */}
            <div className={styles.storyCardContent}>
              <span className={styles.storyCardTag}>Global Icon • Brand Ambassador</span>
              <h3 className={styles.storyCardTitle}>Guru Randhawa</h3>
              <p className={styles.storyCardDesc}>
                Inframantra is proud to have global music sensation{" "}
                <span className={styles.highlightName}>Guru Randhawa</span> as our Brand Ambassador.
                His dynamic personality, worldwide recognition, and creative drive perfectly align
                with our vision of innovation, trust, and excellence in the real estate sector.
              </p>

              <ul className={styles.storyFeatureList}>
                <li className={styles.storyFeatureItem}>
                  <span className={styles.storyFeatureCheck}>✔</span>
                  <span>Celebrated global artist inspiring vibrant energy, youth culture, and credibility</span>
                </li>
                <li className={styles.storyFeatureItem}>
                  <span className={styles.storyFeatureCheck}>✔</span>
                  <span>Inspiring confidence, transparency, and trust among homebuyers and investors</span>
                </li>
              </ul>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "12px" }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className={styles.storyActionBtn}
                  aria-label="Read full bio"
                >
                  Read Full Bio →
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className={styles.storyActionBtn}
                  style={{
                    background: "linear-gradient(135deg, #e7b554 0%, #c49332 100%)",
                    color: "#0b0e14",
                    border: "none",
                    fontWeight: 700,
                  }}
                  aria-label="Watch Guru Randhawa Reveal Video"
                >
                  ▶ Watch Brand Film
                </button>
              </div>
            </div>
          </article>
        </section>
      </div>

      {/* Modal showing full text and brand reveal video */}
      <RightSlideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Our Brand Ambassador"
        name="about us page"
      >
        <p className={styles.storyText}>{fullText}</p>
        {isModalOpen && (
          <div
            style={{
              marginTop: "24px",
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: "12px",
              overflow: "hidden",
              background: "#000000",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
            }}
          >
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube-nocookie.com/embed/zEBrU6GEZdk?autoplay=1&rel=0&modestbranding=1"
              title="BIG REVEAL | Guru Randhawa x InfraMantra"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ border: "none", display: "block" }}
            />
          </div>
        )}
      </RightSlideModal>
    </>
  );
};

export default BrandAmbassador;
