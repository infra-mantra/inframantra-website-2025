import { useState } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import he from "he";
import Share from "../../pages/share.js";
import styles from "./StoryHeader.module.css";

export default function StoryHeader({ title, category, date, image, imageAlt }) {
  const [failedImage, setFailedImage] = useState("");
  const heading = he.decode(title || "");

  return (
    <header className={styles.storyMasthead}>
      <nav aria-label="Story navigation">
        <Link href="/blog#story-library">
          <a className={styles.storyBack}><FiArrowLeft aria-hidden="true" /> All stories</a>
        </Link>
      </nav>
      <div className={styles.storyIntro}>
        <p className={styles.storyMeta}>
          <span>{category}</span>
          {date && <span>{date}</span>}
        </p>
        <h1>{heading}</h1>
        <Share content={heading} />
      </div>
      {image && image !== failedImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.storyCover} src={image} alt={imageAlt || ""} onError={() => setFailedImage(image)} />
      )}
    </header>
  );
}
