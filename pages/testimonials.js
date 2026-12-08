import React, { useState, useEffect, useMemo } from "react";
import Wrapper from "../components/shared/Wrapper.jsx";
import { CUSTOMER_COUNT_LABEL } from "../components/lib/siteConfig.js";
import Ajax1 from "../components/lib/ajax1.js";
import styles from "../components/home/testimonials/TestimonialsBanner.module.css";
import TestimonialsBanner from "../components/home/testimonials/TestimonialsBaner.jsx";
import TestimonialCard from "../components/home/testimonials/TestimonialsCard.jsx";
import { staticGoogleReviews } from "../components/home/reviews/googleReviews.js";
import { currentReviews } from "../components/home/reviews/currentReviews.js";
import REVIEW_VIDEOS from "../components/home/reviews/reviewVideosData.js";

// Normalize video reviews for the reviews grid
const FORMATTED_VIDEOS = REVIEW_VIDEOS.map((v) => ({
  id: `vid-${v.id}`,
  _id: `vid-${v.id}`,
  ...v,
  name: v.label,
  role: v.caption || "Customer Testimonial",
  description: `Video story: ${v.label}. Watch verified homebuyer experience with Inframantra property advisory.`,
  source: "video",
  category: "videos",
  rating: 5,
  isVideo: true,
}));

// Normalize static Google reviews
const FORMATTED_GOOGLE = staticGoogleReviews.map((r, i) => ({
  _id: r.id || `g-static-${i}`,
  ...r,
  description: r.text,
  category: "google",
  source: "google",
  rating: r.rating || 5,
}));

// Normalize verified homeowner reviews
const FORMATTED_HOMEOWNERS = currentReviews.map((c, i) => ({
  _id: c.id || `c-${i}`,
  ...c,
  description: c.text,
  category: "homeowners",
  source: "inframantra",
  rating: c.rating || 5,
  image: c.avatar || "",
}));

// Initial comprehensive dataset merging all authentic home page and curated reviews
const INITIAL_REVIEWS_LIST = [
  ...FORMATTED_VIDEOS,
  ...FORMATTED_GOOGLE,
  ...FORMATTED_HOMEOWNERS,
];

