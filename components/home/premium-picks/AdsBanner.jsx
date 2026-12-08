"use client";

import React, { useState, useEffect, useRef } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import styles from "./AdsBanner.module.css";
import { PHOTO_VERSION, PROJECTS } from "../heroProjects";

/*
  Home "Featured Project" card, using the photography and project details
  from the homepage hero.
  Changes every 5s, but only while the card is on screen (it waits on the
  first slide until the visitor scrolls to it). Hovering, or holding a finger
  on it, pauses it. Arrows and swipe work too.
*/

const SLIDE_MS = 5000;

function AdsBanner() {
  // `active` = slide on screen, `prev` = slide fading out underneath it (-1 = none).
  const [{ active, prev }, setSlide] = useState({ active: 0, prev: -1 });

  // Slides 2-8 mount only once the card is near the screen.
  const [allMounted, setAllMounted] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const cardRef = useRef(null);
  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined") return setAllMounted(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setAllMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(card);
    // "on screen" = at least a third of the card is visible
    const visible = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      threshold: 0.35,
    });
    visible.observe(card);
    return () => {
      observer.disconnect();
      visible.disconnect();
    };
  }, []);

  const goTo = (index) => {
    setAllMounted(true);
    setSlide(({ active: current }) => {
      const next = (index + PROJECTS.length) % PROJECTS.length;
      return next === current ? { active: current, prev: -1 } : { active: next, prev: current };
    });
  };

  // Auto-advance every 5s while on screen; paused while hovered or held.
  const [paused, setPaused] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  useEffect(() => {
    if (!onScreen || paused || hasFocus) return;
    const timer = setTimeout(() => {
      if (!document.hidden) goTo(active + 1);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onScreen, paused, hasFocus, active]);

  // Swipe left/right on touch screens. A swipe must not also open the project.
  const touch = useRef({ startX: 0, swiped: false });
  const onTouchStart = (e) => {
    touch.current = { startX: e.touches[0].clientX, swiped: false };
    setPaused(true);
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touch.current.startX;
    if (Math.abs(dx) > 40) {
      touch.current.swiped = true;
      goTo(active + (dx < 0 ? 1 : -1));
    }
    setPaused(false);
  };
  const onSlideClick = (e) => {
    if (touch.current.swiped) {
      touch.current.swiped = false;
      e.preventDefault();
    }
  };

  const project = PROJECTS[active];
  const { logo, dev } = project.place;
  const developerVariant = dev.v || "c";

  return (
    <section className={styles.imgContainer} aria-label="Featured projects">
      <h2 className={styles.title}>Featured <span>Projects</span></h2>
      <div
        className={styles.projectCard}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
        onFocus={() => setHasFocus(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHasFocus(false);
        }}
      >
        <div
          ref={cardRef}
          className={styles.projectMedia}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => setPaused(false)}
        >
          {PROJECTS.map((p, index) =>
            !allMounted && index > 0 ? null : (
              <a
                key={p.key}
                href={`/property/${p.slug}`}
                onClick={onSlideClick}
                className={`${styles.projectSlide} ${index === active ? styles.activeSlide : ""} ${index === prev ? styles.previousSlide : ""}`}
                aria-hidden={index !== active}
                tabIndex={index === active ? 0 : -1}
                aria-label={`${p.name}, explore project`}
              >
                <picture>
                  <source
                    media="(max-width: 640px)"
                    srcSet={`/banner/hero/${p.key}-m780.webp${PHOTO_VERSION} 780w, /banner/hero/${p.key}-m1170.webp${PHOTO_VERSION} 1170w`}
                    sizes="calc(100vw - 32px)"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/banner/hero/${p.key}-d1440.webp${PHOTO_VERSION}`}
                    alt=""
                    width={1440}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </picture>
              </a>
            )
          )}
          <div className={styles.projectBranding}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.projectLogo}
              src={`/banner/hero/pl-${project.key}-${logo.v}.webp`}
              alt={`${project.name} logo`}
              width={logo.w}
              height={logo.h}
              loading="lazy"
            />
          </div>
        </div>
        <div className={styles.projectDetails}>
          <h3 className={styles.projectName}>{project.name}</h3>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.developerLogo} ${developerVariant === "w" ? styles.lightDeveloperLogo : ""}`}
            src={`/banner/hero/dv-${dev.k}-${developerVariant}.webp`}
            alt={`${project.developer} logo`}
            width={dev.w}
            height={dev.h}
            loading="lazy"
          />
          <p className={styles.projectLocation}><FiMapPin aria-hidden="true" /> {project.location}</p>
          <dl className={styles.projectFacts}>
            <div>
              <dt>Configurations</dt>
              <dd>{project.place.head}</dd>
            </div>
            <div>
              <dt>Starting at</dt>
              <dd>₹{project.price}</dd>
            </div>
          </dl>
          <a className={styles.projectLink} href={`/property/${project.slug}`}>
            Explore project <FiArrowUpRight aria-hidden="true" />
          </a>
          <div className={styles.projectNavigation} role="group" aria-label="Featured project navigation">
            <button type="button" aria-label="Previous featured project" onClick={() => goTo(active - 1)}>
              <FiChevronLeft aria-hidden="true" />
            </button>
            <span aria-label={`Project ${active + 1} of ${PROJECTS.length}`}>
              {active + 1} / {PROJECTS.length}
            </span>
            <button type="button" aria-label="Next featured project" onClick={() => goTo(active + 1)}>
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdsBanner;
