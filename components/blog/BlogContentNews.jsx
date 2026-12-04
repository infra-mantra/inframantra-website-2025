import he from "he";
import Section from "../shared/Section.jsx";
import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./BlogContentNews.module.css";
import HomePageCta from "../shared/forms/CTANEW.jsx";
import useMediaQuery from "../../utils/useMediaQuery.js";
import SubmitEnquiry from "../lib/FormApi.jsx"; // 👈 Make sure this exports component

/* ==============================
   🔥 CMS FORM INSERTION FUNCTION
============================== */

const insertFormByMarker = (html) => {
  const marker = '<div id="blog-enquiry-form"></div>';

  if (!html || !html.includes(marker)) {
    return { before: html, after: null };
  }

  const parts = html.split(marker);

  return {
    before: parts[0],
    after: parts[1] || "",
  };
};

export default function BlogContent({ detailContent, popular, recent, data, name, slug }) {

  const isDesktop = useMediaQuery(768);
  const [popForm, setPopForm] = useState(false);

  const onClickOff = (val) => setPopForm(val);

  /* ==============================
     Window Functions
  ============================== */

  useEffect(() => {

    window.handleform = () => setPopForm(true);

    return () => {
      delete window.handleform;
    };
  }, []);

  /* ==============================
     TOC Generator
  ============================== */

  const headings = [];
  const ids = new Set();
  const htmlWithIDs = (detailContent?.description || "").replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_, level, attributes, body) => {
      const title = he.decode(body.replace(/<[^>]*>/g, "")).trim();
      const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
      const existingId = attributes.match(/\sid=(?:"([^"]+)"|'([^']+)')/i);
      let id = existingId?.[1] || existingId?.[2] || base;
      for (let suffix = 2; ids.has(id); suffix++) id = `${base}-${suffix}`;
      ids.add(id);
      if (title) headings.push({ id, title });
      const remaining = attributes.replace(/\s+id\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
      return `<h${level}${remaining} id="${he.encode(id)}">${body}</h${level}>`;
    }
  );

  const { before: contentBeforeCTA, after: contentAfterCTA } = insertFormByMarker(htmlWithIDs);

  /* ==============================
     UI
  ============================== */

  return (
    <Section classes={styles.secP} pageWidth="container">
      <div className={styles.blogContentWrap}>
        <div className={styles.flexLayout}>
          {/* ================= TOC ================= */}
          {headings.length > 0 && (
            <aside className={styles.toc}>
              <h2>Table of Contents</h2>
              <ul>{headings.map(({ id, title }) => (
                <li key={id}><a href={`#${encodeURIComponent(id)}`}>{title}</a></li>
              ))}</ul>
            </aside>
          )}

          {/* ================= BLOG CONTENT ================= */}
          <div className={styles.textWrap}>
            {/* Content Before Marker */}
            <div
              className={styles.content}
              dangerouslySetInnerHTML={{
                __html: contentBeforeCTA,
              }}
            />

            {/* If Marker Exists → Show Form */}
            {contentAfterCTA !== null && (
              <>
                <div style={{ margin: "40px 0" }}>
                  {!isDesktop && <SubmitEnquiry slug={slug} />}
                </div>

                <div
                  className={styles.content}
                  dangerouslySetInnerHTML={{
                    __html: contentAfterCTA,
                  }}
                />
              </>
            )}

            <div className={styles.writtenBy}>
              <h4>✍️ Written By: </h4>
              <span>{name}</span>
            </div>
          </div>

          {/* ================= SIDEBAR ================= */}
          <div className={styles.sidebar}>
            <div className={styles.sdCardNews}>
              <div className={styles.sdCardHeadNews}>
                <h3>Recent Blogs</h3>
              </div>

              <div className={styles.sdLatestBlogsNews}>
                {recent?.map((blog) => (
                  <Link
                    href={data === "news" ? `/news/${blog.slug}` : `/blog/${blog.slug}`}
                    key={blog.id}
                  >
                    <a className={styles.sdBlgItemNews}>
                      <p className="date">{blog.date}</p>
                      <h3>{blog.title.substring(0, 200)}</h3>
                    </a>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ================= Sticky CTA ================= */}
          <div className="stickyBlog">
            <HomePageCta
              popUpenable={popForm}
              onClickOff={onClickOff}
              text="OUR EXPERT TEAM IS HERE TO HELP YOU WITH YOUR QUERY."
              name={slug}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
