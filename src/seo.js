import { useEffect } from "react";

// Set VITE_SITE_URL at build time to the canonical origin, e.g.
// VITE_SITE_URL=https://thebeakon.com
// Without it, absolute URLs are omitted from structured data rather than
// guessed, so nothing incorrect is published to crawlers.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");

export function absUrl(path) {
  if (!SITE_URL) return undefined;
  return `${SITE_URL}${path}`;
}

// Removes undefined values so absent optional fields disappear from JSON-LD
// instead of serialising as null.
function clean(value) {
  if (Array.isArray(value)) return value.map(clean).filter((item) => item !== undefined);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, item]) => [key, clean(item)])
        .filter(([, item]) => item !== undefined && item !== null),
    );
  }
  return value;
}

function upsertMeta(selector, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
    document.head.appendChild(tag);
    return tag;
  }
  Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
  return tag;
}

function upsertLink(rel, href) {
  const selector = `link[rel="${rel}"]`;
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
}

// Applies title, description, canonical and social tags for the current view.
export function applySeo({ title, description, path, type = "website", published, image }) {
  if (title) document.title = title;

  if (description) {
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
  }

  if (title) {
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
  }

  upsertMeta('meta[property="og:type"]', { property: "og:type", content: type });
  upsertMeta('meta[property="og:site_name"]', {
    property: "og:site_name",
    content: "The Beakon",
  });
  upsertMeta('meta[name="twitter:card"]', {
    name: "twitter:card",
    content: "summary_large_image",
  });

  const canonical = absUrl(path || "/");
  if (canonical) {
    upsertLink("canonical", canonical);
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
  }

  // Articles pass their own cover; every other route falls back to the mark.
  // Always written, so navigating off an article cannot leave its image behind.
  const ogImage = absUrl(image || "/beakon-symbol-gold.png");
  if (ogImage) {
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: ogImage });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: ogImage });
  }

  if (published) {
    upsertMeta('meta[property="article:published_time"]', {
      property: "article:published_time",
      content: published,
    });
  }
}

// Injects a JSON-LD block and removes it when the view unmounts.
export function useJsonLd(id, data) {
  useEffect(() => {
    if (!data) return undefined;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = `ld-${id}`;
    script.textContent = JSON.stringify(clean(data));

    const existing = document.getElementById(`ld-${id}`);
    if (existing) existing.remove();
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [id, data]);
}
