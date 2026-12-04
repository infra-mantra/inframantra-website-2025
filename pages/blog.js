/* pages/blog.js */

import React, { useRef, useState } from "react";
import Wrapper from "../components/shared/Wrapper.jsx";
import BlogLibrary from "../components/blog/BlogLibrary.jsx";
import { toBlogIndexPost, toWordPressBlogIndexPost } from "../utils/blogIndexPosts.js";

const sortByCreatedAt = (items) => [...items].sort((a, b) => b.createdAt - a.createdAt);

function Blogs({ allData = {} }) {
  const [posts, setPosts] = useState(allData.latest || []);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [loadError, setLoadError] = useState("");
  const inFlight = useRef(false);
  const nextPage = useRef({ cms: 1, wp: 2 });

  const loadMoreBlogs = async () => {
    if (inFlight.current || !hasMore) return;
    const { cms, wp } = nextPage.current;
    inFlight.current = true;
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await fetch(`/api/blog/more?cms=${cms}&wp=${wp}`);
      if (!response.ok) throw new Error("Blog feeds unavailable");
      const data = await response.json();
      const cmsPosts = data.cms;
      const wpPosts = data.wp;
      nextPage.current = {
        cms: cmsPosts ? (cmsPosts.length ? cms + 1 : 0) : cms,
        wp: wpPosts ? (wpPosts.length ? wp + 1 : 0) : wp,
      };
      setPosts((current) => sortByCreatedAt([
        ...current, ...(cmsPosts || []), ...(wpPosts || []).filter((item) => item.blogType === "blogs"),
      ]));
      setHasMore(Boolean(nextPage.current.cms || nextPage.current.wp));
      if ((cms && !cmsPosts) || (wp && !wpPosts)) {
        setLoadError("Some stories could not be loaded. Try again.");
      }
    } catch {
      setLoadError("More stories could not be loaded. Try again.");
    } finally {
      inFlight.current = false;
      setIsLoading(false);
    }
  };

  return (
    <Wrapper
      title={allData.meta?.meta_title || "Real Estate Insights | Inframantra"}
      description={allData.meta?.meta_description || "Explore homebuying guides, market news, and media coverage from Inframantra."}
    >
      <BlogLibrary data={allData} posts={posts} loadMore={loadMoreBlogs}
        isLoading={isLoading} hasMore={hasMore} loadError={loadError} />
    </Wrapper>
  );
}

export default Blogs;

async function readFeed(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export async function getStaticProps() {
  const base = `${process.env.apiUrl}/blog/pageDetail`;
  const [home, news, media, articles, blogs, wp] = await Promise.all([
    readFeed(`${base}?limit=10`),
    readFeed(`${base}?blogType=news&limit=6`),
    readFeed(`${base}?blogType=PressRelease&limit=6`),
    readFeed(`${base}?blogType=article&limit=6`),
    readFeed(`${base}?blogType=blogs&limit=10`),
    readFeed("https://cms.inframantra.com/wp-json/wp/v2/posts?_embed&per_page=20&orderby=date&order=desc"),
  ]);
  const wpPosts = Array.isArray(wp) ? wp.map(toWordPressBlogIndexPost) : [];
  const merge = (feed, type) => sortByCreatedAt([
    ...(feed?.result?.latestBlogList || []).map(toBlogIndexPost),
    ...wpPosts.filter((post) => post.blogType === type),
  ]);
  const meta = home?.result?.meta?.[0];
  return {
    props: {
      allData: {
        meta: { meta_title: meta?.meta_title || "", meta_description: meta?.meta_description || "" },
        featured: (home?.result?.featureBlogList || []).map(toBlogIndexPost),
        latest: merge(blogs, "blogs"),
        latestNews: merge(articles, "article"),
        trending: merge(news, "news"),
        PRSLIST: merge(media, "pr-media").slice(0, 6),
      },
    },
    revalidate: 60,
  };
}
