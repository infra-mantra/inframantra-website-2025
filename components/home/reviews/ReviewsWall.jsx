import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import { CUSTOMER_COUNT_LABEL } from "../../lib/siteConfig.js";
import styles from "./ReviewsWall.module.css";
import { currentReviews } from "./currentReviews.js";
import ReviewVideos from "./ReviewVideos.jsx";
import { staticGoogleReviews } from "./googleReviews.js";

/* Highlight figures (numbers, %, ₹, durations, "zero/0 brokerage") so cards
   echo the reference design's emphasised metrics. The whole pattern is one
   capture group, so String.split() keeps the matches at odd indices. */
const HL =
  /((?:\d+(?:\.\d+)?\s?(?:%|x|\+|years?|yrs?|months?|weeks?|days?|lakhs?|crores?|cr|bhk))|₹\s?[\d,]+|zero\b|0\s?brokerage)/gi;

function renderText(text) {
  const parts = String(text || "").split(HL);
  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <span key={i} className={styles.rwHl}>
        {p}
      </span>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    )
  );
}

function Stars({ n = 5 }) {
  return (
    <span className={styles.rwStars} aria-label={`${n} star rating`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className={i < n ? styles.rwStarOn : styles.rwStarOff} />
      ))}
    </span>
  );
}

/* Fractional stars — e.g. 4.8 renders 4 full + ~0.8 of the 5th star. */
function RatingStars({ value = 4.4 }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = Array.from({ length: 5 }).map((_, i) => <FaStar key={i} />);
  return (
    <span className={styles.rwRatingStars} role="img" aria-label={`${value} out of 5 stars`}>
      <span className={styles.rwRatingStarsBase}>{row}</span>
      <span className={styles.rwRatingStarsFill} style={{ width: `${pct}%` }}>
        {row}
      </span>
    </span>
  );
}

function initialsOf(name) {
  return String(name || "IM")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function ReviewCard({ review }) {
  return (
    <article className={styles.rwCard}>
      <div className={styles.rwCardHead}>
        <span className={styles.rwQuote} aria-hidden="true">
          &#8220;
        </span>
        <div className={styles.rwCardHeadRight}>
          <Stars n={review.rating || 5} />
          <span className={styles.rwVerifiedTag}>
            <span className={styles.rwCheckIcon}>✓</span> Verified
          </span>
        </div>
      </div>
      <p className={styles.rwText}>{renderText(review.text)}</p>
      <div className={styles.rwCardFoot}>
        <span className={styles.rwAvatar}>
          {review.avatar ? (
            <img
              src={review.avatar}
              alt={review.name}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          ) : (
            initialsOf(review.name)
          )}
        </span>
        <span className={styles.rwWho}>
          <strong>{review.name}</strong>
          <span className={styles.rwRole}>
            {review.role}
            {review.source === "google" && <span className={styles.rwGBadge}>G</span>}
          </span>
        </span>
      </div>
    </article>
  );
}

function ReviewsWall({ current = [], videos }) {
  const [google, setGoogle] = useState([]);
  const [gMeta, setGMeta] = useState({ rating: null, total: null });

  useEffect(() => {
    let alive = true;
    fetch("/api/google-reviews")
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        setGoogle(Array.isArray(d.reviews) ? d.reviews : []);
        setGMeta({ rating: d.rating, total: d.total });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // Use live Google reviews when configured/available; otherwise fall back to
  // the curated real Google reviews.
  const googleData = google.length ? google : staticGoogleReviews;

  // Merge: current (prop, from the home API) + curated current + Google, deduped.
  const all = useMemo(() => {
    const fromProp = (current || [])
      .map((t, i) => ({
        id: t.id || `p-${i}`,
        name: t.name,
        role: t.designation || t.role || "Verified Buyer",
        text: t.description || t.text,
        rating: 5,
        avatar: "",
        source: "inframantra",
      }))
      .filter((r) => r.text);

    const seen = new Set();
    const merged = [];
    [...currentReviews, ...googleData, ...fromProp].forEach((r) => {
      if (!r || !r.text) return;
      // Safety net: the testimonials wall only features strongly-positive
      // reviews (4★+). The honest aggregate rating/count still comes from
      // Google (gMeta) and is shown as-is.
      if ((r.rating ?? 5) < 4) return;
      const k = (r.source + "|" + String(r.name) + "|" + String(r.text).slice(0, 60)).toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      merged.push(r);
    });
    return merged;
  }, [current, googleData]);

  // Distribute round-robin into two marquee columns.
  const columns = useMemo(() => {
    const cols = [[], []];
    all.forEach((r, i) => cols[i % 2].push(r));
    return cols;
  }, [all]);

  // Only the real Google rating from /api/google-reviews is shown — no made-up
  // fallback number. Until (or unless) it arrives, the text simply omits it.
  const ratingValue = gMeta.rating;
  const ratingText = ratingValue ? ratingValue.toFixed(1) : null;

  // Same scroll-triggered entrance as the Frames of Excellence gallery: the
  // section reveals once, on first intersection, and the observer disconnects.
  const wallRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setInView(true);
      return undefined;
    }
    const el = wallRef.current;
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
    <section ref={wallRef} className={`${styles.rwWall} ${inView ? styles.in : ""}`}>
      <div className={styles.rwInner}>
        {/* Left info panel */}
        <div className={styles.rwLeft}>
          <span className={styles.rwEyebrow}>
            <span className={styles.rwEyebrowDot} />
            Verified Homeowner Trust
          </span>
          <h2 className={styles.rwHeading}>
            {CUSTOMER_COUNT_LABEL} Homebuyers Rely on <span>Inframantra</span>
          </h2>
          <div className={styles.rwRatingRow}>
            {ratingValue && <RatingStars value={ratingValue} />}
            <span className={styles.rwRatingText}>
              {ratingText ? (
                <>
                  Rated <strong>{ratingText}</strong> by verified buyers
                </>
              ) : (
                "Rated by verified buyers"
              )}
            </span>
          </div>
          <div className={styles.rwBadges}>
            <span className={styles.rwBadge}>
              <span className={styles.rwGBadge}>G</span>{" "}
              {ratingText ? `${ratingText} on Google` : "Google rated"}
            </span>
            <span className={styles.rwBadge}>
              <span className={styles.rwBadgeIcon}>★</span>
              {gMeta.total ? `${gMeta.total}+ Google Reviews` : "Verified Google Reviews"}
            </span>
            <span className={styles.rwBadge}>
              <span className={styles.rwBadgeIcon}>✓</span>
              RERA Approved
            </span>
            <span className={styles.rwBadge}>
              <span className={styles.rwBadgeIcon}>◆</span>
              9+ Years
            </span>
          </div>

          {/* Video testimonials, in the panel rather than a full-width strip.
              Facade-rendered: no YouTube JavaScript loads until a card is clicked. */}
          <ReviewVideos items={videos} />
        </div>

        {/* Right animated marquee columns */}
        <div className={styles.rwColumns}>
          {columns.map((col, ci) => (
            <div
              key={ci}
              className={`${styles.rwColumn} ${ci % 2 ? styles.rwColDown : ""}`}
              style={{ animationDelay: `${0.18 + ci * 0.12}s` }}
            >
              <div className={styles.rwTrack}>
                {[...col, ...col].map((r, i) => (
                  <ReviewCard key={`${ci}-${i}-${r.id}`} review={r} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsWall;
