"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import PropertyCard from "../../shared/PropertyCard.jsx";
import CitySelector from "./CitySelector.jsx";
import { PremiumCardsSkeleton } from "../HomeSkeletons.jsx";
import styles from "./PremiumPicksSection.module.css";
import { useRouter } from "next/router";
import { useAutoplayWhenVisible } from "../../shared/useAutoplayWhenVisible";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function PremiumPicksSection({
  data = [],
  loading,
  onUpdate,
  selectedCity,
  detectedCity,
  locationStatus,
}) {
  const router = useRouter();
  const onSwiper = useAutoplayWhenVisible();

  const handleCityChange = (city) => {
    onUpdate(city);
  };

  const handleViewMore = () => {
    router.push(`/property-listing/city/${selectedCity.toLowerCase()}`);
  };

  return (
    <div className={styles.premiumPicksContainer}>
      <div className={styles.premiumContentWrapper}>
        {/* Header */}
        <div className={styles.premiumSectionHeader}>
          <h1 className={styles.premiumMainTitle}>
            Premium <span>Picks</span>
          </h1>
        </div>

        {/* Location Status */}
        {locationStatus === "detecting" && (
          <div className={styles.premiumLocationStatus}>🌍 Detecting your location...</div>
        )}

        {locationStatus === "found" && detectedCity && (
          <div className={styles.premiumLocationStatus}>
            📍{" "}
            {detectedCity === selectedCity
              ? `Showing properties near you (${detectedCity})`
              : `We detected you're in ${detectedCity}`}
          </div>
        )}

        {/* City Selector and View All Header Row */}
        <div className={styles.premiumHeaderRow}>
          <div className={styles.premiumCitySelectorContainer}>
            <CitySelector selectedCity={selectedCity} onCityChange={handleCityChange} />
          </div>
          <button
            type="button"
            className={`${styles.localityViewMoreButton} ${styles.viewAllDesktop}`}
            onClick={handleViewMore}
            aria-label={`View all properties in ${selectedCity}`}
          >
            View All
          </button>
        </div>

        {/* Swiper Carousel — skeleton cards while a city's data loads */}
        {loading ? (
          <PremiumCardsSkeleton />
        ) : (
          data.length > 0 && (
            <div className={styles.premiumCarouselContainer}>
              {/* Custom Arrows */}
              <div className={`${styles.arrow} ${styles.prev}`}>
                <FiChevronLeft />
              </div>
              <div className={`${styles.arrow} ${styles.next}`}>
                <FiChevronRight />
              </div>

              <Swiper
                key={selectedCity}
                onSwiper={onSwiper}
                modules={[Navigation, Pagination, Autoplay]}
                navigation={{
                  prevEl: `.${styles.prev}`,
                  nextEl: `.${styles.next}`,
                }}
                spaceBetween={20}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                touchStartPreventDefault={false}
                breakpoints={{
                  320: { slidesPerView: 1.5, spaceBetween: 16 },
                  480: { slidesPerView: 1.8, spaceBetween: 16 },
                  768: { slidesPerView: 2.5, spaceBetween: 20 },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 24,
                  },
                }}
                loop={data.length > 4}
                grabCursor
              >
                {data.map((property) => (
                  <SwiperSlide key={property._id}>
                    <PropertyCard property={property} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )
        )}

        <button
          type="button"
          className={`${styles.localityViewMoreButton} ${styles.viewAllMobile}`}
          onClick={handleViewMore}
          aria-label={`View all properties in ${selectedCity}`}
        >
          View All
        </button>

      </div>
    </div>
  );
}
