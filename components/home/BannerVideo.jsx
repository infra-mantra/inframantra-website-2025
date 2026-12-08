"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./Banner.module.css";
import {
  BRAND,
  BRAND_AMBASSADOR,
  CONCERT_BANNER_DESKTOP_SIZES,
  CONCERT_BANNER_DESKTOP_SRCSET,
  CONCERT_BANNER_MOBILE_SRCSET,
  CONCERT_BANNER_SRC,
  PROJECTS,
  PHOTO_VERSION,
} from "./heroProjects";
import { BrandScene, BrandCopy, BRAND_CITY_MS } from "./BrandSlide";

/*
  Home hero banner: concert artwork, then Inframantra brand and project slides
  (project data in ./heroProjects.js).

  Each slide renders two layouts; CSS shows the right one for the screen:
    - Desktop (wider than 1180px): the 3:1 photo with the copy on it   <HeroOverlay>
    - Phones/tablets (1180px and below): a coloured band with logos on
      the left and text on the right, the 6:5 photo below               <HeroPoster>

  Slides advance after their configured duration, with the arrows, or by swiping.
  Holding a finger on the banner pauses it.
*/

const SLIDE_MS = 5000; // default time per slide (a slide can set its own `durationMs`)
const IMG = "/banner/hero";
const CONCERT = {
  key: "sirra-era-concert",
  name: "Saregama Live’s Sirra Era concert with Guru Randhawa",
  image: CONCERT_BANNER_SRC,
  durationMs: 6000,
  mobile: { bg: "#041b20" },
};
const SLIDES = [CONCERT, BRAND, BRAND_AMBASSADOR, ...PROJECTS];

// Where a click on the banner goes for a slide.
const slideLink = (p) => p.href || (p.slug ? `/property/${p.slug}` : undefined);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
    <path
      d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
      fill="currentColor"
    />
  </svg>
);

