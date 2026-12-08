import React from "react";
import styles from "./WhyChooseUsSection.module.css";
import { CUSTOMER_COUNT_LABEL, DEVELOPER_PARTNER_COUNT_LABEL } from "../../lib/siteConfig.js";

const PILLARS = [
  {
    id: "rera",
    tag: "Zero-Risk Guarantee",
    title: "100% Verified RERA Projects",
    desc: "Every residential and commercial project is thoroughly vetted by our in-house legal team for clean title deeds, statutory approvals, and builder delivery track record.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "brokerage",
    tag: "Direct Builder Pricing",
    title: "₹0 Brokerage on New Bookings",
    desc: "Experience complete end-to-end advisory, VIP site tours, paperwork facilitation, and home loan assistance with 0% brokerage fees charged to buyers.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
        <path d="M12 18V6" />
      </svg>
    ),
  },
  {
    id: "experts",
    tag: "15+ Years NCR Experience",
    title: "#RealEstateKeRealExperts Advisory",
    desc: "Unbiased, data-driven micro-market analysis, accurate price trend tracking, and infrastructure growth forecasts to ensure maximum long-term capital appreciation.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
        <circle cx="19" cy="9" r="2" />
      </svg>
    ),
  },
  {
    id: "exclusive",
    tag: "Pre-Launch Privilege",
    title: "Exclusive Developer Access & Pricing",
    desc: "Direct builder tie-ups with DLF, Godrej, Sobha, Whiteland, and Tulip ensure preferential unit allocation, first-look floor plans, and locked-in pre-launch discounts.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
      </svg>
    ),
  },
  {
    id: "concierge",
    tag: "Chauffeur-Driven Service",
    title: "Complimentary VIP Site Visits",
    desc: "Hassle-free, private luxury cab pick-up and drop-off service for you and your family to tour shortlisted projects comfortably and safely at your preferred time.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="9" rx="2" />
        <path d="m5 11 2-5h10l2 5" />
        <circle cx="7.5" cy="16.5" r="1.5" />
        <circle cx="16.5" cy="16.5" r="1.5" />
      </svg>
    ),
  },
  {
    id: "handover",
    tag: "Lifetime Partnership",
    title: "End-to-End Handover & Loan Support",
    desc: "From smooth banking home loan sanctions at competitive interest rates to builder buyer agreement registrations and final key possession, we walk every step with you.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

const TRUST_STATS = [
  { value: CUSTOMER_COUNT_LABEL, label: "Happy Homeowners", gold: true },
  { value: "₹3,000+ Cr", label: "Property Delivered", gold: false },
  { value: DEVELOPER_PARTNER_COUNT_LABEL, label: "Tier-1 Developers", gold: false },
  { value: "4.9 / 5.0", label: "★ Client Rating", gold: true },
  { value: "100%", label: "RERA Verified", gold: false },
];

export default function WhyChooseUsSection() {
  return (
    <section className={styles.whySection} aria-label="Why Choose Inframantra">
      <div className={styles.whyContainer}>
        {/* Section Header */}
        <div className={styles.whyHeader} data-reveal>
          <div className={styles.whyEyebrow}>
            <span>#RealEstateKeRealExperts</span>
          </div>
          <h2 className={styles.whyTitle}>
            Why Choose <span className={styles.whyTitleHighlight}>Inframantra</span>
          </h2>
          <p className={styles.whySubtitle}>
            Discover why {CUSTOMER_COUNT_LABEL} discerning homebuyers and investors choose us as India&apos;s most trusted luxury real estate advisory — with 100% transparency, zero brokerage, and expert guidance.
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className={styles.pillarsGrid} data-reveal="stagger">
          {PILLARS.map((pillar) => (
            <article key={pillar.id} className={styles.pillarCard}>
              <div className={styles.pillarIconWrap} aria-hidden="true">
                {pillar.icon}
              </div>
              <span className={styles.pillarTag}>{pillar.tag}</span>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDesc}>{pillar.desc}</p>
            </article>
          ))}
        </div>

        {/* Bottom Trust Metrics Bar */}
        <div className={styles.trustBar} data-reveal>
          {TRUST_STATS.map((stat, i) => (
            <div key={i} className={styles.trustItem}>
              <span className={`${styles.trustValue} ${stat.gold ? styles.trustValueGold : ""}`}>
                {stat.value}
              </span>
              <span className={styles.trustLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
