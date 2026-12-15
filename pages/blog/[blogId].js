import React, { useState, useEffect } from "react";
import moment from "moment";

import { useRouter } from "next/router";

import Wrapper from "../../components/shared/Wrapper.jsx";
import PageHeader from "../../components/shared/BlogPageHeader.jsx";
import BlogContent from "../../components/blog/BlogContent.jsx";
import ArticleSchema from "../../components/shared/ArticleSchema.jsx";

const BlogDetail = ({ allData }) => {
  const router = useRouter();
  const [recovered, setRecovered] = useState(null);
  const blogId = router.query.blogId;
  const retry = recovered?.slug === blogId ? recovered : null;
  const { detail, recent } = allData || retry || {};

  useEffect(() => {
    if (allData || !router.isReady || !blogId) return;
    const controller = new AbortController();
    loadArticle(blogId, controller.signal)
      .then((article) => {
        if (!controller.signal.aborted && article) {
          setRecovered({ ...article, slug: blogId, recent: [] });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) console.warn("Article retry failed:", error.message);
      });
    return () => controller.abort();
  }, [allData, blogId, router.isReady]);

  const { id, blogType, slug } = detail || {};

  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    if (!detail) return;

    let destination = null;

    if (blogType) {
      if (blogType === "News") {
        destination = `/news/${slug}`;
      } else if (blogType === "Infra Times") {
        destination = `/pr/${slug}`;
      } else if (blogType === "Blogs") {
        destination = null;
      }
    }

    if (!destination && id) {
      const categoryId = Number(id);

      if (categoryId === 5) {
        destination = `/news/${slug}`;
      } else if (categoryId === 12) {
        destination = `/pr/${slug}`;
      } else if (categoryId === 3 || categoryId === 4) {
        destination = null;
      }
    }

    if (destination) {
      setRedirecting(true);
      setTimeout(() => {
        router.replace(destination);
      }, 100);
    }
  }, [id, blogType, slug, detail, router]);

  if (redirecting) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <div className="loader-container">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  if (!detail) {
    return (
      <Wrapper title="Story unavailable">
        <PageHeader data={{ title: "This story is temporarily unavailable" }} />
      </Wrapper>
    );
  }

  const headerData = {
    title: detail.title,
    image: detail.image || "",
    date: detail.date,
    thumbnail: detail.thumbnail || "",
    imageAlt: detail.imageAlt || "Blog Image",
  };

  return (
    !redirecting && (
      <Wrapper
        title={detail.metaTitle || headerData.title}
        description={detail.metaDescription || ""}
        image={headerData.image}
        keyword={detail.metaKeyword || ""}
      >
        <ArticleSchema detail={detail} type="BlogPosting" path={`/blog/${slug}`} />
        <PageHeader data={{ ...headerData, image: headerData.image || headerData.thumbnail }} />
        <BlogContent
          detailContent={detail}
          name={detail.name}
          recent={recent}
          popular={[]}
          data={headerData}
          slug={slug}
        />
      </Wrapper>
    )
  );
};

export default BlogDetail;

// Nothing is prerendered at build time. This route sets a short `revalidate`,
// so any page built during `next build` is stale within seconds and gets
// regenerated on demand anyway — prerendering all ~145 of them (plus the slug-list
// fetches) only made the build slower without changing steady-state behaviour.
// `fallback: "blocking"` means the first request for a slug renders on the server
// and is cached from then on, which is what happened after the revalidate window
// regardless.
export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

async function loadWordPressArticle(slug, signal) {
  const response = await fetch(
    `https://cms.inframantra.com/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed`,
    { signal }
  );
  if (!response.ok) throw new Error(`WordPress HTTP ${response.status}`);
  const posts = await response.json();
  if (!Array.isArray(posts)) throw new Error("Invalid WordPress response");
  const post = posts.find((item) => item?.slug === slug);
  if (!post) return null;
  const media = post._embedded?.["wp:featuredmedia"]?.[0] || {};
  const yoast = post.yoast_head_json || {};

  return {
    title: post.title?.rendered?.replace(/<[^>]*>/g, "") || "",
    description:
      (post.content?.rendered || "")
        .replace(/id="h-([^"]+)"/g, 'id="$1"')
        .replace(/href="#h-([^"]+)"/g, 'href="#$1"') || "",
    metaTitle: yoast.title || post.title?.rendered || "",
    metaDescription: yoast.description || post.excerpt?.rendered || "",
    metaKeyword: post.meta?._yoast_wpseo_focuskw || "",
    image: yoast.og_image?.[0]?.url || media.source_url || "",
    thumbnail: yoast.og_image?.[0]?.url || media.source_url || "",
    imageAlt: media.alt_text || "",
    date: moment(post.date).format("DD MMM YYYY"),
    name: post._embedded?.author?.[0]?.name || "",
    id: post.categories?.[0] ?? null,
    slug: post.slug,
  };
}

