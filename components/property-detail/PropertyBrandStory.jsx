import React from "react";
import Image from "next/image";
import { TEL_HREF } from "../lib/siteConfig.js";
import styles from "./PropertyBrandStory.module.css";

export default function PropertyBrandStory({ name, city }) {
  return (
    <div className={styles.story}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>THE INFRAMANTRA ADVANTAGE</span>
        <h2>A better way to find your home</h2>
        <p>Explore {name || "this project"}{city ? ` in ${city}` : ""} with guidance from our property advisors.</p>
        <div className={styles.points}><span>Project guidance</span><span>Site visits</span><span>Buying support</span></div>
        <div className={styles.actions}>
          <a className={styles.primary} href="#propertyIndividualRightForm">Enquire about this project</a>
          <a className={styles.call} href={TEL_HREF}>Call an advisor</a>
        </div>
      </div>
      <div className={styles.portrait}>
        <Image src="/guruCollection/guru-brand-key-v2.png" alt="Inframantra brand ambassador Guru Randhawa holding a house key" layout="fill" objectFit="contain" objectPosition="center bottom" sizes="(max-width: 600px) 34vw, 240px" />
      </div>
    </div>
  );
}
