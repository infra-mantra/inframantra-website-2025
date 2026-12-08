import React, { useState } from "react";
import Link from "next/link";
import styles from "./ReviewVideos.module.css";
import { CUSTOMER_COUNT_LABEL } from "../../lib/siteConfig.js";

const CUSTOMER_VIDEOS = [
  {
    id: "rUD62Ie2hbU",
    label: "DLF Homeowner Experience & Advisory Story",
    tag: "DLF Story",
    filter: "dlf",
    caption: "Verified Homeowner",
    thumb: "https://i.ytimg.com/vi/rUD62Ie2hbU/maxresdefault.jpg",
  },
  {
    id: "amvS_XbgT2I",
    label: "Saan Verdante, Sector 95 Testimonial",
    tag: "Saan Verdante",
    filter: "saan",
    caption: "Customer Testimonial",
    thumb: "https://i.ytimg.com/vi/amvS_XbgT2I/maxresdefault.jpg",
  },
  {
    id: "QgfzVCo38hk",
    label: "Godrej Air, Sector 85 Homebuyer Story",
    tag: "Godrej Air",
    filter: "godrej",
    caption: "Customer Testimonial",
    thumb: "https://i.ytimg.com/vi/QgfzVCo38hk/maxresdefault.jpg",
  },
  {
    id: "a7jYt5uxNfk",
    label: "Vatika Seven Elements Experience",
    tag: "Vatika Seven",
    filter: "vatika",
    caption: "Customer Review",
    thumb: "https://i.ytimg.com/vi/a7jYt5uxNfk/maxresdefault.jpg",
  },
  {
    id: "D-PpdJeoivQ",
    label: "Luxury Residence Homeowner Spotlight",
    tag: "Spotlight",
    filter: "spotlight1",
    caption: "Real Experience",
    thumb: "https://i.ytimg.com/vi/D-PpdJeoivQ/maxresdefault.jpg",
  },
  {
    id: "XjMixfztk6g",
    label: "Seamless Handover & Advisory Journey",
    tag: "Advisory",
    filter: "spotlight2",
    caption: "Real Experience",
    thumb: "https://i.ytimg.com/vi/XjMixfztk6g/maxresdefault.jpg",
  },
];

const FILTER_PILLS = [
  { id: "all", label: "All (6)" },
  { id: "dlf", label: "DLF Story" },
  { id: "saan", label: "Saan Verdante" },
  { id: "godrej", label: "Godrej Air" },
  { id: "vatika", label: "Vatika Seven" },
];

export default function ReviewVideos({ items, title = "Hear It From Homeowners" }) {
  const videoList = items && items.length >= 4 ? items : CUSTOMER_VIDEOS;
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeVideoId, setActiveVideoId] = useState(videoList[0]?.id || "rUD62Ie2hbU");
  const [isPlaying, setIsPlaying] = useState(false);
  const availablePills = FILTER_PILLS.filter(
    (pill) => pill.id === "all" || videoList.some((video) => video.filter === pill.id)
  );

  // Filtered videos based on pill selection
  const displayedVideos =
    activeFilter === "all"
      ? videoList
      : videoList.filter((v) => v.filter === activeFilter);

  // Main video in player
  const mainVideo =
    videoList.find((v) => v.id === activeVideoId) || displayedVideos[0] || videoList[0];

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    if (filterId !== "all") {
      const match = videoList.find((v) => v.filter === filterId);
      if (match) {
        setActiveVideoId(match.id);
      }
    }
    setIsPlaying(false);
  };

  const handleSelectTab = (videoObj) => {
    setActiveVideoId(videoObj.id);
    setIsPlaying(true);
  };

  return (
    <div className={styles.rvidCard}>
      {isPlaying && (
        <div className={styles.rvidPlayerToolbar}>
          <button
            type="button"
            className={styles.rvidCloseHeaderBtn}
            onClick={() => setIsPlaying(false)}
            aria-label="Close video"
          >
            ✕ Close
          </button>
        </div>
      )}
      {/* Main video and story list stay together in the same grid during playback. */}
      <div
        className={`${styles.rvidVideoLayout} ${
          isPlaying ? styles.rvidVideoLayoutPlaying : ""
        }`}
      >
        {/* Main Player Frame */}
        <div
          className={`${styles.rvidMainFrame} ${
            isPlaying ? styles.rvidMainFramePlaying : ""
          }`}
        >
          {isPlaying ? (
            <div className={styles.rvidFrameWrap}>
              <iframe
                className={styles.rvidIframe}
                src={`https://www.youtube-nocookie.com/embed/${mainVideo.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={mainVideo.label}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <button
              type="button"
              className={styles.rvidPosterBtn}
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${mainVideo.label}`}
            >
              <img
                className={styles.rvidPosterImg}
                src={mainVideo.thumb || `https://i.ytimg.com/vi/${mainVideo.id}/maxresdefault.jpg`}
                alt={mainVideo.label}
                width={480}
                height={270}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.rvidPosterOverlay}>
                <span className={styles.rvidTagBadge}>
                  <span className={styles.rvidBadgeIconSm}>▶</span>
                  {mainVideo.tag || "Verified Buyer"}
                </span>
                <span className={styles.rvidPlayPulse} aria-hidden="true">
                  <span className={styles.rvidPlayPulseIcon}>▶</span>
                </span>
                <p className={styles.rvidPosterTitle}>{mainVideo.label}</p>
              </div>
            </button>
          )}
        </div>

        {/* Keep story tabs visible so another video can play in this frame. */}
        <div className={styles.rvidSideStack} role="group" aria-label="Customer testimonial videos">
            {displayedVideos.map((item) => {
              const isSelected = mainVideo.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.rvidSideTab} ${
                    isSelected ? styles.rvidSideTabActive : ""
                  }`}
                  onClick={() => handleSelectTab(item)}
                  aria-pressed={isSelected}
                  title={`Play ${item.label}`}
                >
                  <div className={styles.rvidThumbWrap}>
                    <img
                      className={styles.rvidThumbImg}
                      src={item.thumb || `https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`}
                      alt=""
                      width={52}
                      height={32}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={styles.rvidThumbPlay} aria-hidden="true">
                      ▶
                    </span>
                  </div>
                  <div className={styles.rvidTabMeta}>
                    <div className={styles.rvidTabTopRow}>
                      <span className={styles.rvidTabTag}>
                        <span className={styles.rvidBadgeIconSm}>▶</span>
                        {item.tag || "Story"}
                      </span>
                      {isSelected && <span className={styles.rvidNowPlayingBadge}>Active</span>}
                    </div>
                    <p className={styles.rvidTabTitle}>{item.label}</p>
                  </div>
                </button>
              );
            })}
        </div>
      </div>

      {/* Card Footer with Link to /testimonials Page */}
      <div className={styles.rvidCardFooter}>
        <p className={styles.rvidFooterText}>
          {CUSTOMER_COUNT_LABEL} happy families trust Inframantra with their dream home.
        </p>
        <Link href="/testimonials">
          <a className={styles.rvidTestimonialsBtn} title="Explore all verified testimonials">
            Read All Testimonials
          </a>
        </Link>
      </div>
    </div>
  );
}
