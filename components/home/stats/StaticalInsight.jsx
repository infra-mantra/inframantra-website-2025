import { useRef, useState, useEffect } from "react";
import StatisticalInsight from "./StatisticalInsighData.jsx";
import { FaRegLaugh, FaHandshake, FaAward } from "react-icons/fa";
import { GrGroup } from "react-icons/gr";
import styles from "./StaticInsight.module.css";
import { CUSTOMER_COUNT, DEVELOPER_PARTNER_COUNT } from "../../lib/siteConfig.js";

function StatisticalInsightsSection() {
  const [homePageInsightsSection] = useState([
    {
      title: "Developer Partners",
      icon: <FaHandshake />,
      end: DEVELOPER_PARTNER_COUNT,
      suffix: "+",
      duration: 2.2,
    },
    {
      title: "Happy Customers",
      icon: <FaRegLaugh />,
      end: CUSTOMER_COUNT,
      suffix: "+",
      duration: 2.2,
    },
    {
      title: "Amazing Team Members",
      icon: <GrGroup />,
      end: "170",
      suffix: "+",
      duration: 2.2,
    },
    {
      title: "Awards & Recognition",
      icon: <FaAward />,
      end: "50",
      suffix: "+",
      duration: 2.2,
    },
  ]);

  const [isVisible, setIsVisible] = useState(new Array(homePageInsightsSection.length).fill(false));
  const refEntries = useRef([]);

  useEffect(() => {
    const targets = [...refEntries.current];
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible((prev) => prev.map(() => true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = targets.indexOf(entry.target);
            setIsVisible((prev) => prev.map((visible, i) => (i === index ? true : visible)));
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.35,
      }
    );

    targets.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.statisticalInsightsSectionWrapper}>
      <div className={styles.statisticalInsightsSectionGridContainer}>
        {homePageInsightsSection.map((val, index) => (
          <div
            ref={(el) => (refEntries.current[index] = el)}
            className={styles.statisticalInsightsContainer}
            key={val.title}
          >
            <div className={styles.statIcon} aria-hidden="true">{val.icon}</div>
            <div className={styles.statText}>
              <StatisticalInsight
                suffix={val.suffix}
                end={val.end}
                duration={val.duration}
                isVisible={isVisible[index]}
              />
              <div className={styles.statisticalInsightTitle}>{val.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatisticalInsightsSection;
