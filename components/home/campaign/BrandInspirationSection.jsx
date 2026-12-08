import React, { useState } from "react";
import styles from "./BrandInspirationSection.module.css";

const AMBASSADOR_VIDEOS = [
  { id: "zEBrU6GEZdk", label: "Brand reveal", thumb: "/guruCollection/guru-brand-reveal-thumb.webp" },
  {
    id: "n9u9koIujKY",
    label: "Guru Randhawa × InfraMantra",
    thumb: "/guruCollection/guru-brand-video-maxres.jpg",
  },
];

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "culture", label: "Culture" },
  { id: "events", label: "Events" },
  { id: "review", label: "Reviews" },
  { id: "hosting", label: "Hosting" },
  { id: "awards", label: "Awards" },
];

const ALL_CULTURE_VIDEOS = [
  // Culture
  {
    id: "SIhSweKoLQk",
    category: "culture",
    tag: "Culture",
    title: "Life at Inframantra & High-Energy Team Culture",
    thumb: "/banner/partitions/culture-recap.webp",
  },
  {
    id: "aao-ukA3o1s",
    category: "culture",
    tag: "Culture",
    title: "Expert Property Advisors in Action",
    thumb: "/banner/partitions/culture-team.webp",
  },

  // Events
  {
    id: "hX8hpbBQj1c",
    category: "events",
    tag: "Events",
    title: "Inframantra Dream Homes Property Fest",
    thumb: "/banner/partitions/event-fest.webp",
  },
  {
    id: "BHlnxifsTSo",
    category: "events",
    tag: "Events",
    title: "Exclusive VIP Gala & Experion Preview",
    thumb: "/banner/partitions/event-gala.webp",
  },

  // Reviews
  {
    id: "rUD62Ie2hbU",
    category: "review",
    tag: "Reviews",
    title: "DLF Homeowner Experience & Advisory Story",
    thumb: "/banner/partitions/review-dlf.webp",
  },
  {
    id: "amvS_XbgT2I",
    category: "review",
    tag: "Reviews",
    title: "Saan Verdante, Sector 95 Customer Testimonial",
    thumb: "/banner/partitions/review-saan.webp",
  },
  {
    id: "QgfzVCo38hk",
    category: "review",
    tag: "Reviews",
    title: "Godrej Air Homebuyer Testimonial",
    thumb: "/banner/partitions/review-godrej.webp",
  },

  // Hosting
  {
    id: "B3PzR5bM6m8",
    category: "hosting",
    tag: "Hosting",
    title: "SkyHub Sundowner & Luxury Penthouse Tour",
    thumb: "/banner/partitions/hosting-skyhub.webp",
  },
  {
    id: "oeGNOQIYeCg",
    category: "hosting",
    tag: "Hosting",
    title: "Tulip Monsella — Luxury Golf Course Road Tour",
    thumb: "/banner/partitions/hosting-monsella.webp",
  },
  {
    id: "1UBFUnXoRkk",
    category: "hosting",
    tag: "Hosting",
    title: "Satya Levante, Dwarka Expressway Walkthrough",
    thumb: "/banner/partitions/hosting-satya.webp",
  },

  // Awards
  {
    id: "J6cAxoiPYTE",
    category: "awards",
    tag: "Awards",
    title: "Times Realty Channel Partner of the Year 2025",
    thumb: "/banner/partitions/award-times.webp",
  },
  {
    id: "CDD6E97bSQs",
    category: "awards",
    tag: "Awards",
    title: "Channel Partner of the Year 2026 Conclave",
    thumb: "/banner/partitions/award-cp.webp",
  },
];

