import he from "he";

function text(value) {
  return he.decode(String(value || "").replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();
}

function timestamp(value) {
  if (!value) return 0;
  const match = typeof value === "string" && value.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  return new Date(match ? `${match[3]}-${match[2]}-${match[1]}` : value).getTime() || 0;
}

export function toBlogIndexPost(post) {
  return {
    title: text(post.title || post.name),
    slug: post.slug || "",
    link: post.link || "",
    createdAt: timestamp(post.createdAt),
    shortDescription: text(post.shortDescription),
    writer_name: text(post.writer_name),
    images: [...new Set([
      post.file?.thumbnail, post.file?.path, post.thumbnail, post.image,
    ].filter(Boolean))],
  };
}

export function toWordPressBlogIndexPost(post) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const category = post._embedded?.["wp:term"]?.[0]?.find((term) => term.taxonomy === "category");
  return {
    ...toBlogIndexPost({
      title: post.title?.rendered,
      slug: post.slug,
      createdAt: post.date,
      shortDescription: post.excerpt?.rendered,
      writer_name: post._embedded?.author?.[0]?.name,
      thumbnail: media?.media_details?.sizes?.medium_large?.source_url,
      image: media?.source_url || post.yoast_head_json?.og_image?.[0]?.url,
    }),
    blogType: category?.slug || "blogs",
  };
}
