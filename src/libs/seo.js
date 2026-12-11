import { pageSeo, imageAlt } from "@/Data/seo-data";

export function getSeo(path) {
  const entry = pageSeo[path];
  if (!entry) return {};
  const meta = {};
  if (entry.title) meta.title = entry.title;
  if (entry.description) meta.description = entry.description;
  if (entry.keywords) meta.keywords = entry.keywords;
  if (entry.canonical) meta.alternates = { canonical: entry.canonical };
  return meta;
}

const SITE_URL = "https://displayrackmanufacturer.co.in";

export function selfCanonical(path) {
  return { alternates: { canonical: `${SITE_URL}${path}` } };
}

function normalizeSrc(src) {
  if (typeof src !== "string") return "";
  let s = src;
  try {
    const u = new URL(s, SITE_URL);
    s = u.searchParams.get("url") || u.pathname;
  } catch {
    // keep raw string
  }
  try {
    s = decodeURIComponent(s);
  } catch {
    // keep as-is when not valid percent-encoding
  }
  return s.replace(/^\/+/, "");
}

/** Alt image text for an image src; falls back to `fallback`. */
export function altFor(src, fallback = "") {
  return imageAlt[normalizeSrc(src)] ?? fallback;
}
