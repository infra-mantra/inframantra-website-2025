import { useState } from "react";
import Link from "next/link";
import moment from "moment";
import Wrapper from "../../components/shared/Wrapper.jsx";
import ArticleSchema from "../../components/shared/ArticleSchema.jsx";
import EditorialBrand from "../../components/blog/EditorialBrand.jsx";
import Share from "../share.js";
import BottomBar from "../../components/shared/Bottombar.jsx";
import useMediaQuery from "../../utils/useMediaQuery.js";
import styles from "./media.module.css";

function News({ allData }) {
  const [searchTerm, setSearchTerm] = useState("");
  const isDesktop = useMediaQuery(768);
  const { detail, recent = [] } = allData || {};
  if (!detail) return null;

  const query = searchTerm.trim().toLowerCase();
  const filteredPosts = recent.filter(
    (post) => post.slug && post.slug !== detail.slug && post.title?.toLowerCase().includes(query)
  );

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <Wrapper
      title={allData?.detail?.metaTitle || ""}
      description={allData?.detail?.metaDescription || ""}
      image={allData?.detail?.image || null}
      keyword={allData?.detail?.metaKeyword || ""}
    >
      <ArticleSchema detail={detail} type="Article" path={`/pr/${detail?.slug}`} />
      <div className={styles["media-container-individual"]}>
        {/* Search Section */}
        <div className={styles["search-section"]}>
          <h2>Search Articles</h2>
          <div className={styles["search-bar"]}>
            <span className={styles["search-icon"]}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 19 16"
                fill="none"
              >
                <path
                  d="M17.5694 15.3887L10.7485 9.73773C10.2038 10.1222 9.57753 10.4197 8.86951 10.6302C8.1615 10.8408 7.44986 10.9461 6.73458 10.9461C4.99032 10.9461 3.51402 10.4458 2.30568 9.44534C1.09734 8.44486 0.493164 7.22208 0.493164 5.77701C0.493164 4.33194 1.09661 3.10856 2.3035 2.10687C3.51039 1.10519 4.98597 0.603744 6.73022 0.602541C8.47448 0.601338 9.95151 1.10188 11.1613 2.10417C12.3711 3.10645 12.976 4.32983 12.976 5.7743C12.976 6.40118 12.842 7.00791 12.5741 7.59448C12.3061 8.18105 11.9539 8.6828 11.5175 9.09972L18.3384 14.7498L17.5694 15.3887ZM6.73567 10.0427C8.18074 10.0427 9.40071 9.63064 10.3956 8.80643C11.3904 7.98222 11.8878 6.97121 11.8878 5.7734C11.8878 4.57559 11.3904 3.56488 10.3956 2.74127C9.40071 1.91767 8.18074 1.50556 6.73567 1.50496C5.29059 1.50436 4.07027 1.91646 3.07469 2.74127C2.07912 3.56608 1.58169 4.57679 1.58242 5.7734C1.58314 6.97001 2.08057 7.98072 3.07469 8.80553C4.06882 9.63034 5.28878 10.0424 6.73458 10.0418"
                  fill="#E4A951"
                />
              </svg>
            </span>
            <input
              type="text"
              aria-label="Search articles"
              placeholder="Search articles"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
        </div>

        <div className={styles["media-page"]}>
          {/* Content Section */}
          <div className={styles["media-content"]}>
            {allData.isCMSPost && allData.detail.image && !isDesktop && (
              <div className={styles["media-image-placeholder"]}>
                <img src={allData?.detail?.image} alt={allData?.detail?.title || "Media Image"} />
              </div>
            )}

            <EditorialBrand />
            <h1>{allData.detail.title}</h1>

            {allData.isCMSPost && allData.detail.image && isDesktop && (
              <div className={styles["media-image-placeholder"]}>
                <img src={allData?.detail?.image} alt={allData?.detail?.title || "Media Image"} />
              </div>
            )}

            <div
              className={`content-media ${styles.pressArticleBody}`}
              dangerouslySetInnerHTML={{ __html: allData?.detail?.description || "" }}
            ></div>
            <div>{isDesktop && <Share content={allData?.detail?.title || ""} />}</div>
          </div>

          {/* Sidebar */}
          <div className={styles["media-sidebar"]}>
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <Link key={post.id} href={`/pr/${post.slug}`} passHref>
                  <a className={styles["media-sidebar-item"]}>
                    {post.image && (
                      <img
                        src={post.image}
                        alt={post.title}
                        className={styles["media-sidebar-img"]}
                      />
                    )}
                    <div className={styles["media-sidebar-content"]}>
                      <p className={styles["media-sidebar-date"]}>
                        {moment(post.date, "DD/MM/YYYY").format("MMM YYYY")}
                      </p>
                      <h4 className={styles["media-sidebar-title"]}>{post.title}</h4>
                    </div>
                  </a>
                </Link>
              ))
            ) : (
              <p>No posts available</p>
            )}
          </div>
        </div>

        {/* Related Blogs — only shown when there are related posts */}
        {allData?.related?.length > 0 && (
          <div className={styles["media-grid"]}>
            <h3>Related Blogs</h3>
            <div className={styles["media-container"]}>
              {allData.related.map((post) => (
                <a
                  key={post._id}
                  href={post.link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles["blog-item"]} ${styles["blogs-media-item"]}`}
                >
                  {post.image && (
                    <img src={post.image} alt={post.name} className={styles["blogs-media-img"]} />
                  )}
                  <div>
                    <h4 className={styles["blogs-media-title"]}>{post.name}</h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {!isDesktop && <BottomBar />}
    </Wrapper>
  );
}

// Nothing is prerendered at build time. This route sets a short `revalidate`,
// so any page built during `next build` is stale within seconds and gets
// regenerated on demand anyway — prerendering all ~7 of them (plus the slug-list
// fetches) only made the build slower without changing steady-state behaviour.
// `fallback: "blocking"` means the first request for a slug renders on the server
// and is cached from then on, which is what happened after the revalidate window
// regardless.
export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

async function readCms(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(7000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export async function getStaticProps({ params }) {
  const slug = params.media;
  const apiUrl = process.env.apiUrl;

  // Fetch CMS PRs
  const cmsPRRaw = await readCms(`${apiUrl}/blog/pageDetail?blogType=PressRelease&limit=6`);
  const cmsRecent = (cmsPRRaw?.result?.latestBlogList || []).map((e) => ({
    id: e._id,
    title: e.name,
    image: e.file?.thumbnail || e.file?.path || "",
    slug: e.slug,
    source: "cms",
  }));

  // Fetch WP PRs
  let wpRecent = [];
  try {
    const wpRes = await fetch(`https://cms.inframantra.com/wp-json/wp/v2/posts?_embed&per_page=50`);
    const wpRaw = await wpRes.json();

    wpRecent = wpRaw
      .filter((p) => {
        const cat = p._embedded?.["wp:term"]?.[0]?.find((t) => t.taxonomy === "category");
        return cat?.slug === "pr-media";
      })
      .map((p) => ({
        id: p.id,
        title: p.title.rendered.replace(/<[^>]+>/g, ""),
        image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
        slug: p.slug,
        source: "wp",
      }));
  } catch (err) {
    console.warn("⚠️ WP PR fetch failed:", err.message);
  }

  const recent = [...cmsRecent, ...wpRecent].slice(0, 6);

  // Try CMS post
  const cmsData = await readCms(`${apiUrl}/blog/pageDetail?slug=${encodeURIComponent(slug)}`);
  const cmsPost = cmsData?.result?.detail?.[0];

  if (cmsPost) {
    const detail = {
      title: cmsPost.name || "",
      description: cmsPost.description || "",
      metaTitle: cmsPost.metaTitle || "",
      metaDescription: cmsPost.metaDescription || "",
      metaKeyword: cmsPost.metaKeyword || "",
      image: cmsPost.file?.path || "",
      date: moment(cmsPost.createdAt).format("DD/MM/YYYY"),
      name: cmsPost.writer_name || "",
      blogType: cmsPost.blogType?.name || "",
      slug,
    };

    const related = (cmsData?.result?.reletedBlogs || []).map((e) => ({
      _id: e._id,
      name: e.name,
      image: e.file?.thumbnail || "",
      slug: e.slug,
      link: `/pr/${e.slug}`,
    }));

    return {
      props: {
        allData: {
          isCMSPost: true,
          detail,
          related,
          recent,
        },
      },
      revalidate: 10,
    };
  }

  // Fallback to WordPress
  try {
    const wpSingleRes = await fetch(
      `https://cms.inframantra.com/wp-json/wp/v2/posts?slug=${slug}&_embed`
    );
    const wpPost = (await wpSingleRes.json())?.[0];

    if (!wpPost) return { notFound: true, revalidate: 30 };
    const focusKeyword = wpPost.meta?._yoast_wpseo_focuskw || "";
    const detail = {
      title: wpPost.title.rendered,
      description: wpPost.content.rendered,
      metaTitle: wpPost.title.rendered,
      metaDescription: wpPost.excerpt.rendered.replace(/<[^>]+>/g, ""),
      metaKeyword: focusKeyword,
      image: wpPost._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
      date: moment(wpPost.date).format("DD/MM/YYYY"),
      name: wpPost._embedded?.author?.[0]?.name || "",
      id: wpPost.categories[0],
      slug,
    };

    return {
      props: {
        allData: {
          detail,
          related: [],
          recent,
        },
      },
      revalidate: 10,
    };
  } catch (err) {
    return { notFound: true, revalidate: 30 };
  }
}

export default News;
