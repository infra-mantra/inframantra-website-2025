import React, { useState } from "react";
import REVIEW_VIDEOS from "../reviews/reviewVideosData.js";
import styles from "./TestimonialsBanner.module.css";
import { CUSTOMER_COUNT_LABEL } from "../../lib/siteConfig.js";

const embedFor = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

const thumbFor = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const TestimonialsBanner = ({ count = 0, onSelectCategory }) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeVideo = REVIEW_VIDEOS[activeVideoIndex] || REVIEW_VIDEOS[0];

  // Secondary videos for the collage tiles
  const secondaryVideo1 =
    REVIEW_VIDEOS[(activeVideoIndex + 1) % REVIEW_VIDEOS.length] || REVIEW_VIDEOS[1];
  const secondaryVideo2 =
    REVIEW_VIDEOS[(activeVideoIndex + 2) % REVIEW_VIDEOS.length] || REVIEW_VIDEOS[2];

  const handleSelectVideo = (videoObj) => {
    const idx = REVIEW_VIDEOS.findIndex((v) => v.id === videoObj.id);
    if (idx !== -1) {
      setActiveVideoIndex(idx);
      setIsPlaying(true);
    }
  };

  return (
    <section className={styles.tstHeroBanner}>
      {/* Left Column: Heading, Ratings & Verified Badges */}
      <div className={styles.tstHeroText}>
        <div className={styles.tstEyebrowBadge}>
          <span className={styles.tstEyebrowDot} />
          <span className={styles.tstEyebrow}>Client Voices & Experiences</span>
        </div>

        <h1 className={styles.tstHeroTitle}>
          {CUSTOMER_COUNT_LABEL} Homebuyers Rely on <span className={styles.tstAccent}>Inframantra</span>
        </h1>

        {/* Rating Row with Fractional Stars */}
        <div className={styles.tstRatingRow}>
          <div className={styles.tstStarsGroup} aria-label="4.3 out of 5 stars">
            <span className={styles.tstStarGold}>★</span>
            <span className={styles.tstStarGold}>★</span>
            <span className={styles.tstStarGold}>★</span>
            <span className={styles.tstStarGold}>★</span>
            <span className={styles.tstStarPartial}>★</span>
          </div>
          <span className={styles.tstRatingText}>
            Rated <strong>4.3</strong> by verified buyers
          </span>
        </div>

        {/* Trust Badges Strip (Google, RERA, Experience) */}
        <div className={styles.tstBadgesRow}>
          <span className={styles.tstBadgePill}>
            <span className={styles.tstGBadge}>G</span>
            <strong>4.3</strong> on Google
          </span>
          <span className={styles.tstBadgePill}>
            <strong>109+</strong> Google Reviews
          </span>
          <span className={styles.tstBadgePill}>RERA Approved</span>
          <span className={styles.tstBadgePill}>9+ Years</span>
        </div>

        <p className={styles.tstHeroSubtitle}>
          Real homebuyers share their genuine experience finding dream residences and prime
          investments with Inframantra. Watch authentic video walkthroughs and read verified reviews below.
        </p>

        {/* Action buttons */}
        <div className={styles.tstHeroActions}>
          <button
            type="button"
            className={styles.tstWatchVideoBtn}
            onClick={() => setIsPlaying(true)}
          >
            <span className={styles.tstBtnPlayIcon} aria-hidden="true">▶</span>
            Watch Featured Story
          </button>
          {onSelectCategory && (
            <button
              type="button"
              className={styles.tstExploreReviewsBtn}
              onClick={() => onSelectCategory("google")}
            >
              Read 109+ Google Reviews
            </button>
          )}
        </div>
      </div>

      {/* Right Column: Architectural Video Testimonials Collage */}
      <div className={styles.tstCollageWrapper}>
        <div className={styles.tstCollageGlow} />

        <div className={styles.tstCollageGrid}>
          {/* Main Large Video Tile */}
          <div className={styles.tstCollageMainTile}>
            {isPlaying ? (
              <div className={styles.tstMainIframeWrap}>
                <iframe
                  className={styles.tstVideoIframe}
                  src={embedFor(activeVideo.id)}
                  title={activeVideo.label}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                className={styles.tstMainPosterBtn}
                onClick={() => setIsPlaying(true)}
                aria-label={`Play featured video: ${activeVideo.label}`}
              >
                <img
                  className={styles.tstMainPosterImg}
                  src={thumbFor(activeVideo.id)}
                  alt={activeVideo.label}
                  width={420}
                  height={280}
                  loading="eager"
                />
                <div className={styles.tstMainOverlay}>
                  <span className={styles.tstPlayPulse} aria-hidden="true">
                    <span className={styles.tstPlayTriangle} />
                  </span>
                  <div className={styles.tstMainMeta}>
                    <span className={styles.tstVideoTag}>{activeVideo.caption}</span>
                    <span className={styles.tstVideoTitle}>{activeVideo.label}</span>
                  </div>
                </div>
              </button>
            )}
          </div>

          {/* Side Stack with Secondary Video Tiles */}
          <div className={styles.tstCollageSideStack}>
            {/* Secondary Video Tile 1 */}
            <button
              type="button"
              className={styles.tstSideTile}
              onClick={() => handleSelectVideo(secondaryVideo1)}
              aria-label={`Switch to video: ${secondaryVideo1.label}`}
            >
              <img
                className={styles.tstSideTileImg}
                src={thumbFor(secondaryVideo1.id)}
                alt={secondaryVideo1.label}
                width={200}
                height={130}
                loading="eager"
              />
              <div className={styles.tstSideTileOverlay}>
                <span className={styles.tstSidePlayBtn} aria-hidden="true">
                  <span className={styles.tstSidePlayIcon} />
                </span>
                <div className={styles.tstSideMeta}>
                  <span className={styles.tstSideTag}>{secondaryVideo1.caption}</span>
                  <span className={styles.tstSideTitle}>{secondaryVideo1.label}</span>
                </div>
              </div>
            </button>

            {/* Secondary Video Tile 2 */}
            <button
              type="button"
              className={styles.tstSideTile}
              onClick={() => handleSelectVideo(secondaryVideo2)}
              aria-label={`Switch to video: ${secondaryVideo2.label}`}
            >
              <img
                className={styles.tstSideTileImg}
                src={thumbFor(secondaryVideo2.id)}
                alt={secondaryVideo2.label}
                width={200}
                height={130}
                loading="eager"
              />
              <div className={styles.tstSideTileOverlay}>
                <span className={styles.tstSidePlayBtn} aria-hidden="true">
                  <span className={styles.tstSidePlayIcon} />
                </span>
                <div className={styles.tstSideMeta}>
                  <span className={styles.tstSideTag}>{secondaryVideo2.caption}</span>
                  <span className={styles.tstSideTitle}>{secondaryVideo2.label}</span>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Video Stories Quick Selector Pills */}
        <div className={styles.tstCollageSelectorBar}>
          <span className={styles.tstSelectorLabel}>All Video Stories:</span>
          <div className={styles.tstSelectorPills}>
            {REVIEW_VIDEOS.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                className={`${styles.tstSelectorPill} ${
                  idx === activeVideoIndex ? styles.tstSelectorPillActive : ""
                }`}
                onClick={() => {
                  setActiveVideoIndex(idx);
                  setIsPlaying(true);
                }}
              >
                <span className={styles.tstPillDot} />
                {vid.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsBanner;
