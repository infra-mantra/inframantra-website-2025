"use client";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import styles from "./HeroSection.module.css";
import { FcApproval } from "react-icons/fc";
import { CUSTOMER_COUNT, DEVELOPER_PARTNER_COUNT } from "../lib/siteConfig.js";

const stats = [
  { end: DEVELOPER_PARTNER_COUNT, suffix: "+", label: "Developer partners" },
  { end: CUSTOMER_COUNT, suffix: "+", label: "Happy Customers" },
  { end: 170, suffix: "+", label: "Amazing Team Members" },
  { end: 50, suffix: "+", label: "Awards & Recognition" },
];

export default function HeroSection() {
  const [startCount, setStartCount] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect(); // run only once
        }
      },
      { threshold: 0.4 } // 40% visible triggers animation
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.achievementSection}>
      <div className={styles.achievementContent}>
        <h2 className={styles.achievementTitle}>Trusted Real Estate Consultancy</h2>

        <div className={styles.achievementSince}>Since 2017</div>

        <div className={styles.achievementReraBadge}>
          <span className={styles.achievementReraIcon}>
            <FcApproval />
          </span>
          <span>HARERA/GGM/1813/1408/2022/181</span>
        </div>

        <p className={styles.achievementDescription}>
          Powered by a customer-first approach, Inframantra connects you to prime real estate
          opportunities across India.
        </p>

        <div className={styles.achievementStats}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.achievementStatBox}>
              <div className={styles.achievementTopAccent} />
              <h2>
                {startCount && <CountUp start={0} end={stat.end} duration={2.5} separator="," />}
                {stat.suffix}
              </h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
