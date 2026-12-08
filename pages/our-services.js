import React from "react";
import Link from "next/link";
import { FaHandshake } from "react-icons/fa";
import Wrapper from "../components/shared/Wrapper.jsx";
import BrandingBanner from "../components/shared/BrandingBanner.jsx";
import FeaturePreview from "../components/shared/FeaturePreview.jsx";
import { CUSTOMER_COUNT_LABEL, DEVELOPER_PARTNER_COUNT_LABEL } from "../components/lib/siteConfig.js";
import styles from "./our-services.module.css";

const SERVICES_DATA = [
  {
    id: "consultancy",
    tag: "01 • Consultancy",
    title: "Consultancy",
    desc: "Get valuable insights and personalised advice from our real estate consultants, who will help you out in exploring the best options, and finalise your dream home.",
    features: [
      "Market analysis and insights across prime residential corridors.",
      "Assistance with Legal and Regulatory Requirements and RERA verification.",
      "Investment Optimization Strategies tailored to budget and capital appreciation goals.",
      "Personalized Real Estate Advice centered 100% on your family's lifestyle needs.",
      "Customized Solutions for Buying, Selling, or Leasing Properties.",
    ],
    img: "/services/ai-consultancy-1280.webp",
    alt: "Inframantra Strategic Real Estate Consultancy",
  },
  {
    id: "site-visits",
    tag: "02 • Site Visit",
    title: "Site Visit",
    desc: "Explore your dream home with our property experts and understand every detail like surroundings, locality, and all the amenities of the project.",
    features: [
      "Guided on-ground property walkthrough with senior real estate consultants.",
      "Detailed briefing on micro-market trends, road connectivity, and upcoming infrastructure.",
      "Comprehensive inspection of project master layout, construction quality, and amenities.",
      "Comparative locality audits across top residential developments in the area.",
    ],
    img: "/services/ai-site-visit-1280.webp",
    alt: "Inframantra Property Site Visit Tour",
  },
  {
    id: "documentation",
    tag: "03 • Documentation",
    title: "Documentation",
    desc: "Simplify your paperwork with our expert help, ensuring a smooth, hassle-free transaction at every step, so that you can experience efficiency and ease like never before.",
    features: [
      "End-to-end documentation handling for a smooth, hassle-free transaction at every step.",
      "Exhaustive title deed verification, encumbrance checks, and RERA approval audits.",
      "Detailed scrutiny of builder-buyer agreements to safeguard your legal interests.",
      "Seamless coordination for stamp duty, registration appointments, and official records.",
    ],
    img: "/services/documentation-paperwork-1280.webp",
    alt: "Inframantra Legal Documentation and Paperwork Verification",
  },
  {
    id: "developer-coordination",
    tag: "04 • Developer Coordination",
    title: "Developer Coordination",
    desc: "Easily connect with developers through our premium services, timely updates and smooth communication throughout your home-buying journey. We ensure a streamlined experience from start to finish!",
    features: [
      "Direct, single-window connection with India's leading tier-1 builders and developers.",
      "Timely construction milestone updates and transparent project delivery schedules.",
      "Preferential access to high-floor inventory, preferred layouts, and flexible payment plans.",
      "Smooth, organized communication from initial booking through final allotment.",
    ],
    img: "/services/developer-coordination-1280.webp",
    alt: "Inframantra Developer Coordination and Liaison",
  },
  {
    id: "home-loans",
    tag: "05 • Home Loan Assistance",
    title: "Home Loan Assistance",
    desc: "We offer various home loan solutions from top loan providers that are tailored to your needs, so that you can secure the best offers and terms for your home loan.",
    features: [
      "Tailored home loan solutions from India's premier banking and financial partners",
      "Assistance in securing the most competitive interest rates and favorable tenure options.",
      "Doorstep documentation collection with streamlined, fast-track loan sanctioning.",
      "Transparent comparison of bank processing terms, subsidy eligibility, and pre-payment rules.",
    ],
    img: "/services/home-loan-planning-1280.webp",
    alt: "Inframantra Home Loan Assistance and Mortgage Solutions",
  },
  {
    id: "key-handover",
    tag: "06 • Key Handover",
    title: "Key Handover",
    desc: "Experience a smooth key handover, where each and every detail is managed to ensure a smooth and effortless move-in to your dream home.",
    features: [
      "Rigorous pre-delivery snagging inspection to verify builder commitments and finishes.",
      "Complete liaison for maintenance handoff, utility connections, and resident onboarding.",
      "Effortless, seamless move-in coordination managed with utmost care for your family.",
      "A memorable, celebratory key handover ceremony welcoming you to your new sanctuary.",
    ],
    img: "/services/key-handover-1280.webp",
    alt: "Inframantra Key Handover and Move-in Experience",
  },
  {
    id: "resale-services",
    tag: "07 • Resale Services",
    title: "Resale Services",
    desc: "Unlock your property's value with InfraMantra's premium resale services offering top-notch marketing, seamless negotiations, and full legal support. Sell faster and smarter with us!",
    features: [
      "Top-notch digital marketing and targeted campaigns to unlock your property's true value.",
      "Direct matching with our extensive network of pre-verified, high-intent property buyers.",
      "Seamless, expert negotiations to ensure optimal pricing and secure transaction terms.",
      "Complete legal, documentation, and registry escrow support to sell faster and smarter.",
    ],
    img: "/services/resale-apartment-interior-1280.webp",
    alt: "Inframantra Premium Resale and Asset Management Services",
  },
];