// Previous / next button. `className` places it; the look comes from .heroArrow.
export function SlideArrow({ direction, onClick, label, className = "" }) {
  const path = direction === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6";
  return (
    <button
      type="button"
      className={`${styles.heroArrow} ${className}`}
      aria-label={label}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

// "base-d1440.webp 1440w, base-d1920.webp 1920w, ..." for srcSet
const srcSet = (base, size, widths, ext, version = "") =>
  widths.map((w) => `${base}-${size}${w}.${ext}${version} ${w}w`).join(", ");

// The slide photo: the 6:5 phone crop up to 1180px, the 3:1 desktop band above.
// `priority` = the always-on copy of slide 1: loaded first, and given an empty
// alt because the same slide appears again in the rotation.
function HeroPicture({ p, priority, isBrandImage }) {
  const base = `${IMG}/${p.key}`;
  const phone = [780, 1170];
  const desktop = [1440, 1920, 2560, 3200];
  return (
    <picture>
      <source
        media="(max-width: 1180px)"
        type="image/avif"
        srcSet={srcSet(base, "m", phone, "avif", PHOTO_VERSION)}
        sizes="100vw"
      />
      <source
        media="(max-width: 1180px)"
        type="image/webp"
        srcSet={srcSet(base, "m", phone, "webp", PHOTO_VERSION)}
        sizes="100vw"
      />
      <source
        type="image/avif"
        srcSet={srcSet(base, "d", desktop, "avif", PHOTO_VERSION)}
        sizes="100vw"
      />
      <img
        src={`${base}-d1920.webp${PHOTO_VERSION}`}
        srcSet={srcSet(base, "d", desktop, "webp", PHOTO_VERSION)}
        sizes="100vw"
        alt={priority ? "" : isBrandImage ? p.name : `${p.name}, ${p.location}`}
        className={styles.heroImg}
        draggable="false"
        width="1920"
        height="640"
        loading={priority ? "eager" : "lazy"}
        fetchpriority={priority ? "high" : "low"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}

// Phones/tablets: logos on the left, BHK headline and location on the right.
// Wrapped text keeps its box at full width, so a centred block with a wrapped
// location looks shifted left. This shrinks the text box to its widest visible
// line (re-measured when the window is resized), so the pair truly centres.
function useFitToText() {
  const ref = useRef(null);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const fit = () => {
      box.style.width = "";
      // the text lines themselves (element boxes are always full width)
      const lines = [];
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const range = document.createRange();
        range.selectNodeContents(walker.currentNode);
        lines.push(...range.getClientRects());
      }
      if (!lines.length) return;
      const left = box.getBoundingClientRect().left;
      const right = Math.max(...lines.map((r) => r.right));
      box.style.width = `${Math.ceil(right - left)}px`;
    };
    fit();
    document.fonts?.ready.then(fit); // re-measure once the web fonts are in
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return ref;
}

function HeroPoster({ p }) {
  const infoRef = useFitToText();
  const { light, logo, dev, chip, logoScale, devScale } = p.mobile;
  const variant = light ? "c" : "w"; // colour logos on pale bands, white on dark
  const [logoW, logoH] = p.logo;
  return (
    <div className={`${styles.hp} ${light ? styles.hpLight : ""} ${chip ? styles.hpChips : ""}`}>
      <div className={styles.hpBrand}>
        <img
          className={`${styles.hpLogo} ${logoW / logoH > 2 ? styles.logoWide : ""}`}
          src={`${IMG}/${logo || `pl-${p.key}-${variant}`}.webp`}
          style={logoScale ? { height: `calc(var(--hp-logo-h) * ${logoScale})` } : undefined}
          alt={`${p.name} logo`}
          width={logoW}
          height={logoH}
          loading="lazy"
          decoding="async"
        />
        <p className={styles.hpBy}>
          <span>by</span>
          <img
            src={`${IMG}/${dev || `dv-${p.place.dev.k}-${variant}`}.webp`}
            style={devScale ? { height: `calc(22px * ${devScale})`, maxWidth: "none" } : undefined}
            alt={p.developer}
            width={p.place.dev.w}
            height={p.place.dev.h}
            loading="lazy"
            decoding="async"
          />
        </p>
      </div>
      <div className={styles.hpInfo} ref={infoRef}>
        <p className={styles.hpHead}>
          <span>{p.place.head}</span>
          {p.place.sub || "Luxury Residences"}
        </p>
        <p className={styles.hpLoc}>
          <PinIcon />
          {p.location}
        </p>
      </div>
    </div>
  );
}

// Developer logo CSS for special cases (see `dev` in heroProjects.js).
function devLogoClass(dev, isDarkTheme) {
  if (dev.v === "box") return styles.hxDevTile; // logo is its own coloured tile
  if (dev.v === "c" && !isDarkTheme) return styles.hxDevGlow; // colour logo on a dark photo
  return undefined;
}

// Desktop: logos and copy placed on the photo (see `place` in heroProjects.js).
function HeroOverlay({ p }) {
  const { place } = p;
  const sub = place.sub || "Luxury Residences";
  const isDarkTheme = place.theme === "dark";
  const inCorner = place.brand === "tl" || place.brand === "tr";
  const devVariant = place.dev.v || (isDarkTheme ? "c" : "w");

  const logos = (
    <>
      <img
        className={`${styles.hxLogo} ${place.logo.w / place.logo.h > 2 ? styles.logoWide : ""}`}
        src={`${IMG}/pl-${p.key}-${place.logo.v}.webp`}
        alt={`${p.name} logo`}
        width={place.logo.w}
        height={place.logo.h}
        loading="lazy"
        decoding="async"
      />
      <p className={styles.hxDev}>
        <span>by</span>
        <img
          src={`${IMG}/dv-${place.dev.k}-${devVariant}.webp`}
          className={devLogoClass(place.dev, isDarkTheme)}
          alt={p.developer}
          width={place.dev.w}
          height={place.dev.h}
          loading="lazy"
          decoding="async"
        />
      </p>
    </>
  );

  const brandClasses = [
    styles.hxBrand,
    place.brand === "tr" ? styles.hxBrandRight : "",
    place.brandStrong ? styles.hxStrong : "",
    isDarkTheme ? styles.hxDark : "",
  ];
  const copyClasses = [
    styles.hxCopy,
    place.info === "right" ? styles.hxRight : "",
    place.brand === "row" ? styles.hxRow : "",
    place.strong ? styles.hxStrong : "",
    isDarkTheme ? styles.hxDark : "",
  ];
  const copyPosition = { "--hx-top": place.top };
  if (place.x) copyPosition["--hx-x"] = place.x;

  return (
    <>
      {inCorner && (
        <div
          className={brandClasses.join(" ")}
          style={place.brandX ? { left: place.brandX } : undefined}
        >
          {logos}
        </div>
      )}
      <div className={copyClasses.join(" ")} style={copyPosition}>
        {!inCorner && <div className={styles.hxStackBrand}>{logos}</div>}
        <div className={styles.hxText}>
          <p className={styles.hxHead}>
            {place.head}
            <span>{sub}</span>
          </p>
          <p className={styles.hxPrice}>
            Price starting at <b>₹{p.price}*</b>
          </p>
          <p className={styles.hxLoc}>
            <PinIcon />
            {p.location}
          </p>
        </div>
      </div>
    </>
  );
}

function BrandAmbassadorSlide({ p, priority }) {
  return (
    <div className={styles.brandAmbassadorSlide}>
      <picture className={styles.brandAmbassadorPicture}>
        <source
          media="(min-width: 601px) and (max-width: 1180px)"
          srcSet={`/banner/banner-750x436.webp${PHOTO_VERSION}`}
          sizes="100vw"
        />
        <source
          media="(max-width: 600px)"
          srcSet={`${IMG}/brand-ambassador-portrait-640.webp 640w, ${IMG}/brand-ambassador-portrait-1120.webp 1120w`}
          sizes="100vw"
        />
        <source
          type="image/avif"
          srcSet={`${IMG}/brand-ambassador-d1920.avif${PHOTO_VERSION}`}
          sizes="100vw"
        />
        <img
          src={`${IMG}/brand-ambassador-d1920.webp${PHOTO_VERSION}`}
          srcSet={`${IMG}/brand-ambassador-d1920.webp${PHOTO_VERSION}`}
          sizes="100vw"
          alt="Inframantra brand ambassador Guru Randhawa. Real value. Expert guidance. 0% brokerage. 100% trust."
          className={styles.brandAmbassadorImg}
          draggable="false"
          width="1920"
          height="640"
          loading={priority ? "eager" : "lazy"}
          fetchpriority={priority ? "high" : "low"}
          decoding={priority ? "sync" : "async"}
        />
      </picture>
    </div>
  );
}

// Everything inside one slide. Also used by the Featured Project card.
export function HeroSlide({ p, priority = false, brandCycle }) {
  if (p.image) {
    return (
      <picture className={styles.concertArtwork}>
        <source
          media="(max-width: 768px)"
          srcSet={CONCERT_BANNER_MOBILE_SRCSET}
          sizes="100vw"
          width={780}
          height={650}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.concertBannerImg}
          src={p.image}
          srcSet={CONCERT_BANNER_DESKTOP_SRCSET}
          sizes={CONCERT_BANNER_DESKTOP_SIZES}
          alt="Saregama Live presents Sirra Era with Guru Randhawa. December 12, 2026, at JLN Stadium, New Delhi. Co-powered by Inframantra."
          width={1440}
          height={480}
          draggable="false"
          loading={priority ? "eager" : "lazy"}
          fetchpriority={priority ? "high" : "low"}
        />
      </picture>
    );
  }
  if (p.isBrand) {
    return (
      <>
        <BrandScene priority={priority} />
        <BrandCopy p={p} cycle={brandCycle} />
      </>
    );
  }
  if (p.isBrandImage) {
    return <BrandAmbassadorSlide p={p} priority={priority} />;
  }
  return (
    <>
      <HeroPicture p={p} priority={priority} />
      <HeroPoster p={p} />
      <HeroOverlay p={p} />
    </>
  );
}

// Class names for slide `index`: which one is showing, which is fading out.
export function slideClasses(index, active, prev) {
  return [
    styles.slide,
    index === active ? styles.isActive : "",
    index === prev ? styles.isPrev : "",
    index === active && prev === -1 ? styles.isInstant : "",
    // global hook for the brand slide's build-up animation (BrandSlide.module.css);
    // not on the instant take-over, which must match the finished base slide
    index === active && prev !== -1 ? "bsLive" : "",
  ].join(" ");
}

const BannerVideo = () => {
  // `active` = slide on screen, `prev` = slide fading out underneath it (-1 = none).
  const [{ active, prev }, setSlide] = useState({ active: 0, prev: -1 });
  const [cityIndex, setCityIndex] = useState(0);
  const [cityPaused, setCityPaused] = useState(false);
  const brandActive = SLIDES[active].isBrand;
  const activeLink = slideLink(SLIDES[active]);
  const arrowPosition = SLIDES[active].image ? styles.concertBannerArrow : "";
  const brandCycle = {
    index: cityIndex,
    running: brandActive && !cityPaused,
    onHover: setCityPaused,
  };

  // Mount neighbouring slides after first paint so their images can load before autoplay.
  const [showSlides, setShowSlides] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShowSlides(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Which rotating slides are in the page. Only the one on screen and its two
  // neighbours are needed (the next one so its photo is loaded before it fades
  // in, the previous one for the "previous" arrow). Mounting all 8 at once cost
  // a long main-thread task and 7 photo downloads while the page was still
  // loading. A slide stays mounted once added, so fades never lose a slide.
  const [mounted, setMounted] = useState(() => new Set([0, 1, SLIDES.length - 1]));
  useEffect(() => {
    const n = SLIDES.length;
    const wanted = [active - 1, active, active + 1].map((i) => (i + n) % n);
    setMounted((current) => {
      if (wanted.every((i) => current.has(i))) return current; // nothing new
      const next = new Set(current);
      wanted.forEach((i) => next.add(i));
      return next;
    });
  }, [active]);

  const goTo = (index) => {
    const next = (index + SLIDES.length) % SLIDES.length;
    if (SLIDES[next].isBrand) setCityIndex(0);
    setCityPaused(false);
    setShowSlides(true);
    setMounted((current) => current.has(next) ? current : new Set([...current, next]));
    setSlide(({ active: current }) => {
      return next === current ? { active: current, prev: -1 } : { active: next, prev: current };
    });
  };

  // Start autoplay on the opening slide. Give the current slide its full duration
  // again when the visitor returns to the tab or releases the banner.
  const holding = useRef(false);
  const [restart, setRestart] = useState(0);
  const restartClock = () => setRestart((n) => n + 1);
  useEffect(() => {
    if (document.hidden || (brandActive && cityPaused)) {
      return undefined;
    }
    const duration = brandActive ? BRAND_CITY_MS : SLIDES[active].durationMs || SLIDE_MS;
    const timer = setTimeout(() => {
      if (document.hidden || holding.current) return;
      if (brandActive && cityIndex + 1 < BRAND.places.length) {
        setCityIndex(cityIndex + 1);
      } else {
        goTo(active + 1);
      }
    }, duration);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, restart, cityIndex, cityPaused]);
  useEffect(() => {
    const onVisible = () => !document.hidden && restartClock();
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  // Swipe left/right on touch screens. A swipe must not also open the project.
  const touch = useRef({ startX: 0, swiped: false });
  const onTouchStart = (e) => {
    touch.current = { startX: e.touches[0].clientX, swiped: false };
    holding.current = true;
  };
  const resumeAfterTouch = () => {
    holding.current = false;
    restartClock();
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touch.current.startX;
    if (Math.abs(dx) > 40) {
      touch.current.swiped = true;
      goTo(active + (dx < 0 ? 1 : -1));
    }
    resumeAfterTouch();
  };
  const openProject = () => {
    if (touch.current.swiped) {
      touch.current.swiped = false;
      return;
    }
    if (activeLink) window.location.href = activeLink;
  };

  return (
    <>
      <div className={styles.demoBanner}>
        <div className={styles.slideshow}>
          {/* First slide, painted immediately (the page's main image). */}
          <div
            className={`${styles.slideBase} ${styles.concertBanner} bsLive bsBase`}
            style={{ "--mbg": SLIDES[0].mobile.bg }}
            aria-hidden={active !== 0}
          >
            <HeroSlide p={SLIDES[0]} priority />
          </div>

          {showSlides &&
            SLIDES.map((p, index) =>
              mounted.has(index) && !(index === 0 && active === 0 && prev === -1) ? (
                <div
                  key={p.key}
                  className={`${slideClasses(index, active, prev)} ${p.isBrandImage ? styles.slideBrandAmbassador : ""} ${p.image ? styles.concertBanner : ""}`}
                  style={{ "--mbg": p.mobile.bg }}
                  aria-hidden={index !== active}
                >
                  <HeroSlide p={p} brandCycle={p.isBrand ? brandCycle : undefined} />
                </div>
              ) : null
            )}
        </div>
      </div>

      {/* Tap/click area over the banner (stops above the search bar). */}
      <div
        className={activeLink ? styles.clickLayer : `${styles.clickLayer} ${styles.clickLayerStatic}`}
        onClick={openProject}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={resumeAfterTouch}
        role={activeLink ? "link" : undefined}
        aria-label={activeLink ? `Open ${SLIDES[active].name}` : undefined}
      />

      <SlideArrow
        direction="prev"
        label="Previous slide"
        className={`${styles.heroArrowLeft} ${arrowPosition}`}
        onClick={() => goTo(active - 1)}
      />
      <SlideArrow
        direction="next"
        label="Next slide"
        className={`${styles.heroArrowRight} ${arrowPosition}`}
        onClick={() => goTo(active + 1)}
      />
    </>
  );
};

export default BannerVideo;
