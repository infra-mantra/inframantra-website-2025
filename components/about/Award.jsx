"use client";

import React, { useRef } from "react";
import SwiperCore, { Navigation, Autoplay, EffectCoverflow } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import styles from "./AwardsSlider.module.css";

SwiperCore.use([Navigation, Autoplay, EffectCoverflow]);

const Award = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // Exact award items matching the reference layout: Experion (left), Channel Partner (center), Whiteland (right)
  const baseAwards = [
    {
      src: "https://inframantra.blr1.cdn.digitaloceanspaces.com/aboutus-page-awards/a3.jpg",
      title: "The Champions - Experion Developers",
    },
    {
      src: "https://inframantra.blr1.cdn.digitaloceanspaces.com/aboutus-page-awards/a1.jpg",
      title: "Honored as Channel Partner of the Year",
    },
    {
      src: "https://inframantra.blr1.cdn.digitaloceanspaces.com/aboutus-page-awards/a2.jpg",
      title: "Whiteland Celebrates InfraMantra Leadership",
    },
  ];

  // 9 items ensure seamless looping across all breakpoints without gaps
  const awardImages = [...baseAwards, ...baseAwards, ...baseAwards];

  return (
    <section className={styles.awardSectionWrapper} aria-label="Awards & Recognitions">
      <div className={styles.awardContainer}>
        <h2 className={styles.headingTitle}>Awards &amp; Recognitions</h2>

        {/* Custom Luxury Floating Navigation Buttons */}
        <button
          ref={prevRef}
          type="button"
          className={`${styles.navButton} ${styles.prevButton}`}
          aria-label="Previous Award"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          ref={nextRef}
          type="button"
          className={`${styles.navButton} ${styles.nextButton}`}
          aria-label="Next Award"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <div className={styles.swiperContainer}>
          <Swiper
            modules={[Navigation, Autoplay, EffectCoverflow]}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            effect="coverflow"
            centeredSlides={true}
            loop={true}
            initialSlide={1}
            speed={600}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 55,
              modifier: 1,
              slideShadows: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1.22, spaceBetween: 14 },
              640: { slidesPerView: 2.15, spaceBetween: 18 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {awardImages.map((item, index) => (
              <SwiperSlide key={index}>
                <div className={styles.slideCard}>
                  <img
                    src={item.src}
                    alt={item.title || `Inframantra Award ${index + 1}`}
                    className={styles.slideImages}
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Award;