function ServiceCard({ service, reverse = false, step }) {
  return (
    <article
      id={service.id}
      className={`${styles.srvItem} ${step ? styles.srvAssistanceStep : reverse ? styles.srvItemReverse : ""}`}
    >
      <div className={styles.srvItemMedia}>
        <img
          className={styles.srvItemImg}
          src={service.img}
          alt={service.alt}
          width={640}
          height={400}
          loading="lazy"
        />
      </div>

      {step && <span className={styles.srvStepNumber} aria-hidden="true">{String(step).padStart(2, "0")}</span>}

      <div className={styles.srvItemContent}>
        {!step && <span className={styles.srvItemTag}>{service.tag}</span>}
        <h3 className={styles.srvItemTitle}>{service.title}</h3>
        <p className={styles.srvItemDesc}>{service.desc}</p>

        <FeaturePreview
          features={service.features}
          listClass={styles.srvFeatureList}
          itemClass={styles.srvFeatureItem}
          checkClass={styles.srvFeatureCheck}
        />

        <Link href="/contact-us">
          <a className={styles.srvItemActionBtn}>Inquire About {service.title} →</a>
        </Link>
      </div>
    </article>
  );
}

function ServicesPage() {
  const [consultancy, siteVisit] = SERVICES_DATA;
  const assistanceSteps = SERVICES_DATA.slice(2, -1);
  const resale = SERVICES_DATA[SERVICES_DATA.length - 1];

  return (
    <Wrapper
      title="Our Services - Home loans, Interiors, Property Buying and Management"
      description="INFRAMANTRA is a real estate proptech advisory firm that helps build value in residential properties. We work with leading builders in Gurgaon, Pune, and Noida."
      keywords="Home Loans, Home Interiors, Property Buying, Property Management, Real Estate Services"
    >
      <div className={styles.srvPageWrapper}>
        {/* ================= OFFICIAL BRANDING BANNER (SAME AS ABOUT US) ================= */}
        <div className={styles.srvBrandingBannerContainer}>
          <BrandingBanner className={styles.srvBrandingBannerImg} />
        </div>

        {/* ================= INTRO INFO SECTION (TEXT ONLY, NO IMAGE) ================= */}
        <div className={styles.srvInfoContainer}>
          <div>
            <h1 className={styles.srvInfoTitle}>OUR SERVICES</h1>
          </div>
          <p className={styles.srvInfoText}>
            INFRAMANTRA is a real estate proptech advisory firm that helps build value in residential
            properties. We work with leading builders in Gurgaon, Pune, and Noida.
          </p>

          <div className={styles.srvInfoBadges}>
            <span className={styles.srvBadgePill}>
              <span className={styles.srvBadgeIcon}>★</span>
              <strong>{DEVELOPER_PARTNER_COUNT_LABEL}</strong> Developer Partners
            </span>
            <span className={styles.srvBadgePill}>
              <span className={styles.srvBadgeIcon}>✔</span>
              <strong>{CUSTOMER_COUNT_LABEL}</strong> Happy Customers
            </span>
            <span className={styles.srvBadgePill}>100% RERA Approved</span>
            <span className={styles.srvBadgePill}>Zero Advisory Brokerage</span>
          </div>
        </div>

        <div className={styles.srvContainer}>
          <div className={styles.srvList}>
            <ServiceCard service={consultancy} />
            <ServiceCard service={siteVisit} reverse />

            <section className={styles.srvAssistance} aria-labelledby="seamless-assistance">
              <header className={styles.srvAssistanceHeader}>
                <h2 id="seamless-assistance">
                  <FaHandshake aria-hidden="true" /> Seamless Assistance
                </h2>
                <p>
                  From home loan assistance to key handover, we help you through each step so you
                  can settle into your new home with ease.
                </p>
              </header>
              <ol className={styles.srvAssistanceList} role="list">
                {assistanceSteps.map((service, index) => (
                  <li key={service.id}><ServiceCard service={service} step={index + 1} /></li>
                ))}
              </ol>
            </section>

            <ServiceCard service={resale} />
          </div>

          {/* ================= CTA BANNER ================= */}
          <section className={styles.srvCtaBanner}>
            <div className={styles.srvCtaOverlay} />
            <div className={styles.srvCtaContent}>
              <span className={styles.srvCtaEyebrow}>Connect With Us</span>
              <h2 className={styles.srvCtaTitle}>Ready to Find Your Dream Home?</h2>
              <p className={styles.srvCtaText}>
                Get valuable insights and personalised advice from our real estate consultants to finalise your dream home.
              </p>
              <Link href="/contact-us">
                <a className={styles.srvCtaBtn}>Contact Now →</a>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </Wrapper>
  );
}

export default ServicesPage;
