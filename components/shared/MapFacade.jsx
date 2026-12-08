import React, { useEffect, useRef, useState } from "react";
import styles from "./MapFacade.module.css";

export const OFFICE_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14032.085916196966!2d77.0413113!3d28.4487689!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d193e2433c0cf%3A0xef40ba926f65e0ec!2sINFRAMANTRA!5e0!3m2!1sen!2sin!4v1731478063313!5m2!1sen!2sin";

const cities = [
  { name: "Mohali", lon: 76.72, lat: 30.7, labelX: 249, labelY: 43 },
  { name: "Noida", lon: 77.39, lat: 28.54, labelX: 284, labelY: 68 },
  { name: "Jaipur", lon: 75.79, lat: 26.91, labelX: 130, labelY: 91 },
  { name: "Pune", lon: 73.86, lat: 18.52, labelX: 121, labelY: 160 },
  // Use the office coordinates from the interactive Gurgaon map.
  { name: "Gurgaon", lon: 77.0413113, lat: 28.4487689, labelX: 248, labelY: 110, featured: true },
];

// Crop bounds in the original 3600 × 1800 NASA image, at 10 pixels per degree.
const nightMapCrop = { left: 2320, top: 510, width: 500, height: 250 };

export default function MapFacade({ width = 560, height = 300, className = "" }) {
  const [selectedCity, setSelectedCity] = useState(null);
  const [visible, setVisible] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const previewRef = useRef(null);
  const backRef = useRef(null);
  const triggerRef = useRef(null);

  const openCity = (city, event) => {
    triggerRef.current = event.currentTarget.dataset.city;
    setSelectedCity(city);
  };

  useEffect(() => {
    if (selectedCity) {
      backRef.current?.focus();
    } else if (triggerRef.current) {
      previewRef.current?.querySelector(`[data-city="${triggerRef.current}"]`)?.focus();
    }
  }, [selectedCity]);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(previewRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`${styles.mfMap} ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {selectedCity ? (
        <>
          <iframe
            title={selectedCity.featured ? "Inframantra Gurgaon office" : `${selectedCity.name} city map`}
            src={selectedCity.featured
              ? OFFICE_MAP_EMBED
              : `https://www.google.com/maps?q=${selectedCity.lat},${selectedCity.lon}&z=12&output=embed`}
            width={width}
            height={height}
            className={styles.mfFrame}
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <button
            ref={backRef}
            type="button"
            className={`${styles.mfHint} ${styles.mfBack}`}
            onClick={() => setSelectedCity(null)}
          >
            Back to cities
          </button>
        </>
      ) : (
        <div ref={previewRef} className={styles.mfPreview}>
          {/* NASA Earth Observatory, Black Marble 2016 global color composite, cropped around India. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/maps/world-at-night.webp"
            className={styles.mfNightImage}
            width={nightMapCrop.width}
            height={nightMapCrop.height}
            alt=""
            loading="lazy"
            decoding="async"
            ref={(image) => { if (image?.complete) setImageReady(true); }}
            onLoad={() => setImageReady(true)}
            onError={() => setImageReady(true)}
          />
          <svg
            viewBox="0 0 400 200"
            className={styles.mfWorldOverlay}
            data-reveal-cities={visible && imageReady}
            role="group"
            aria-label="Explore our cities on the map"
          >
            {cities.map((city, index) => {
              const { name, lon, lat, labelX, labelY, featured } = city;
              const x = (((lon + 180) * 10 - nightMapCrop.left) * 400) / nightMapCrop.width;
              const y = (((90 - lat) * 10 - nightMapCrop.top) * 200) / nightMapCrop.height;
              const direction = Math.sign(labelX - x);
              const endX = labelX - direction * 5;
              return (
                <g
                  key={name}
                  className={featured ? styles.mfFeaturedCity : styles.mfCity}
                  style={{ "--mf-city-index": index }}
                  role="button"
                  tabIndex={0}
                  data-city={name}
                  aria-label={featured ? "Open Gurgaon office map" : `Explore ${name} on the map`}
                  onClick={(event) => openCity(city, event)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openCity(city, event);
                    }
                  }}
                >
                  <path d={`M${x} ${y} Q${x + direction * 24} ${labelY} ${endX} ${labelY}`} />
                  <circle cx={x} cy={y} r={featured ? 2.1 : 1.1} />
                  <rect x={direction > 0 ? labelX - 5 : labelX - 70} y={labelY - 15} width="75" height="30" rx="6" />
                  <text x={labelX} y={labelY} dy="0.32em" textAnchor={direction > 0 ? "start" : "end"}>
                    {name}
                  </text>
                </g>
              );
            })}
          </svg>
          <button
            type="button"
            className={styles.mfHint}
            data-city="office"
            onClick={(event) => openCity(cities.find((city) => city.featured), event)}
          >
            Open office map
          </button>
        </div>
      )}
    </div>
  );
}
