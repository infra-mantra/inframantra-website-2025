"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./AboutUs.module.css";
import RightSlideModal from "../property-detail/Modal.jsx";

const AboutUsPageHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const BannerImage = "/banner/banner-2000x436.webp";

  const MobileBannerImage = "/banner/banner-750x436.webp";

  // Full text content to show inside modal
  const fullText = (
    <>
      <span className={styles.highlightName}>Shiwang Suraj</span> and{" "}
      <span className={styles.highlightName}>Garvit Tiwari</span> bring together a powerful blend of
      entrepreneurial vision and financial expertise as the driving forces behind InfraMantra India
      Pvt. Ltd.
      <br />
      <br />
      With over a decade of cross-industry experience, Shiwang began his entrepreneurial journey in
      2015 as Co-founder of Zapplon, transforming corporate transport solutions with innovation and
      operational excellence. His strengths in sales, marketing, and operations laid the foundation
      for building scalable, value-driven ventures.
      <br />
      <br />
      Complementing this vision, Garvit brings more than 14 years of experience in banking and
      finance, having worked with leading institutions such as HDFC Bank, IndusInd Bank, Yes Bank,
      and Kotak Bank. A Gold Medalist in IT, he has driven growth across corporate banking and
      wealth management verticals.
      <br />
      <br />
      Together, their combined expertise in strategy, finance, and market development positions
      InfraMantra as a dynamic and trusted name in the real estate industry.
    </>
  );

  return (
    <>
      <div className={styles.aboutUsPageWrapper}>
        {/* Banner */}
        <div className={styles.aboutUsPageHeaderImgContainer}>
          <picture className={styles.aboutUsPageHeaderImg}>
            <source
              media="(max-width: 767px)"
              srcSet={MobileBannerImage}
              width="750"
              height="436"
            />
            <img
              src={BannerImage}
              alt="Inframantra Real Estate Guidance Banner"
              className={styles.aboutUsPageHeaderImg}
              width="2000"
              height="436"
              fetchpriority="high"
            />
          </picture>
        </div>

        {/* About us Intro Text */}
        <div className={styles.aboutUsContainer}>
          <div>
            <h2 className={styles.headingTitleAbout}>About us</h2>
          </div>
          <div className={styles.storyText_about}>
            Inframantra is one of India’s leading proptech advisory firms, dedicated to guiding
            clients seamlessly through the process of searching, discovering, purchasing, and
            managing properties from top real estate developers, while also helping build a
            rewarding investment portfolio. <br />
            <br />
            Anchored in a process-driven approach, we ensure every home-buying experience is deeply
            customer-centric, and transparent. Experience a new benchmark in property advisory with
            Inframantra-where expertise meets excellence, and your aspirations find their perfect
            home.
          </div>
        </div>

        {/* ================= OUR STORY SECTION (SERVICE CARD ARCHITECTURE) ================= */}
        <section className={styles.storySectionWrapper} aria-labelledby="our-story-heading">
          <div className={styles.sectionHeader}>
            <h2 id="our-story-heading" className={styles.headingTitleStory}>
              Our Story
            </h2>
          </div>

          <article className={styles.storyCard}>
            {/* Compact Media Box (Max 320px, Height 210px) */}
            <div className={styles.storyMedia}>
              <picture>
                <source type="image/webp" srcSet="/aboutUs/ourStory-landscape.webp" />
                <img
                  className={styles.storyImg}
                  src="/aboutUs/ourStory-landscape.jpg"
                  alt="Shiwang Suraj & Garvit Tiwari - Founders"
                  width={640}
                  height={420}
                  loading="lazy"
                />
              </picture>
            </div>

            {/* Content Side with Tag, Title, Desc, Features & Action Button */}
            <div className={styles.storyCardContent}>
              <span className={styles.storyCardTag}>Leadership • Founders</span>
              <h3 className={styles.storyCardTitle}>Shiwang Suraj &amp; Garvit Tiwari</h3>
              <p className={styles.storyCardDesc}>
                <Link href="/team/shiwang-suraj">
                  <a className={styles.highlightName}>Shiwang Suraj</a>
                </Link>{" "}
                and{" "}
                <Link href="/team/garvit-tiwari">
                  <a className={styles.highlightName}>Garvit Tiwari</a>
                </Link>{" "}
                bring together a powerful blend of entrepreneurial vision and financial expertise as
                the driving forces behind InfraMantra India Pvt. Ltd. With over a decade of
                cross-industry experience across corporate transport, banking, and wealth management,
                their combined expertise positions InfraMantra as a dynamic and trusted name in real estate.
              </p>

              <ul className={styles.storyFeatureList}>
                <li className={styles.storyFeatureItem}>
                  <span className={styles.storyFeatureCheck}>✔</span>
                  <span>Co-founded by proven leaders in proptech innovation, sales, and operations.</span>
                </li>
                <li className={styles.storyFeatureItem}>
                  <span className={styles.storyFeatureCheck}>✔</span>
                  <span>14+ years financial and wealth management acumen across tier-1 banking institutions.</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className={styles.storyActionBtn}
                aria-label="Read full story"
              >
                Read Full Story →
              </button>
            </div>
          </article>
        </section>
      </div>

      {/* Modal showing full text */}
      <RightSlideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Our Story"
        name="about us page"
      >
        <p className={styles.storyText}>{fullText}</p>
      </RightSlideModal>
    </>
  );
};

export default AboutUsPageHeader;
