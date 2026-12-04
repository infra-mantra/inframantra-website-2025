import { toBlogIndexPost, toWordPressBlogIndexPost } from "../../../utils/blogIndexPosts.js";

const wordPressPosts = "https://cms.inframantra.com/wp-json/wp/v2/posts";

async function readPage(url, select) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  const data = await response.json();
  const rows = select(data, response.status);
  if (!Array.isArray(rows)) throw new Error("Invalid blog feed response");
  return rows;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }

  const { cms, wp } = req.query;
  if (![cms, wp].every((page) => typeof page === "string" && /^\d{1,4}$/.test(page))) {
    return res.status(400).json({ error: "Invalid page number" });
  }

  const [cmsResult, wpResult] = await Promise.allSettled([
    Number(cms) === 0 ? null : readPage(
      `${process.env.apiUrl}/blog/pageDetail?blogType=blogs&limit=10&pagination=${cms}`,
      (data, status) => status === 200 && data.result?.latestBlogList
    ),
    Number(wp) === 0 ? null : readPage(
      `${wordPressPosts}?_embed&per_page=20&page=${wp}&orderby=date&order=desc`,
      (data, status) => {
        if (status === 400 && data.code === "rest_post_invalid_page_number") return [];
        return status === 200 && data;
      }
    ),
  ]);

  if (cmsResult.status === "fulfilled" && wpResult.status === "fulfilled") {
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=120");
  }
  return res.status(200).json({
    cms: cmsResult.status === "fulfilled" ? cmsResult.value?.map(toBlogIndexPost) || null : null,
    wp: wpResult.status === "fulfilled" ? wpResult.value?.map(toWordPressBlogIndexPost) || null : null,
  });
}
