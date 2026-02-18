import { COURTS } from "@/config/courts";

export const sanitizeSearchQuery = (query) => {
  if (typeof query !== "string") return "";
  return query.trim().replace(/\s+/g, " ");
};

export const buildSearchUrl = (courtKey, query) => {
  const court = COURTS[courtKey];
  const sanitized = sanitizeSearchQuery(query);

  if (!court || !sanitized) return null;

  const encoded = encodeURIComponent(sanitized);
  return `${court.baseUrl}${encoded}`;
};

export const openCourtSearch = (courtKey, query) => {
  const url = buildSearchUrl(courtKey, query);
  if (!url) return false;

  window.open(url, "_blank", "noopener,noreferrer");
  return true;
};
