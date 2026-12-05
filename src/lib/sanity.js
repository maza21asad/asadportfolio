import { useEffect, useState } from "react";

// Reads published content from Sanity. Visitors can only read; editing happens
// in the Studio, which needs your login. When no project ID is set, every page
// falls back to its sample entries, so the site still works.
const PROJECT_ID = process.env.REACT_APP_SANITY_PROJECT_ID;
const DATASET = process.env.REACT_APP_SANITY_DATASET || "production";

export const sanityConfigured = Boolean(PROJECT_ID);

async function sanityFetch(query, signal) {
  const url =
    "https://" + PROJECT_ID + ".apicdn.sanity.io/v2024-01-01/data/query/" +
    DATASET + "?query=" + encodeURIComponent(query);
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("Sanity request failed: " + res.status);
  const json = await res.json();
  return json.result;
}

// status is "off" (not set up), "loading", "ready" or "error".
export function useSanity(query) {
  const [state, setState] = useState({
    status: sanityConfigured ? "loading" : "off",
    data: null,
  });

  useEffect(() => {
    if (!sanityConfigured) return undefined;
    const controller = new AbortController();
    sanityFetch(query, controller.signal).then(
      (data) => setState({ status: "ready", data }),
      (err) => {
        if (err.name !== "AbortError") setState({ status: "error", data: null });
      }
    );
    return () => controller.abort();
  }, [query]);

  return state;
}

export function imageUrl(url, width) {
  return url ? url + "?w=" + width + "&auto=format" : "";
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

const RUN_FIELDS =
  '{_id, title, date, distance, description, resultLink, "certUrl": certificate.asset->url, "certType": certificate.asset->mimeType}';

export const QUERIES = {
  runs: '*[_type == "runningResult"] | order(date desc) ' + RUN_FIELDS,
  latestRuns: '*[_type == "runningResult"] | order(date desc) [0...3] ' + RUN_FIELDS,
  events:
    '*[_type == "event"] | order(date desc) {_id, title, date, place, description, "imageUrl": image.asset->url, "imageAlt": image.alt}',
  certificates:
    '*[_type == "certificate"] | order(date desc) {_id, title, issuer, date, "fileUrl": file.asset->url, "fileType": file.asset->mimeType}',
  photos:
    '*[_type == "photo"] | order(date desc, _createdAt desc) {_id, title, caption, "url": image.asset->url, "alt": image.alt}',
  projects:
    '*[_type == "project"] | order(order asc, _createdAt desc) {_id, title, category, description, tags, link, "coverUrl": cover.asset->url, "coverAlt": cover.alt}',
  featuredProjects:
    '*[_type == "project" && featured == true] | order(order asc, _createdAt desc) [0...4] {_id, title, category, description, tags, link, "coverUrl": cover.asset->url, "coverAlt": cover.alt}',
  settings: '*[_type == "siteSettings"][0]{stravaUrl}',
};

// Gives a project without a cover picture its two-letter badge and colour mix.
export function projectBadge(title) {
  const words = (title || "?").split(/\s+/).filter(Boolean);
  const initials = (words[0][0] + (words[1] ? words[1][0] : words[0][1] || "")).toUpperCase();
  let sum = 0;
  for (const ch of title || "") sum += ch.charCodeAt(0);
  return { initials, mix: 35 + (sum % 40) };
}
