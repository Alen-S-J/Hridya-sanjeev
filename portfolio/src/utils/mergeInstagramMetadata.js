/**
 * Joins base works (URL order from instagramWorks) with Apify/scraped metadata
 * (`public/instagram-works-metadata.json`).
 */

/**
 * @param {Array<{ id: string, url: string, kind: string }>} baseWorks
 * @param {Array<Record<string, unknown>>} metadataRows
 * @returns {Array<object>}
 */
export function mergeWorksWithMetadata(baseWorks, metadataRows) {
  if (!Array.isArray(metadataRows) || metadataRows.length === 0) {
    return baseWorks;
  }

  const byShortCode = new Map();
  for (const row of metadataRows) {
    const code = row?.shortCode;
    if (typeof code === "string" && code.length > 0) {
      byShortCode.set(code, row);
    }
  }

  return baseWorks.map((w) => {
    const m = byShortCode.get(w.id);
    if (!m) return w;

    return {
      ...w,
      __enriched: true,
      ownerFullName: m.ownerFullName ?? "",
      ownerUsername: m.ownerUsername ?? "",
      caption: m.caption ?? "",
      hashtags: Array.isArray(m.hashtags) ? m.hashtags : [],
      likesCount: typeof m.likesCount === "number" ? m.likesCount : null,
      commentsCount: typeof m.commentsCount === "number" ? m.commentsCount : null,
      displayUrl: m.displayUrl ?? "",
      igType: m.type ?? "",
      carouselImageCount:
        m.type === "Sidecar" && Array.isArray(m.images) ? m.images.length : null,
      locationName: m.locationName ?? "",
      videoViewCount:
        typeof m.videoViewCount === "number" ? m.videoViewCount : null,
      postedAt: typeof m.timestamp === "string" ? m.timestamp : "",
    };
  });
}
