import type { APIRoute } from "astro";
import { articles } from "../data/articles";
import { categories, SITE } from "../data/site";

export const GET: APIRoute = () => {
  const staticPages = [
    { loc: "/", changefreq: "daily", priority: "1.0", lastmod: "2026-12-02" },
    { loc: "/blog", changefreq: "daily", priority: "0.9", lastmod: "2026-12-02" },
    { loc: "/setup", changefreq: "weekly", priority: "0.9", lastmod: "2026-12-02" },
    { loc: "/compare", changefreq: "weekly", priority: "0.8", lastmod: "2026-12-02" },
    { loc: "/about", changefreq: "monthly", priority: "0.6", lastmod: "2026-12-01" },
    { loc: "/contact", changefreq: "monthly", priority: "0.7", lastmod: "2026-12-01" },
  ];

  const categoryEntries = categories.map((cat) => ({
    loc: `/category/${cat.slug}`,
    changefreq: "weekly",
    priority: "0.8",
    lastmod: "2026-12-02",
  }));

  const articleEntries = articles.map((post) => ({
    loc: `/blog/${post.slug}`,
    changefreq: "monthly",
    priority: post.featured ? "0.9" : "0.8",
    lastmod: post.updatedDate,
  }));

  const urls = [...staticPages, ...categoryEntries, ...articleEntries];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE.domain}${u.loc === "/" ? "" : u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