const TestiMonials = () => {
  const [allReviews, setAllReviews] = useState(INITIAL_REVIEWS_LIST);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const data = await Ajax1({
          url: "/testimonials/get",
          loader: false,
        });
        if (isMounted && data?.data?.data && Array.isArray(data.data.data) && data.data.data.length > 0) {
          const apiReviews = data.data.data.map((item, idx) => ({
            _id: item._id || `api-${idx}`,
            name: item.name || "Homeowner",
            role: item.designation || "Verified Buyer",
            description: item.description || item.comment || "",
            image: item.image || "",
            source: "inframantra",
            category: "homeowners",
            rating: 5,
          }));

          // Merge without duplicate names
          const existingNames = new Set(INITIAL_REVIEWS_LIST.map((r) => r.name.toLowerCase()));
          const newApiItems = apiReviews.filter((r) => !existingNames.has(r.name.toLowerCase()));
          setAllReviews([...INITIAL_REVIEWS_LIST, ...newApiItems]);
        }
      } catch (err) {
        // Keep initial curated reviews on API error
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Category counts
  const counts = useMemo(() => {
    return {
      all: allReviews.length,
      google: allReviews.filter((r) => r.category === "google").length,
      videos: allReviews.filter((r) => r.category === "videos").length,
      homeowners: allReviews.filter((r) => r.category === "homeowners").length,
    };
  }, [allReviews]);

  // Filtered reviews based on active category & search query
  const filteredList = useMemo(() => {
    let list = allReviews;

    // Filter by Category Tab
    if (activeCategory !== "all") {
      list = list.filter((item) => item.category === activeCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(q)) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          (item.role && item.role.toLowerCase().includes(q)) ||
          (item.label && item.label.toLowerCase().includes(q))
      );
    }

    return list;
  }, [allReviews, activeCategory, searchQuery]);

  return (
    <Wrapper
      title="Client Testimonials & Homeowner Reviews | Inframantra"
      description={`${CUSTOMER_COUNT_LABEL} Homebuyers Rely on Inframantra. Rated 4.3 on Google with 109+ verified reviews. Watch real customer video testimonials and honest homebuyer experiences.`}
    >
      <div className={styles.testimonialsPageWrapper}>
        <div className={styles.testimonialsWrapper}>
          {/* Hero Banner with Featured Video Player and Rating Metrics */}
          <TestimonialsBanner
            count={allReviews.length}
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              const gridEl = document.getElementById("reviews-section");
              if (gridEl) gridEl.scrollIntoView({ behavior: "smooth" });
            }}
          />

          {/* Category Tabs & Interactive Search Bar */}
          <div id="reviews-section" className={styles.tstControlsBar}>
            {/* Category Tabs */}
            <div className={styles.tstTabsStrip} role="tablist" aria-label="Review Categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                className={`${styles.tstTabBtn} ${
                  activeCategory === "all" ? styles.tstTabActive : ""
                }`}
                onClick={() => setActiveCategory("all")}
              >
                All Stories <span className={styles.tstTabCount}>{counts.all}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "google"}
                className={`${styles.tstTabBtn} ${
                  activeCategory === "google" ? styles.tstTabActive : ""
                }`}
                onClick={() => setActiveCategory("google")}
              >
                <span className={styles.tstGBadge}>G</span>
                Google Reviews <span className={styles.tstTabCount}>{counts.google}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "videos"}
                className={`${styles.tstTabBtn} ${
                  activeCategory === "videos" ? styles.tstTabActive : ""
                }`}
                onClick={() => setActiveCategory("videos")}
              >
                <span>▶</span> Video Testimonials{" "}
                <span className={styles.tstTabCount}>{counts.videos}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "homeowners"}
                className={`${styles.tstTabBtn} ${
                  activeCategory === "homeowners" ? styles.tstTabActive : ""
                }`}
                onClick={() => setActiveCategory("homeowners")}
              >
                Verified Homeowners{" "}
                <span className={styles.tstTabCount}>{counts.homeowners}</span>
              </button>
            </div>

            {/* Search Box & Live Counter */}
            <div className={styles.tstFilterRow}>
              <div className={styles.tstSearchBox}>
                <span className={styles.tstSearchIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reviews by name or keyword..."
                  className={styles.tstSearchInput}
                  aria-label="Search reviews"
                />
              </div>

              <div className={styles.tstResultsCount}>
                Showing <strong>{filteredList.length}</strong> of {allReviews.length} verified reviews
              </div>
            </div>
          </div>

          {/* Testimonial Cards Grid */}
          <div className={styles.tstCardGrid}>
            {loading ? (
              // High performance skeleton placeholders with zero CLS
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className={styles.tstSkelCard} aria-hidden="true">
                  <div className={`${styles.tstSkelLine} ${styles.tstSkelShimmer}`} style={{ width: "35%", height: 16 }} />
                  <div className={`${styles.tstSkelLine} ${styles.tstSkelShimmer}`} style={{ width: "100%", height: 14 }} />
                  <div className={`${styles.tstSkelLine} ${styles.tstSkelShimmer}`} style={{ width: "92%", height: 14 }} />
                  <div className={`${styles.tstSkelLine} ${styles.tstSkelShimmer}`} style={{ width: "78%", height: 14 }} />
                  <div style={{ marginTop: "auto", display: "flex", gap: 12, alignItems: "center" }}>
                    <div
                      className={styles.tstSkelShimmer}
                      style={{ width: 44, height: 44, borderRadius: "50%" }}
                    />
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                      <div className={`${styles.tstSkelLine} ${styles.tstSkelShimmer}`} style={{ width: "50%", height: 14 }} />
                      <div className={`${styles.tstSkelLine} ${styles.tstSkelShimmer}`} style={{ width: "35%", height: 11 }} />
                    </div>
                  </div>
                </div>
              ))
            ) : filteredList.length > 0 ? (
              filteredList.map((testimonial) => (
                <TestimonialCard key={testimonial._id} data={testimonial} />
              ))
            ) : (
              <div className={styles.tstEmptyState}>
                <h3 className={styles.tstEmptyTitle}>No reviews match your filter</h3>
                <p className={styles.tstEmptyText}>
                  Try clearing the search or switching category tabs to explore all client feedback.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("all");
                  }}
                  className={styles.tstClearBtn}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default TestiMonials;
