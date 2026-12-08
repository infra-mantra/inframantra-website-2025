import { useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiBookOpen, FiSearch, FiX } from "react-icons/fi";
import { optimizedSrc } from "../lib/imageUrl.js";
import EditorialBrand from "./EditorialBrand.jsx";
import BrandingBanner from "../shared/BrandingBanner.jsx";
import styles from "./BlogLibrary.module.css";

const categories = [
  ["all", "All stories"],
  ["blog", "Blogs"],
  ["article", "Articles"],
  ["news", "Market news"],
  ["media", "Press & media"],
];
const PAGE_SIZE = 12;
const FEATURE_FALLBACK = "/banner/hero/blog-cover-640.webp";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function story(item, category) {
  const base = { blog: "blog", article: "blog", news: "news", media: "pr" }[category];
  const suppliedLink = /^(?:https?:\/\/|\/(?!\/))/i.test(item.link || "") ? item.link : "";
  const href = ["blog", "article"].includes(category) && suppliedLink
    ? suppliedLink
    : item.slug && `/${base}/${encodeURIComponent(item.slug)}`;
  return {
    category,
    href,
    title: item.title,
    summary: item.shortDescription,
    author: item.writer_name,
    images: item.images,
    date: item.createdAt,
  };
}

function StoryLink({ href, className, children }) {
  if (/^https?:\/\//i.test(href)) {
    return <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>;
  }
  return <Link href={href} prefetch={false}><a className={className}>{children}</a></Link>;
}

function StoryImage({ images, priority = false }) {
  const [index, setIndex] = useState(0);
  const sources = [...new Set(images.flatMap((url) => [
    optimizedSrc(url, priority ? 640 : 384, 72), url,
  ]))];
  if (priority) sources.push(FEATURE_FALLBACK);
  const src = sources[index];
  return (
    <div className={styles.journalImage} aria-hidden="true">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading={priority ? "eager" : "lazy"} decoding="async"
          fetchpriority={priority ? "high" : "low"} onError={() => setIndex(index + 1)} />
      ) : <FiBookOpen size={36} />}
    </div>
  );
}

function StoryMeta({ item }) {
  const date = item.date ? new Date(item.date) : null;
  return (
    <div className={styles.journalMeta}>
      <span>{categories.find(([key]) => key === item.category)?.[1]}</span>
      {date && !Number.isNaN(date.getTime()) && (
        <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>
      )}
    </div>
  );
}

export default function BlogLibrary({ data, posts, loadMore, isLoading, hasMore, loadError }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const stories = [
    ...posts.map((item) => story(item, "blog")),
    ...(data.featured || []).map((item) => story(item, "blog")),
    ...(data.latestNews || []).map((item) => story(item, "article")),
    ...(data.trending || []).map((item) => story(item, "news")),
    ...(data.PRSLIST || []).map((item) => story(item, "media")),
  ].filter(({ title, href }) => title && href);
  const seen = new Set();
  const search = query.trim().toLowerCase();
  const visible = stories.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return `${item.title} ${item.summary} ${item.author}`.toLowerCase().includes(search);
  }).sort((a, b) => (b.date || 0) - (a.date || 0));
  const lead = visible.find((item) => item.category === "blog");
  const showFrontPage = category === "all" && !search && Boolean(lead);
  const headlines = showFrontPage ? visible.filter((item) => item.href !== lead.href).slice(0, 4) : [];
  const frontPageLinks = new Set(headlines.map(({ href }) => href));
  if (showFrontPage) frontPageLinks.add(lead.href);
  const feed = visible.filter(({ href }) => !frontPageLinks.has(href));
  const canLoad = hasMore && (category === "all" || category === "blog");
  const canShowMore = feed.length > limit;

  return (
    <div className={styles.journalTheme}>
      <div className={styles.journalPage}>
        <BrandingBanner className={styles.journalBrandingBanner} />
        <header className={styles.journalMasthead}>
          <div className={styles.journalBrand}>
            <EditorialBrand />
            <h1>Real estate insights</h1>
          </div>
          <div className={styles.journalSearch}>
            <FiSearch aria-hidden="true" />
            <input type="search" aria-label="Search stories" placeholder="Search stories" value={query}
              onChange={(event) => { setQuery(event.target.value); setLimit(PAGE_SIZE); }} />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setLimit(PAGE_SIZE); }}>
                <FiX aria-hidden="true" />
              </button>
            )}
          </div>
        </header>
        <section className={styles.journalLibrary} aria-label="Stories">
          <div className={styles.journalFilters} role="group" aria-label="Story categories">
            {categories.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={category === key}
                onClick={() => { setCategory(key); setLimit(PAGE_SIZE); }}>{label}</button>
            ))}
          </div>
          {showFrontPage && (
            <div className={styles.journalFrontPage}>
              <StoryLink href={lead.href} className={styles.journalLead}>
                <div className={styles.journalLeadBody}>
                  <span className={styles.journalFeatureLabel}>Latest blog</span>
                  <h2>{lead.title}</h2>
                  <StoryMeta item={lead} />
                  <span className={styles.journalReadStory} aria-hidden="true">
                    Read story <FiArrowRight />
                  </span>
                </div>
                <StoryImage
                  key={lead.images.join("|")}
                  images={lead.images}
                  priority
                />
              </StoryLink>
              {headlines.length > 0 && (
                <aside className={styles.journalHeadlines} aria-labelledby="latest-headlines">
                  <h2 id="latest-headlines">Latest headlines</h2>
                  <ul>
                    {headlines.map((item) => (
                      <li key={item.href}>
                        <StoryLink href={item.href}>
                          <StoryMeta item={item} />
                          <h3>{item.title}</h3>
                        </StoryLink>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          )}
          {(!showFrontPage || feed.length > 0) && (
            <div className={styles.journalFeedHeader}>
              <h2>{category === "all" ? "Latest stories" : categories.find(([key]) => key === category)[1]}</h2>
              <p role="status">{visible.length} {visible.length === 1 ? "story" : "stories"}</p>
            </div>
          )}
          {feed.length ? (
            <ul className={styles.journalGrid}>
              {feed.slice(0, limit).map((item) => (
                <li key={item.href} className={styles.journalCard}>
                  <StoryLink href={item.href}>
                    <StoryImage key={item.images.join("|")} images={item.images} />
                    <div className={styles.journalCardBody}>
                      <StoryMeta item={item} />
                      <h3>{item.title}</h3>
                      {item.summary && <p>{item.summary}</p>}
                    </div>
                  </StoryLink>
                </li>
              ))}
            </ul>
          ) : !showFrontPage && (
            <div className={styles.journalEmpty}>
              <FiSearch size={26} aria-hidden="true" />
              <h3>{search ? "No matching stories" : "No stories in this category yet"}</h3>
              {search && <p>Try a different keyword or select another category.</p>}
            </div>
          )}
          {(canShowMore || canLoad || loadError) && (
            <div className={styles.journalMore}>
              {loadError && <p role="status">{loadError}</p>}
              {canShowMore ? (
                <button type="button" onClick={() => setLimit(limit + PAGE_SIZE)}>Show more stories</button>
              ) : canLoad && (
                <button type="button" disabled={isLoading} onClick={loadMore}>
                  {isLoading ? "Loading stories…" : "Load more blogs"}
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
