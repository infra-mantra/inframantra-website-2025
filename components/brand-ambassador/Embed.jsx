import React, { useState } from "react";
import Section from "../shared/Section.jsx";
import style from "./Embed.module.css";

const YOUTUBE_ID = "zEBrU6GEZdk";

const VideoEmbed = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Section classes={style.brandAmb}>
      <div className={style.container}>
        <div className={style.videoHeader}>
          <span className={style.videoEyebrow}>Official Brand Film</span>
          <h2 className={style.videoTitle}>
            Guru Randhawa <span className={style.titleGold}>#RealEstateKeRealExperts</span>
          </h2>
          <p className={style.videoSub}>
            Watch global sensation Guru Randhawa announce his exclusive partnership with Inframantra
          </p>
        </div>

        <div className={style.videoWrapper}>
          {isPlaying ? (
            <div className={style.iframeFrame}>
              <iframe
                className={style.iframeElement}
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title="BIG REVEAL | Guru Randhawa x InfraMantra - Real Estate Ke Real Experts"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                type="button"
                className={style.closeBtn}
                onClick={() => setIsPlaying(false)}
                aria-label="Close video"
              >
                ✕ Close
              </button>
            </div>
          ) : (
            <button
              type="button"
              className={style.posterButton}
              onClick={() => setIsPlaying(true)}
              aria-label="Play Guru Randhawa brand ambassador video"
            >
              <picture>
                <source
                  type="image/webp"
                  srcSet="/guruCollection/guru-brand-reveal-thumb.webp"
                />
                <img
                  className={style.posterImg}
                  src="/guruCollection/guru-brand-reveal-thumb.jpg"
                  alt="Guru Randhawa - InfraMantra Brand Ambassador Reveal"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className={style.posterOverlay}>
                <span className={style.playPulse} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="36" height="36" className={style.playSvg}>
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </span>
                <span className={style.posterBadge}>
                  <span className={style.badgeDot} />
                  Watch Big Reveal Video
                </span>
              </div>
            </button>
          )}
        </div>
      </div>
    </Section>
  );
};

export default VideoEmbed;
