"use client";

import React from "react";
import Link from "next/link";
import FeaturePreview from "../shared/FeaturePreview.jsx";
import styles from "./CoreValues.module.css";

const CORE_VALUES_DATA = [
  {
    id: "client-centric",
    tag: "01 • Client Centric",
    title: "Client Centric",
    desc: "Clients come first. We prioritise their needs, ensuring personalised real estate experiences that exceed expectations, making their dreams a reality.",
    features: [
      "Unwavering client-first advisory model ensuring objective, conflict-free recommendations.",
      "Personalized property curation tailored precisely to family lifestyle and investment criteria.",
      "Clear comparisons to help clients weigh trade-offs between shortlisted properties.",
      "Advice that adapts as a client’s priorities or budget change.",
    ],
    img: "/services/ai-consultancy-1280.webp",
    alt: "Inframantra Client Centric Advisory Approach",
    actionText: "Our Client Commitment →",
  },
  {
    id: "integrity-transparency",
    tag: "02 • Integrity, Simplicity & Transparency",
    title: "Integrity, Simplicity & Transparency",
    desc: "At INFRAMANTRA, we value honesty, simplicity & transparency. We build trust by being truthful, simplify real estate and ensure clear communication with no hidden costs.",
    features: [
      "100% transparent property transactions with zero hidden charges or surprise costs.",
      "Rigorous legal vetting, RERA title checks, and builder credibility verifications.",
      "Plain-language explanations of pricing, paperwork, and next steps.",
      "Clear communication about what is confirmed and what still needs verification.",
    ],
    img: "/services/documentation-paperwork-1280.webp",
    alt: "Inframantra Integrity and Transparent Real Estate Process",
    actionText: "Our Transparency Promise →",
  },
  {
    id: "respect-for-people",
    tag: "03 • Respect for People",
    title: "Respect for People",
    desc: "We treat everyone with dignity. We listen to our clients, value their opinions and prioritise their needs, fostering trust and lasting relationships.",
    features: [
      "Treating every homebuyer, investor, and partner with empathy, dignity, and care.",
      "Active listening to understand your aspirations before recommending any solution.",
      "Space for clients and their families to ask questions and consider their options.",
      "Respect for each client’s preferences, pace, and decisions.",
    ],
    img: "/services/key-handover-1280.webp",
    alt: "Inframantra Respect for People and Relationships",
    actionText: "Our People Philosophy →",
  },
  {
    id: "process-oriented",
    tag: "04 • Process Oriented",
    title: "Process Oriented",
    desc: "Our method ensures each step is smooth and clear, building trust and delivering excellence throughout the process.",
    features: [
      "Structured, milestone-driven framework governing each step of the buying journey.",
      "Comprehensive comparative market audits and developer coordination protocols.",
      "Clear next steps from the initial shortlist through booking and handover.",
      "Organised follow-up on documents, open questions, and agreed milestones.",
    ],
    img: "/services/developer-coordination-1280.webp",
    alt: "Inframantra Process Oriented Real Estate Methodology",
    actionText: "Our Process Framework →",
  },
];

const CoreValues = () => {
  const cards = CORE_VALUES_DATA.map((item, index) => {
    const isEven = index % 2 === 1;
    return (
      <article
        key={item.id}
        id={item.id}
        className={`${styles.coreItem} ${isEven ? styles.coreItemReverse : ""}`}
      >
        {/* Compact Media Box (Max 320px, Height 210px) */}
        <div className={styles.coreItemMedia}>
          <img
            className={styles.coreItemImg}
            src={item.img}
            alt={item.alt}
            width={640}
            height={420}
            loading="lazy"
          />
        </div>

        {/* Content Side with Tag, Title, Desc, Features & Action Button */}
        <div className={styles.coreItemContent}>
          <span className={styles.coreItemTag}>{item.tag}</span>
          <h3 className={styles.coreItemTitle}>{item.title}</h3>
          <p className={styles.coreItemDesc}>{item.desc}</p>

          <FeaturePreview
            features={item.features}
            listClass={styles.coreFeatureList}
            itemClass={styles.coreFeatureItem}
            checkClass={styles.coreFeatureCheck}
          />

          <Link href="/contact-us">
            <a className={styles.coreItemActionBtn}>{item.actionText}</a>
          </Link>
        </div>
      </article>
    );
  });

  return (
    <section className={styles.coreSection} aria-labelledby="core-values-heading">
      <div className={styles.coreContainer}>
        {/* Section Header with consistent typography & gold underline */}
        <div className={styles.coreHeader}>
          <h2 id="core-values-heading" className={styles.heading}>
            Core Values
          </h2>
          <p className={styles.subheading}>
            The foundational principles guiding every consultation, client relationship, and property
            transaction at InfraMantra.
          </p>
        </div>

        <div className={styles.coreList}>{cards}</div>
      </div>
    </section>
  );
};

export default CoreValues;