// A missing sidebar feed must never discard an otherwise valid article.
async function readFeed(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const items = Array.isArray(data) ? data : data?.result?.latestBlogList;
    return Array.isArray(items)
      ? items.filter((item) => item?.slug && (item.id ?? item._id) != null)
      : [];
  } catch (error) {
    console.warn("Recent articles unavailable:", url, error.message);
    return [];
  }
}

async function loadRecent() {
  const [cmsRecentArr, wpRecentArr] = await Promise.all([
    readFeed(`${process.env.apiUrl}/blog/pageDetail?blogType=blogs&limit=8`),
    readFeed("https://cms.inframantra.com/wp-json/wp/v2/posts?_embed&per_page=8"),
  ]);

  const cmsRecents = cmsRecentArr.map((e) => ({
    id: e._id,
    title: e.name || "",
    image: e.file?.path || e.file?.thumbnail || "",
    slug: e.slug,
    date: moment(e.createdAt).format("DD MMM YYYY"),
  }));

  const wpRecents = wpRecentArr.map((x) => ({
    id: x.id,
    title: x.title?.rendered?.replace(/<[^>]*>/g, "") || "",
    image:
      x.yoast_head_json?.og_image?.[0]?.url ||
      x._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      "",
    slug: x.slug,
    date: moment(x.date).format("DD MMM YYYY"),
  }));

  const merged = Array.from(
    new Map(
      [...cmsRecents, ...wpRecents]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .map((item) => [item.slug, item])
    ).values()
  );

  return merged.slice(0, 4);
}

// Both sources publish under /blog. Keep CMS precedence for duplicate slugs.
async function loadArticle(slug, signal) {
  try {
    const res = await fetch(`${process.env.apiUrl}/blog/pageDetail?slug=${encodeURIComponent(slug)}`, {
      signal: signal || AbortSignal.timeout(5000),
    });

    const cms = res.ok ? await res.json() : null;
    const d = cms?.result?.detail?.[0];

    if (d?.slug === slug) {
      const detail = {
        title: d.name || "",
        description: d.description || "",
        metaTitle: d.metaTitle || d.name || "",
        metaDescription: d.metaDescription || "",
        metaKeyword: d.metaKeyword || "",
        image: d.file?.path || "",
        thumbnail: d.file?.thumbnail || "",
        imageAlt: d.imageAlt || "Blog Image",
        date: moment(d.createdAt).format("DD MMM YYYY"),
        name: d.writer_name || "",
        blogType: d.blogType?.name || "",
        slug: d.slug,
      };

      const related =
        cms.result.reletedBlogs?.map((b) => ({
          _id: b._id,
          name: b.name,
          image: b.file?.thumbnail || "",
          slug: b.slug,
        })) || [];

      return { detail, related, source: "cms" };
    }
  } catch (err) {
    if (signal?.aborted) return null;
    console.warn("CMS detail fetch error:", slug, err.message);
  }

  try {
    const detail = await loadWordPressArticle(slug, signal || AbortSignal.timeout(8000));
    if (detail) return { detail, related: [], source: "wordpress" };
  } catch (err) {
    if (!signal?.aborted) console.warn("WP detail fetch error:", slug, err.message, err.cause?.code);
  }
  return null;
}

export async function getStaticProps({ params }) {
  const article = await loadArticle(params.blogId);
  if (!article) return { props: { allData: null }, revalidate: 30 };

  const recent = await loadRecent();
  return {
    props: { allData: { ...article, recent } },
    revalidate: article.source === "cms" ? 60 : 10,
  };
}
