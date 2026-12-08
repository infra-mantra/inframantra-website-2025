import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import s from "./DeveloperShowcase.module.css";
import { optimizedSrc } from "../lib/imageUrl.js";

function DeveloperLogo({ image, name }) {
  const [src, setSrc] = useState(() => optimizedSrc(image, 256, 72));

  if (!src) return <span className={s.dsxLogoFallback}>{name}</span>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setSrc(src === image ? "" : image)}
    />
  );
}

export default function DeveloperShowcase() {
  const headingId = useId();
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const hovered = useRef(false);
  const gesture = useRef(false);
  const [near, setNear] = useState(false);
  const [devs, setDevs] = useState([]);

  useEffect(() => {
    const section = rootRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px 0px" });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;

    let active = true;
    import("../lib/ajax1.js")
      .then(({ default: Ajax1 }) => Ajax1({ url: "/developer?page=1&limit=24" }))
      .then((response) => {
        if (!active) return;
        const list = response?.data?.data?.developers;
        if (!Array.isArray(list)) return;

        const seen = new Set();
        setDevs(list.filter((developer) => {
          const name = (developer?.name || "").trim().toLowerCase();
          if (!developer?.developerImg || !name || name === "aura the world" || seen.has(name)) {
            return false;
          }
          seen.add(name);
          return true;
        }));
      })
      .catch(() => {
        // Keep the reserved space if the developer feed is unavailable.
      });

    return () => { active = false; };
  }, [near]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || devs.length < 2) return;

    let visible = typeof IntersectionObserver === "undefined";
    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer?.observe(track);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || reducedMotion.matches || hovered.current ||
          gesture.current || track.contains(document.activeElement)) return;

      const end = track.scrollWidth - track.clientWidth;
      if (end <= 1) return;
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      const position = Math.abs(track.scrollLeft);
      const direction = getComputedStyle(track).direction === "rtl" ? -1 : 1;
      track.scrollTo({
        left: position >= end - 2 ? 0 : direction * Math.min(end, position + Math.abs(step)),
        behavior: position >= end - 2 ? "auto" : "smooth",
      });
    }, 3200);

    return () => {
      window.clearInterval(timer);
      observer?.disconnect();
    };
  }, [devs.length]);

  return (
    <section ref={rootRef} className={s.dsxSection} aria-labelledby={headingId}>
      <h2 id={headingId} className={s.dsxTitle}>
        Our Developer <span>Partners</span>
      </h2>

      <ul
        ref={trackRef}
        className={s.dsxTrack}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") hovered.current = true; }}
        onPointerLeave={() => { hovered.current = false; }}
        onTouchStart={() => { gesture.current = true; }}
        onTouchEnd={() => { gesture.current = false; }}
        onTouchCancel={() => { gesture.current = false; }}
      >
        {devs.map((developer) => (
          <li key={developer._id || developer.name}>
            <Link href={`/property-listing/developer/${encodeURIComponent(developer.name)}`}>
              <a className={s.dsxTile} title={developer.name}>
                <DeveloperLogo image={developer.developerImg} name={developer.name} />
              </a>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
