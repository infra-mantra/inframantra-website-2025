import React, { useState } from "react";
import styles from "./TestimonialsCard.module.css";

const MAX_CHARS = 240; // longer quotes get a "Read more" toggle

const embedFor = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

const thumbFor = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

// Extract up to 2 uppercase initials from a name: "Pooja Sharma" -> "PS"
const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

// 5 Gold Stars SVG icon group
const RatingStars = () => (
  <div className={styles.tstRatingStars} aria-label="5 out of 5 stars">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 20 20"
        fill="currentColor"
        className={styles.tstStarIcon}
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// Quote watermark SVG
const QuoteIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={styles.tstQuoteSvg}
    aria-hidden="true"
  >
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);

function TestimonialCard({ data }) {
  const [expanded, setExpanded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  // If this item is a video testimonial card
  if (data.isVideo) {
    const rawId = (data.id || "").replace(/^vid-/, "");
    return (
      <article className={`${styles.tstCard} ${styles.tstCardVideo}`}>
        <div className={styles.tstCardTopAccent} />

        {/* Video Thumbnail / Player at the top */}
        <div className={styles.tstCardMediaWrap}>
          {isPlayingVideo ? (
            <iframe
              className={styles.tstCardIframe}
              src={embedFor(rawId)}
              title={data.label}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={styles.tstCardVideoBtn}
              onClick={() => setIsPlayingVideo(true)}
              aria-label={`Play customer video story: ${data.label}`}
            >
              <img
                className={styles.tstCardVideoImg}
                src={thumbFor(rawId)}
                alt={data.label}
                loading="lazy"
                width={360}
                height={202}
              />
              <div className={styles.tstCardVideoOverlay}>
                <span className={styles.tstMediaCornerBadge}>
                  <span className={styles.tstBadgePlayDot} aria-hidden="true">▶</span>
                  Video Story
                </span>
                <span className={styles.tstCardPlayBtn} aria-hidden="true">
                  <span className={styles.tstCardPlayIcon} />
                </span>
                <span className={styles.tstCardDurationHint}>Watch Client Story</span>
              </div>
            </button>
          )}
        </div>

        {/* Rating and Verified Badge Row */}
        <div className={styles.tstCardHeader}>
          <RatingStars />
          <span className={styles.tstVerifiedBadge}>
            <svg viewBox="0 0 16 16" fill="currentColor" className={styles.tstCheckIcon}>
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
            </svg>
            Verified Client
          </span>
        </div>

        <h3 className={styles.tstCardVideoTitle}>{data.label}</h3>
        <p className={styles.tstVideoDesc}>
          Watch verified homeowner experience and property advisory journey with InfraMantra.
        </p>

        <footer className={styles.tstAuthor}>
          <div className={styles.tstAvatarWrapper}>
            <span className={styles.tstAvatarVerifiedBadge} aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="currentColor" className={styles.tstCheckIcon}>
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
              </svg>
            </span>
          </div>
          <div className={styles.tstAuthorDetails}>
            <span className={styles.tstAuthorName}>Verified Homeowner</span>
            <span className={styles.tstClientRole}>{data.caption || "Customer Experience"}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsPlayingVideo(true)}
            className={styles.tstWatchPillBtn}
            aria-label={`Play video: ${data.label}`}
          >
            Play Video ▶
          </button>
        </footer>
      </article>
    );
  }

  // Standard Text or Google Review Card
  const text = (data.description || data.text || "").trim();
  const isLong = text.length > MAX_CHARS;
  const showImage = data.image && !imageFailed;
  const isGoogle = data.source === "google";
  const initials = getInitials(data.name || "Client");

  return (
    <article className={styles.tstCard}>
      <div className={styles.tstCardTopAccent} />

      {/* Top Header: Star rating & Verified badge & Quote Icon */}
      <div className={styles.tstCardHeader}>
        <div className={styles.tstHeaderLeft}>
          <RatingStars />
          {isGoogle ? (
            <span className={styles.tstGoogleBadge}>
              <span className={styles.tstCardGBadge}>G</span>
              Google Review
            </span>
          ) : (
            <span className={styles.tstVerifiedBadge}>
              <svg viewBox="0 0 16 16" fill="currentColor" className={styles.tstCheckIcon}>
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
              </svg>
              Verified Homebuyer
            </span>
          )}
        </div>
        <QuoteIcon />
      </div>

      {/* Testimonial Quote */}
      <p className={`${styles.tstText} ${isLong && !expanded ? styles.tstClamped : ""}`}>
        {text}
      </p>

      {/* Read More / Show Less Toggle */}
      {isLong && (
        <button
          type="button"
          className={styles.tstReadMore}
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? "Show less" : "Read full story →"}
        </button>
      )}

      {/* Author Footer */}
      <footer className={styles.tstAuthor}>
        <div className={styles.tstAvatarWrapper}>
          {showImage ? (
            <img
              className={styles.tstAvatarImg}
              src={data.image}
              alt={data.name}
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <span
              className={`${styles.tstAvatarMonogram} ${
                isGoogle ? styles.tstAvatarGoogle : ""
              }`}
              aria-hidden="true"
            >
              {initials}
            </span>
          )}
        </div>

        <div className={styles.tstAuthorDetails}>
          <h3 className={styles.tstAuthorName}>{data.name}</h3>
          <span className={styles.tstClientRole}>
            {isGoogle ? "Verified Google Reviewer" : data.role || "Homeowner & Investor"}
          </span>
        </div>
      </footer>
    </article>
  );
}

export default TestimonialCard;
