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
  { id: "all", label: "All", count: 12 },
  { id: "culture", label: "Culture", count: 2 },
  { id: "events", label: "Events", count: 2 },
  { id: "review", label: "Reviews", count: 3 },
  { id: "hosting", label: "Hosting", count: 3 },
  { id: "awards", label: "Awards", count: 2 },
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

export default function BrandInspirationSection({ onOpenEnquiry, embedded = false }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [isCulturePlaying, setIsCulturePlaying] = useState(false);
  const [isGuruPlaying, setIsGuruPlaying] = useState(false);
  const [ambassadorIndex, setAmbassadorIndex] = useState(0);
  const ambassadorVideo = AMBASSADOR_VIDEOS[ambassadorIndex];

  // Filter videos for the clicked category
  const categoryVideos =
    selectedCategory === "all"
      ? ALL_CULTURE_VIDEOS
      : ALL_CULTURE_VIDEOS.filter((v) => v.category === selectedCategory);

  // Main frame video: activeVideoId if matches current category list, else first video
  const mainVideo =
    categoryVideos.find((v) => v.id === activeVideoId) || categoryVideos[0] || ALL_CULTURE_VIDEOS[0];

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    const targetVideos =
      catId === "all" ? ALL_CULTURE_VIDEOS : ALL_CULTURE_VIDEOS.filter((v) => v.category === catId);
    if (targetVideos.length > 0) {
      setActiveVideoId(targetVideos[0].id);
    }
    setIsCulturePlaying(false);
  };

  const changeVideo = (offset) => {
    const currentIndex = categoryVideos.findIndex((video) => video.id === mainVideo.id);
    const nextIndex = (currentIndex + offset + categoryVideos.length) % categoryVideos.length;
    setActiveVideoId(categoryVideos[nextIndex].id);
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
            {CATEGORIES.map((cat) => (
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
                  <button
                    type="button"
                    className={styles.closeVideoBtn}
                    onClick={() => setIsCulturePlaying(false)}
                    aria-label="Close video player"
                  >
                    ✕ Close
                  </button>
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
          {isCulturePlaying && categoryVideos.length > 1 && (
            <div className={styles.videoNavigation} aria-label="Video navigation">
              <button type="button" onClick={() => changeVideo(-1)} aria-label="Play previous video">
                &lt;
              </button>
              <span aria-live="polite">
                {categoryVideos.findIndex((video) => video.id === mainVideo.id) + 1} / {categoryVideos.length}
              </span>
              <button type="button" onClick={() => changeVideo(1)} aria-label="Play next video">
                &gt;
              </button>
            </div>
          )}
            </div>

            {/* Side Video Tabs - hidden during playback so video has full screen size */}
            {(!isCulturePlaying || embedded) && (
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
                            {item.tag}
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
            )}
          </div>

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
                <button
                  type="button"
                  className={styles.closeVideoBtn}
                  onClick={() => setIsGuruPlaying(false)}
                  aria-label="Close video player"
                >
                  ✕ Close
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={styles.mainPosterBtn}
                onClick={() => setIsGuruPlaying(true)}
                aria-label="Watch Guru Randhawa x InfraMantra Brand Reveal Video"
              >
                {ambassadorIndex === 0 ? (
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/banner/campaign-advisory-deals.webp"
                  />
                  <img
                    className={styles.cardImg}
                    src="/banner/campaign-advisory-deals.jpg"
                    alt="#RealEstateKeRealExperts - Guru Randhawa Brand Ambassador Video"
                    loading="lazy"
                    decoding="async"
                    width={960}
                    height={416}
                  />
                </picture>
                ) : (
                  <img
                    className={styles.cardImg}
                    src={ambassadorVideo.thumb}
                    alt="Guru Randhawa with InfraMantra"
                    width={480}
                    height={360}
                    loading="lazy"
                  />
                )}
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
                    {ambassadorIndex === 0 ? "Watch Guru Randhawa Reveal" : `Watch ${ambassadorVideo.label}`}
                  </span>
                </div>
              </button>
            )}
          </div>
          <div className={styles.ambassadorChoices} role="group" aria-label="Brand ambassador videos">
            {AMBASSADOR_VIDEOS.map((video, index) => (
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
