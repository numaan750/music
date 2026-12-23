import "server-only";

import { cache } from "react";
import sanitizeHtml from "sanitize-html";

export const BLOG_POSTS_CACHE_TAG = "rankonpilot-blog-posts";
export const BLOG_PAGE_SIZE = 12;

const apiPageSize = 100;
const slugPattern = /^[a-z0-9][a-z0-9_-]{0,199}$/i;
const allowedTags = [
  ...new Set([
    ...sanitizeHtml.defaults.allowedTags,
    "img",
    "figure",
    "figcaption",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "iframe",
  ]),
];

const sanitizeOptions = {
  allowedTags,
  allowedIframeHostnames: [
    "youtube.com",
    "www.youtube.com",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel", "title"],
    h2: ["id"],
    h3: ["id"],
    h4: ["id"],
    h5: ["id"],
    h6: ["id"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    iframe: [
      "src",
      "title",
      "width",
      "height",
      "allow",
      "allowfullscreen",
      "loading",
    ],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  transformTags: {
    a: sanitizeHtml.simpleTransform(
      "a",
      { target: "_blank", rel: "noopener noreferrer" },
      true,
    ),
    img: (tagName, attributes) => ({
      tagName,
      attribs: { ...attributes, loading: "lazy" },
    }),
  },
};

function firstString(...values) {
  return (
    values.find((value) => typeof value === "string" && value.trim())?.trim() ??
    ""
  );
}

function getApiConfig() {
  const apiUrl = process.env.RANKONPILOT_API_URL?.trim();
  const endpoint = process.env.RANKONPILOT_BLOG_ENDPOINT?.trim();
  const apiKey = process.env.RANKONPILOT_API_KEY?.trim();
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL?.trim();

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    throw new Error(
      "RankOnPilot blog integration is missing required environment configuration.",
    );
  }

  let baseUrl;
  let website;
  let endpointUrl;
  try {
    baseUrl = new URL(apiUrl);
    website = new URL(websiteUrl);
    endpointUrl = new URL(endpoint, baseUrl);
  } catch {
    throw new Error("RankOnPilot blog API URLs are invalid.");
  }

  if (
    baseUrl.protocol !== "https:" ||
    !["https:", "http:"].includes(website.protocol) ||
    endpointUrl.origin !== baseUrl.origin
  ) {
    throw new Error("RankOnPilot blog API URLs are invalid.");
  }

  endpointUrl.searchParams.set("websiteUrl", websiteUrl);

  return { endpointUrl, apiKey, websiteOrigin: website.origin };
}

function extractPosts(payload, depth = 0) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (!payload || typeof payload !== "object" || depth > 4) {
    return null;
  }

  if (payload.article && typeof payload.article === "object") {
    return [payload.article];
  }

  for (const key of ["blogs", "posts", "articles", "items", "results"]) {
    if (Array.isArray(payload[key])) {
      return payload[key];
    }
  }

  if (payload.slug || payload.path) {
    return [payload];
  }

  return extractPosts(payload.data ?? payload.result, depth + 1);
}

