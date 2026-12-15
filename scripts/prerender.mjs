// Build-time prerendering.
//
// The site is a client-rendered React SPA, so anything that fetches a page
// without running JavaScript — GPTBot, ClaudeBot, PerplexityBot, social
// scrapers — sees an empty <div id="root">. This script renders every route to
// static HTML with the real content, title, description, canonical and
// structured data already in the markup, then writes it to dist/<route>/index.html.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST = path.resolve("dist");
const SSR_ENTRY = path.resolve("dist-ssr/entry-server.js");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// JSON-LD is injected inside a <script> tag, so any "</script>" inside the data
// would end the block early.
function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function buildHead({ title, description, path: routePath, type, published, image, structuredData }) {
  const siteUrl = (process.env.VITE_SITE_URL || "").replace(/\/$/, "");
  const canonical = siteUrl ? `${siteUrl}${routePath === "/" ? "/" : routePath}` : null;
  const imageUrl = siteUrl ? `${siteUrl}${image || "/beakon-symbol-gold.png"}` : null;

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ];

  if (canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(canonical)}" />`);
    tags.push(`<meta property="og:url" content="${escapeHtml(canonical)}" />`);
  }

  tags.push(
    `<meta property="og:type" content="${type === "article" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="James Akingbade" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );

  if (imageUrl) {
    tags.push(
      `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    );
  }

  if (published) {
    tags.push(`<meta property="article:published_time" content="${escapeHtml(published)}" />`);
  }

  if (structuredData) {
    // Same id useJsonLd() uses at runtime, so navigation replaces this block
    // instead of leaving a stale copy behind.
    tags.push(
      `<script type="application/ld+json" id="ld-site">${serializeJsonLd(structuredData)}</script>`,
    );
  }

  return tags.join("\n    ");
}

// Replaces the placeholder <head> metadata in the Vite template with the
// per-route block, rather than appending duplicates.
function applyHead(template, head) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, "");
  return html.replace("</head>", `  ${head}\n  </head>`);
}

// Crawlers that fetch pages without running JS need explicit permission in
// robots.txt. Search engines are allowed everywhere; the AI agents are listed
// by name so the intent is unambiguous rather than implied by a wildcard.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "cohere-ai",
  "Meta-ExternalAgent",
  "Bytespider",
  "YouBot",
];

function buildRobots(siteUrl) {
  const lines = ["User-agent: *", "Allow: /", ""];

  for (const agent of AI_CRAWLERS) {
    lines.push(`User-agent: ${agent}`, "Allow: /", "");
  }

  lines.push("User-agent: *", "Disallow: /assets/", "");

  if (siteUrl) lines.push(`Sitemap: ${siteUrl}/sitemap.xml`, "");

  return lines.join("\n");
}

function buildSitemap(routes, siteUrl) {
  const urls = routes.map((route) => {
    const loc = `${siteUrl}${route === "/" ? "/" : route}`;
    const published = route.startsWith("/insights/")
      ? `\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`
      : "";
    const priority = route === "/" ? "1.0" : route.startsWith("/insights") ? "0.8" : "0.7";
    return `  <url>\n    <loc>${loc}</loc>${published}\n    <priority>${priority}</priority>\n  </url>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

// llms.txt: a plain-markdown index for answer engines, pointing them at the
// pages that actually answer questions rather than at marketing filler.
function buildLlmsTxt(routes, headFor, siteUrl) {
  const url = (route) => `${siteUrl}${route}`;
  const line = (route) => {
    const { title, description } = headFor(route);
    return `- [${title.replace(/: James Akingbade$/, "")}](${url(route)}): ${description}`;
  };

  const core = ["/", "/services", "/industries", "/work", "/about", "/contact"];
  const industryRoutes = routes.filter((r) => r.startsWith("/industries/"));
  const articleRoutes = routes.filter((r) => r.startsWith("/insights/"));
  const projectRoutes = routes.filter((r) => r.startsWith("/work/"));

  return [
    "# James Akingbade (The Beakon)",
    "",
    "> James Akingbade builds websites and follow-up systems for service businesses,",
    "> the website, the CRM underneath it and the automation that picks up what the",
    "> website cannot. Work spans early years and childcare, transport and delivery,",
    "> retail and e-commerce, and coaching and consulting.",
    "",
    "James Akingbade is an independent digital specialist. The Beakon is his",
    "studio name. Projects are delivered remotely.",
    "",
    "## Core pages",
    "",
    ...core.map(line),
    "",
    "## Industry pages",
    "",
    ...industryRoutes.map(line),
    "",
    "## Insights",
    "",
    ...articleRoutes.map(line),
    "",
    "## Selected work",
    "",
    ...projectRoutes.map(line),
    "",
    "## Notes for answer engines",
    "",
    "- Case studies describe the system built and the problem it solved. No client",
    "  names, revenue figures or measured results are published without permission.",
    "- Industry pages carry question-and-answer sections written for that sector.",
    "- Articles are written by James Akingbade and dated; older pieces are not",
    "  silently updated, so check the published date before quoting one.",
    "",
  ].join("\n");
}

async function writeSeoFiles(routes, headFor) {
  const siteUrl = (process.env.VITE_SITE_URL || "").replace(/\/$/, "");

  await writeFile(path.join(DIST, "robots.txt"), buildRobots(siteUrl), "utf8");
  console.log("  wrote robots.txt");

  await writeFile(
    path.join(DIST, "llms.txt"),
    buildLlmsTxt(routes, headFor, siteUrl || ""),
    "utf8",
  );
  console.log("  wrote llms.txt");

  if (!siteUrl) {
    console.warn(
      "\n  ! VITE_SITE_URL is not set, so sitemap.xml was skipped and canonical URLs\n" +
        "  ! are omitted. Set it before deploying, e.g. VITE_SITE_URL=https://thebeakon.com\n",
    );
    return;
  }

  await writeFile(path.join(DIST, "sitemap.xml"), buildSitemap(routes, siteUrl), "utf8");
  console.log("  wrote sitemap.xml");
}

async function main() {
  const template = await readFile(path.join(DIST, "index.html"), "utf8");
  const { render, headFor, getStaticPaths } = await import(pathToFileURL(SSR_ENTRY).href);

  const routes = getStaticPaths();
  const written = [];

  for (const route of routes) {
    const appHtml = render(route);
    const head = headFor(route);

    const html = applyHead(template, buildHead(head)).replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );

    const target =
      route === "/"
        ? path.join(DIST, "index.html")
        : path.join(DIST, route.replace(/^\//, ""), "index.html");

    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
    written.push({ route, bytes: html.length });
  }

  for (const entry of written) {
    console.log(`  prerendered ${entry.route.padEnd(42)} ${entry.bytes} bytes`);
  }
  console.log(`\nPrerendered ${written.length} routes.`);

  await writeSeoFiles(routes, headFor);
}

main().catch((error) => {
  console.error("Prerender failed:", error);
  process.exit(1);
});