function VideoStage({ count, onChange, children }) {
  return (
    <div className={styles.videoStage}>
      {children}
      {count > 1 && (
        <div className={styles.videoArrows} role="group" aria-label="Video navigation">
          <button type="button" onClick={() => onChange(-1)} aria-label="Previous video">
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" onClick={() => onChange(1)} aria-label="Next video">
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function BrandInspirationSection({ onOpenEnquiry, embedded = false, cultureVideos, ambassadorVideos }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [isCulturePlaying, setIsCulturePlaying] = useState(false);
  const [isGuruPlaying, setIsGuruPlaying] = useState(false);
  const [ambassadorIndex, setAmbassadorIndex] = useState(0);
  const culture = cultureVideos || ALL_CULTURE_VIDEOS;
  const ambassadors = ambassadorVideos || AMBASSADOR_VIDEOS;
  const ambassadorVideo = ambassadors[ambassadorIndex] || ambassadors[0];
  const categories = CATEGORIES.map(({ id, label }) => ({
    id,
    label,
    count: id === "all" ? culture.length : culture.filter((video) => video.category === id).length,
  })).filter(({ count }) => count > 0);

  const categoryVideos = selectedCategory === "all"
    ? culture
    : culture.filter((video) => video.category === selectedCategory);
  const selectedVideo = categoryVideos.find((video) => video.id === activeVideoId) || categoryVideos[0] || culture[0];
  const mainVideo = { ...selectedVideo, tag: categories.find((cat) => cat.id === selectedVideo.category)?.label };

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setActiveVideoId(null);
    setIsCulturePlaying(false);
  };

  const changeVideo = (offset) => {
    const currentIndex = categoryVideos.findIndex((video) => video.id === mainVideo.id);
    const nextIndex = (currentIndex + offset + categoryVideos.length) % categoryVideos.length;
    setActiveVideoId(categoryVideos[nextIndex].id);
  };

  const changeAmbassadorVideo = (offset) => {
    setAmbassadorIndex((index) => (index + offset + ambassadors.length) % ambassadors.length);
  };

  const handleSelectVideoTab = (videoObj) => {
    setActiveVideoId(videoObj.id);
    setIsCulturePlaying(true);
  };

  const handleScrollToForm = (e) => {
    e.preventDefault();
    const formEl = document.getElementById("home-enquiry-form") || document.querySelector("form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = formEl.querySelector("input");
      if (firstInput) firstInput.focus();
    } else if (onOpenEnquiry) {
      onOpenEnquiry("Brand Inspiration Consultation");
    }
  };

  const cardsContent = (
    <div
      className={embedded ? styles.campaignGridStacked : styles.campaignGrid}
      data-reveal="stagger"
    >
      {/* ======================================================================
          CARD 1: Culture, Events, Reviews & Hosting (Main Video + Video Tabs)
          ====================================================================== */}
      <article className={styles.campaignCard}>
        <div>
          <div className={styles.cardHeaderFlex}>
            <h3 className={styles.cardCategory}>
              <span className={styles.cardCategoryDot} aria-hidden="true" />
              Culture, Events, Reviews &amp; Hosting
            </h3>
            {isCulturePlaying ? (
              <button
                type="button"
                className={styles.closeVideoHeaderBtn}
                onClick={() => setIsCulturePlaying(false)}
                aria-label="Close video player"
              >
                ✕ Close Video
              </button>
            ) : null}
          </div>

          {/* Category Selector Pills Row */}
          <div className={styles.categoryPillsRow}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                className={`${styles.categoryPill} ${
                  selectedCategory === cat.id ? styles.categoryPillActive : ""
                }`}
                aria-label={`View ${cat.label} category videos`}
                aria-pressed={selectedCategory === cat.id}
              >
                <span className={styles.videoBadgeIconSm}>▶</span>
                {cat.label}
                <span className={styles.categoryCount}>({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Main Video Frame + Compact Video Tabs Layout inside Card 1 */}
          <div
            className={`${styles.card1VideoLayout} ${
              isCulturePlaying ? styles.card1VideoLayoutPlaying : ""
            }`}
          >
            {/* Main Frame (Shows Clicked Video) */}
            <VideoStage count={categoryVideos.length} onChange={changeVideo}>
            <div
              className={`${styles.card1MainFrame} ${
                isCulturePlaying ? styles.card1MainFramePlaying : ""
              }`}
            >
              {isCulturePlaying ? (
                <div className={styles.videoFrameWrap}>
                  <iframe
                    className={styles.videoFrame}
                    src={`https://www.youtube-nocookie.com/embed/${mainVideo.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={mainVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <button
                  type="button"
                  className={styles.mainPosterBtn}
                  onClick={() => setIsCulturePlaying(true)}
                  aria-label={`Play ${mainVideo.title}`}
                >
                  <img
                    className={styles.mainPosterImg}
                    src={mainVideo.thumb}
                    alt={mainVideo.title}
                    width={480}
                    height={270}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className={styles.mainPosterOverlay}>
                    <span className={styles.videoTagPill}>
                      <span className={styles.videoBadgeIcon}>▶</span>
                      {mainVideo.tag}
                    </span>
                    <span className={styles.playPulse} aria-hidden="true">
                      <span className={styles.playIconSvg}>▶</span>
                    </span>
                    <p className={styles.mainVideoTitle}>{mainVideo.title}</p>
                  </div>
                </button>
              )}
            </div>
            </VideoStage>

            {/* Keep the category choices available during playback. */}
            <div
              className={styles.card1SideStack}
              role="group"
              aria-label="Category videos"
            >
              {categoryVideos.map((item) => {
                const isSelected = mainVideo.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.videoTab} ${
                      isSelected ? styles.videoTabActive : ""
                    }`}
                    onClick={() => handleSelectVideoTab(item)}
                    aria-pressed={isSelected}
                    title={`Play ${item.title}`}
                  >
                    <div className={styles.videoTabThumbWrap}>
                      <img
                        className={styles.videoTabImg}
                        src={item.thumb}
                        alt={item.title}
                        width={68}
                        height={42}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className={styles.videoTabPlayOverlay} aria-hidden="true">
                        {isSelected && isCulturePlaying ? "❚❚" : "▶"}
                      </span>
                    </div>
                    <div className={styles.videoTabMeta}>
                      <div className={styles.videoTabTopRow}>
                        <span className={styles.videoTabTag}>
                          <span className={styles.videoBadgeIconSm}>▶</span>
                          {categories.find((cat) => cat.id === item.category)?.label}
                        </span>
                        {isSelected && (
                          <span className={styles.nowPlayingBadge}>
                            {isCulturePlaying ? "Playing" : "Selected"}
                          </span>
                        )}
                      </div>
                      <p className={styles.videoTabTitle}>{item.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          {isCulturePlaying && categoryVideos.length > 1 && (
            <div className={styles.videoNavigation}>
              <span aria-live="polite">
                {categoryVideos.findIndex((video) => video.id === mainVideo.id) + 1} / {categoryVideos.length}
              </span>
            </div>
          )}

        </div>

      </article>

      {/* ======================================================================
          CARD 2: Official Brand Reveal & Advisory (Guru Randhawa Spotlight)
          ====================================================================== */}
      <article className={styles.campaignCard}>
        <div>
          <div className={styles.cardHeaderFlex}>
            <h3 className={styles.cardCategory}>
              <span className={styles.cardCategoryDot} aria-hidden="true" />
              Official Brand Reveal &amp; Advisory
            </h3>
            {isGuruPlaying ? (
              <button
                type="button"
                className={styles.closeVideoHeaderBtn}
                onClick={() => setIsGuruPlaying(false)}
                aria-label="Close video player"
              >
                ✕ Close Video
              </button>
            ) : (
              <span className={styles.headerProofBadge}>
                <span className={styles.videoBadgeIcon}>▶</span>
                Official Film
              </span>
            )}
          </div>

          <div className={styles.ambassadorGrid}>
          <VideoStage count={ambassadors.length} onChange={changeAmbassadorVideo}>
          <div
            className={`${styles.cardMedia} ${
              isGuruPlaying ? styles.cardMediaPlaying : ""
            }`}
          >
            {isGuruPlaying ? (
              <div className={styles.videoFrameWrap}>
                <iframe
                  className={styles.videoFrame}
                  src={`https://www.youtube-nocookie.com/embed/${ambassadorVideo.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title={ambassadorVideo.label}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                className={styles.mainPosterBtn}
                onClick={() => setIsGuruPlaying(true)}
                aria-label="Watch Guru Randhawa x InfraMantra Brand Reveal Video"
              >
                <img
                  className={styles.cardImg}
                  src={ambassadorVideo.thumb}
                  alt="Guru Randhawa with InfraMantra"
                  width={480}
                  height={360}
                  loading="lazy"
                />
                <div className={styles.card2Overlay}>
                  <span className={styles.videoTagPill}>
                    <span className={styles.videoBadgeIcon}>▶</span>
                    Brand Ambassador
                  </span>
                  <span className={styles.playPulse} aria-hidden="true">
                    <span className={styles.playIconSvg}>▶</span>
                  </span>
                  <span className={styles.playBadge}>
                    <span className={styles.playBadgeDot} />
                    {ambassadorVideo.id === AMBASSADOR_VIDEOS[0].id ? "Watch Guru Randhawa Reveal" : `Watch ${ambassadorVideo.label}`}
                  </span>
                </div>
              </button>
            )}
          </div>
          </VideoStage>
          <div className={styles.ambassadorChoices} role="group" aria-label="Brand ambassador videos">
            {ambassadors.map((video, index) => (
              <button
                key={video.id}
                type="button"
                className={`${styles.videoTab} ${ambassadorIndex === index ? styles.videoTabActive : ""}`}
                aria-pressed={ambassadorIndex === index}
                onClick={() => { setAmbassadorIndex(index); setIsGuruPlaying(true); }}
              >
                <span className={styles.videoTabThumbWrap}>
                  <img className={styles.videoTabImg} src={video.thumb} alt="" width={68} height={42} loading="lazy" />
                </span>
                <span className={styles.videoTabMeta}>
                  <span className={styles.videoTabTag}>Brand Ambassador</span>
                  <span className={styles.videoTabTitle}>{video.label}</span>
                </span>
              </button>
            ))}
          </div>
          </div>
        </div>

      </article>
    </div>
  );

  if (embedded) {
    return cardsContent;
  }

  return (
    <section className={styles.campaignSection} aria-label="Brand Campaign & Inspiration">
      {/* Section Header */}
      <div className={styles.campaignHeader} data-reveal>
        <div className={styles.campaignHeaderTop}>
          <h2 className={styles.campaignTitle}>
            <span className={styles.campaignTitleHighlight}>#RealEstateKeRealExperts</span>
            <span className={styles.campaignTitleSub}>Inspiration</span>
          </h2>
          <a
            href="https://www.youtube.com/@inframantraofficial"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.channelLinkBadge}
            title="Visit Inframantra Official YouTube Channel"
          >
            <span className={styles.videoBadgeIcon}>▶</span>
            @inframantraofficial
          </a>
        </div>
        <span className={styles.campaignAccentLine} aria-hidden="true" />
      </div>

      {cardsContent}
    </section>
  );
}