function getImageUrl(value) {
  const source =
    typeof value === "string"
      ? value.trim()
      : firstString(value?.url, value?.src, value?.secureUrl);

  if (!source) {
    return "";
  }
  if (source.startsWith("/") && !source.startsWith("//")) {
    return source;
  }

  try {
    const url = new URL(source);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

function getDate(value) {
  if (!value) {
    return { date: "", dateTime: "" };
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return { date: "", dateTime: "" };
  }

  return {
    date: date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    dateTime: date.toISOString(),
  };
}

function getImageDimension(value, fallback) {
  const dimension = Number(value);
  return Number.isFinite(dimension) && dimension > 0
    ? Math.round(dimension)
    : fallback;
}

function normalizeSections(sections) {
  if (!Array.isArray(sections)) {
    return [];
  }

  return sections
    .map((section) => {
      if (!section || typeof section !== "object") {
        return null;
      }

      const heading = firstString(section.heading, section.title, section.name);
      if (!heading) {
        return null;
      }

      const id =
        firstString(section.id, section.anchor) ||
        heading
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

      return { id, heading };
    })
    .filter(Boolean);
}

function addHeadingIds(html, declaredSections) {
  const usedIds = new Set();
  const sections = [];
  const bodyHtml = html.replace(
    /<(h[2-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi,
    (match, tagName, attributes, contents) => {
      const heading = sanitizeHtml(contents, {
        allowedTags: [],
        allowedAttributes: {},
      }).trim();
      if (!heading) {
        return match;
      }

      const existingId = attributes.match(/\bid=["']([^"']+)["']/i)?.[1];
      const declared = declaredSections.find(
        (section) =>
          section.heading.toLowerCase() === heading.toLowerCase() ||
          section.id === existingId,
      );
      const baseId =
        (declared?.id || heading)
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, "-")
          .replace(/^-+|-+$/g, "") || `section-${sections.length + 1}`;
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);
      sections.push({ id, heading });

      const cleanAttributes = attributes.replace(
        /\s+id=["'][^"']*["']/i,
        "",
      );
      return `<${tagName}${cleanAttributes} id="${id}">${contents}</${tagName}>`;
    },
  );

  return { bodyHtml, sections };
}

function getReadTime(value, html, excerpt) {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return `${Math.ceil(value)} min read`;
  }

  const text = sanitizeHtml(html || excerpt, {
    allowedTags: [],
    allowedAttributes: {},
  });
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 220))} min read`;
}

function getFaqs(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((faq) => {
      if (!faq || typeof faq !== "object") {
        return null;
      }

      const question = sanitizeHtml(firstString(faq.question), {
        allowedTags: [],
        allowedAttributes: {},
      });
      const answer = sanitizeHtml(firstString(faq.answer), {
        allowedTags: [],
        allowedAttributes: {},
      });

      return question && answer ? { question, answer } : null;
    })
    .filter(Boolean);
}

function getRawWebsiteUrl(record) {
  return (
    record.websiteUrl ??
    record.website_url ??
    record.website?.url ??
    record.siteUrl ??
    record.site_url ??
    record.site?.url ??
    (typeof record.website === "string" ? record.website : "")
  );
}

function normalizePost(record, websiteOrigin, includeContent = true) {
  if (!record || typeof record !== "object") {
    return null;
  }

  const rawWebsiteUrl = getRawWebsiteUrl(record);
  if (rawWebsiteUrl) {
    try {
      if (new URL(rawWebsiteUrl).origin !== websiteOrigin) {
        return null;
      }
    } catch {
      return null;
    }
  }

  const status = firstString(record.status, record.state).toLowerCase();
  if (
    (status && status !== "published") ||
    record.published === false ||
    record.isPublished === false
  ) {
    return null;
  }

  const slug = firstString(record.slug, record.path)
    .replace(/^\/+|\/+$/g, "")
    .replace(/^blog\//i, "");
  const title = firstString(record.title, record.name);
  if (!slugPattern.test(slug) || !title) {
    return null;
  }

  const rawHtml = firstString(
    record.bodyHtml,
    record.body_html,
    record.contentHtml,
    record.content_html,
    record.html,
    record.content,
    record.body,
  );
  const declaredSections = includeContent
    ? normalizeSections(record.sections ?? record.tableOfContents)
    : [];
  const cleanHtml = includeContent
    ? sanitizeHtml(rawHtml, sanitizeOptions)
    : "";
  const { bodyHtml, sections } = includeContent
    ? addHeadingIds(cleanHtml, declaredSections)
    : { bodyHtml: "", sections: [] };
  const rawExcerpt = firstString(
    record.excerpt,
    record.metaDescription,
    record.meta_description,
    record.description,
  );
  const excerpt =
    sanitizeHtml(rawExcerpt, { allowedTags: [], allowedAttributes: {} }) ||
    sanitizeHtml(rawHtml, { allowedTags: [], allowedAttributes: {} })
      .trim()
      .slice(0, 220);
  const publishedAt =
    record.dateTime ??
    record.publishedAt ??
    record.published_at ??
    record.createdAt ??
    record.created_at;
  const { date, dateTime } = getDate(publishedAt);
  const image = getImageUrl(
    record.image ??
      record.featuredImage ??
      record.featured_image ??
      record.coverImage ??
      record.cover_image,
  );
  const rawCategory =
    record.category ?? record.categoryName ?? record.category_name;
  const category = Array.isArray(rawCategory)
    ? rawCategory
        .map((item) =>
          typeof item === "string"
            ? item
            : firstString(item?.name, item?.title),
        )
        .filter(Boolean)
        .join(", ")
    : typeof rawCategory === "object"
      ? firstString(rawCategory?.name, rawCategory?.title) || "AI music tips"
      : firstString(rawCategory) || "AI music tips";

  return {
    id: firstString(record.id, record._id, slug),
    slug,
    title,
    excerpt,
    date,
    dateTime,
    readTime: getReadTime(
      record.readTime ?? record.read_time ?? record.readingTime,
      rawHtml,
      excerpt,
    ),
    category,
    image,
    imageAlt: firstString(record.imageAlt, record.image_alt, title),
    imageWidth: getImageDimension(
      record.imageWidth ?? record.image_width,
      1200,
    ),
    imageHeight: getImageDimension(
      record.imageHeight ?? record.image_height,
      675,
    ),
    sections: sections.length ? sections : declaredSections,
    faqs: includeContent ? getFaqs(record.faqs ?? record.faq) : [],
    bodyHtml,
  };
}

export function getBlogPostSummary(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    dateTime: post.dateTime,
    readTime: post.readTime,
    category: post.category,
    image: post.image,
    imageAlt: post.imageAlt,
    imageWidth: post.imageWidth,
    imageHeight: post.imageHeight,
  };
}

async function fetchRankOnPilot(url, apiKey) {
  let response;
  try {
    response = await fetch(url, {
      method: "GET",
      cache: "force-cache",
      next: { revalidate: 300, tags: [BLOG_POSTS_CACHE_TAG] },
      signal: AbortSignal.timeout(15000),
      headers: {
        Accept: "application/json",
        "x-api-key": apiKey,
      },
    });
  } catch (error) {
    throw new Error("Could not connect to the RankOnPilot blog API.", {
      cause: error,
    });
  }

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`RankOnPilot blog API returned HTTP ${response.status}.`);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new Error("RankOnPilot returned an invalid JSON response.", {
      cause: error,
    });
  }
}

async function fetchBlogApiPage(endpointUrl, apiKey, page, limit) {
  const requestUrl = new URL(endpointUrl);
  requestUrl.searchParams.set("page", String(page));
  requestUrl.searchParams.set("limit", String(limit));

  const payload = await fetchRankOnPilot(requestUrl, apiKey);
  if (!payload) {
    return { records: [], hasMore: false, totalPages: 0 };
  }

  const records = extractPosts(payload);
  if (!records) {
    throw new Error("RankOnPilot response did not contain a blog article list.");
  }

  const pagination =
    payload?.pagination ??
    payload?.data?.pagination ??
    payload?.meta ??
    payload?.data?.meta ??
    {};
  const rawTotalPages = Number(pagination.totalPages ?? payload?.totalPages);
  const totalPages =
    Number.isFinite(rawTotalPages) && rawTotalPages > 0 ? rawTotalPages : 0;
  const explicitHasMore =
    typeof pagination.hasMore === "boolean"
      ? pagination.hasMore
      : typeof payload?.hasMore === "boolean"
        ? payload.hasMore
        : null;
  const hasMore =
    explicitHasMore ??
    (totalPages > 0 ? page < totalPages : records.length >= limit);

  return { records, hasMore, explicitHasMore, totalPages };
}

export async function getBlogPostsPage(page = 1) {
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000) {
    throw new Error("Blog page number is invalid.");
  }

  const { endpointUrl, apiKey, websiteOrigin } = getApiConfig();
  const result = await fetchBlogApiPage(
    endpointUrl,
    apiKey,
    page,
    BLOG_PAGE_SIZE,
  );
  const posts = result.records
    .map((record) => normalizePost(record, websiteOrigin, false))
    .filter(Boolean);
  return { posts, hasMore: result.hasMore };
}

export const getBlogPosts = cache(async () => {
  const { endpointUrl, apiKey, websiteOrigin } = getApiConfig();
  const allRecords = [];
  const seenSlugs = new Set();
  const maxPages = 100;

  for (let page = 1; page <= maxPages; page += 1) {
    const result = await fetchBlogApiPage(
      endpointUrl,
      apiKey,
      page,
      apiPageSize,
    );
    if (!result.records.length) {
      if (result.explicitHasMore || result.totalPages > page) {
        throw new Error("RankOnPilot pagination ended before its reported total.");
      }
      break;
    }

    let newRecords = 0;
    for (const record of result.records) {
      if (!record || typeof record !== "object") {
        continue;
      }
      const uniqueKey = firstString(
        record.slug,
        record.path,
        record.id,
        record._id,
      );
      if (!uniqueKey || seenSlugs.has(uniqueKey)) {
        continue;
      }
      seenSlugs.add(uniqueKey);
      allRecords.push(record);
      newRecords += 1;
    }

    if (newRecords === 0) {
      if (result.explicitHasMore || result.totalPages > page) {
        throw new Error("RankOnPilot pagination did not return new articles.");
      }
      break;
    }

    if (result.totalPages > 0 && page >= result.totalPages) {
      break;
    }
    if (result.explicitHasMore === false) {
      break;
    }
    if (page === maxPages) {
      throw new Error("RankOnPilot returned more articles than the page limit.");
    }
  }

  return allRecords
    .map((record) => normalizePost(record, websiteOrigin, false))
    .filter(Boolean)
    .sort(
      (first, second) =>
        (Date.parse(second.dateTime) || 0) -
        (Date.parse(first.dateTime) || 0),
    );
});

export const getBlogPostPageData = cache(async (slug) => {
  if (!slugPattern.test(slug)) {
    return null;
  }

  const { endpointUrl, apiKey, websiteOrigin } = getApiConfig();
  const requestUrl = new URL(endpointUrl);
  requestUrl.searchParams.set("slug", slug);
  const payload = await fetchRankOnPilot(requestUrl, apiKey);
  if (!payload) {
    return null;
  }

  const records = extractPosts(payload) ?? [];
  const articleRecord = records.find(
    (record) =>
      firstString(record?.slug, record?.path)
        .replace(/^\/+|\/+$/g, "")
        .replace(/^blog\//i, "") === slug,
  );
  const post = normalizePost(articleRecord, websiteOrigin);
  if (!post) {
    return null;
  }

  const relatedRecords =
    articleRecord.relatedPosts ??
    articleRecord.related_posts ??
    articleRecord.relatedArticles ??
    articleRecord.related_articles ??
    articleRecord.relatedBlogs ??
    articleRecord.related_blogs;
  let relatedPosts = Array.isArray(relatedRecords)
    ? relatedRecords
        .map((record) => normalizePost(record, websiteOrigin, false))
        .filter((record) => record && record.slug !== post.slug)
        .map(getBlogPostSummary)
    : [];

  if (relatedPosts.length < 3) {
    const firstPage = await getBlogPostsPage(1);
    const summaries = firstPage.posts
      .filter((item) => item.slug !== post.slug)
      .map(getBlogPostSummary);
    const seenSlugs = new Set(relatedPosts.map((item) => item.slug));
    relatedPosts = [
      ...relatedPosts,
      ...summaries.filter((item) => !seenSlugs.has(item.slug)),
    ];
  }

  return {
    post,
    relatedPosts: relatedPosts.slice(0, 3),
  };
});
