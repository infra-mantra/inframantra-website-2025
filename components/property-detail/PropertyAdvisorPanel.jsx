import React from "react";
import Link from "next/link";
import styles from "./PropertyAdvisorPanel.module.css";

export default function PropertyAdvisorPanel({ property, properties = [], city }) {
  const location = [property?.subLocality?.name, property?.locality?.name, city].filter(Boolean).join(", ");
  return (
    <div className={styles.panel}>
      {property?.name && (
        <div className={styles.summary}>
          <span>YOU ARE EXPLORING</span>
          <h3>{property.name}</h3>
          {location && <p>{location}</p>}
          {property.startingPrice && <strong>Starting from {"\u20b9"} {property.startingPrice}</strong>}
        </div>
      )}
      {properties.length > 0 && (
        <div className={styles.related}>
          <h3>Explore similar properties</h3>
          <p>Selected using location and available prices{city ? ` in ${city}` : ""}.</p>
          {properties.slice(0, 3).map((item) => (
            <Link href={`/property/${item.slug}`} key={item.slug}>
              <a className={styles.item}>
                {item.imageGallery?.url && <img src={item.imageGallery.url} alt="" width="64" height="52" loading="lazy" />}
                <span><strong>{item.name}</strong><small>{[item.subLocality?.name, item.locality?.name].filter(Boolean).join(", ") || city}</small>{item.startingPrice && <b>{"\u20b9"} {item.startingPrice}</b>}</span>
              </a>
            </Link>
          ))}
        </div>
      )}
      <div className={styles.journey}>
        <h3>How we help</h3>
        <ol><li>Share your requirements</li><li>Explore and visit projects</li><li>Get guidance through your purchase</li></ol>
      </div>
    </div>
  );
}
