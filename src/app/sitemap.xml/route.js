import { connection } from "next/server";
import { getBlogPosts } from "@/lib/blogs";
import { getHomeMetadata } from "@/lib/home-content";

function escapeXml(value) {
  return String(value).replace(/[<>&'"]/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    };
    return entities[character];
  });
}

function renderUrl({ url, lastModified, priority }) {
  return [
    "<url>",
    `  <loc>${escapeXml(url)}</loc>`,
    `  <lastmod>${lastModified}</lastmod>`,
    `  <priority>${priority}</priority>`,
    "</url>",
  ]
    .join("\n");
}

export async function GET() {
  const { metadataBase, alternates } = getHomeMetadata();
  const absoluteUrl = (path) => new URL(path, metadataBase).href;
  const languages = Object.fromEntries(
    Object.entries(alternates.languages).map(([locale, path]) => [
      locale,
      absoluteUrl(path),
    ]),
  );
  const lastModified = new Date().toISOString().slice(0, 10);
  const pages = [
    ...Array.from(new Set(Object.values(languages)), (url) => ({
      url,
      lastModified,
      priority: url === absoluteUrl("/") ? 1 : 0.9,
    })),
    ...[
      { path: "/blog", priority: 0.8 },
      { path: "/privacy-policy", priority: 0.5 },
      { path: "/terms-and-conditions", priority: 0.5 },
    ].map(({ path, priority }) => ({
      url: absoluteUrl(path),
      lastModified,
      priority,
    })),
  ];

  await connection();
  const posts = await getBlogPosts();
  const slugs = new Set(posts.map(({ slug }) => slug));
  const entries = [
    ...pages,
    ...Array.from(slugs, (slug) => ({
      url: absoluteUrl(`/blog/${encodeURIComponent(slug)}`),
      lastModified,
      priority: 0.7,
    })),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((entry) => renderUrl(entry)),
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
