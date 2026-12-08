import styles from "./FeaturePreview.module.css";

export default function FeaturePreview({ features, listClass, itemClass, checkClass }) {
  const renderList = (items) => (
    <ul className={`${styles.featurePreviewList} ${listClass}`}>
      {items.map((feature) => (
        <li key={feature} className={itemClass}>
          <span className={checkClass} aria-hidden="true">✔</span>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.featurePreview}>
      {renderList(features.slice(0, 2))}
      {features.length > 2 && (
        <details className={styles.featurePreviewMore}>
          <summary>
            <span className={styles.featurePreviewShowMore}>Show {features.length - 2} more</span>
            <span className={styles.featurePreviewShowLess}>Show less</span>
          </summary>
          {renderList(features.slice(2))}
        </details>
      )}
    </div>
  );
}
