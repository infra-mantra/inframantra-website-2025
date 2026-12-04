import React from "react";

import PremiumPicksSection from "../home/premium-picks/PropertyCard.jsx";
import { PremiumCardsSkeleton } from "../home/HomeSkeletons.jsx";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// Card look for this section only; the card is shared with the home page.
import sim from "./PremiumPropertyList.module.css";
import { useAutoplayWhenVisible } from "../shared/useAutoplayWhenVisible";

function PremiumProperty({ properties = [], loading = false }) {
  const premiumProperties = properties;
  const onSwiper = useAutoplayWhenVisible();

  // While loading → show a skeleton (keep the heading so the section reads the same).
  if (loading) {
    return (
      <div className="slider-wrapper-similar">
        <div className="slide-wrapper" style={{ padding: "20px", paddingBottom: "0px" }}>
          <h2 className="Header">Similar Properties</h2>
          <PremiumCardsSkeleton />
        </div>
      </div>
    );
  }

  // Loaded but nothing to show → render nothing.
  if (!premiumProperties.length) return null;

  return (
    <div className={`slider-wrapper-similar ${sim.similar}`}>
      <div className="slide-wrapper" style={{ padding: "20px", paddingBottom: "0px" }}>
        <h2 className="Header">Similar Properties</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          onSwiper={onSwiper}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            320: { slidesPerView: 1.2, spaceBetween: 16 },
            480: { slidesPerView: 1.6, spaceBetween: 16 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          loop={premiumProperties.length > 4}
          grabCursor
        >
          {premiumProperties.map((property) => (
            <SwiperSlide key={property._id || property.id || property.slug}>
              <PremiumPicksSection property={property} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default PremiumProperty;
