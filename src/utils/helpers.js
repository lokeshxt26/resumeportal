/**
 * Normalizes user-provided profile links so they always open properly in a new tab.
 * @param {string} input
 * @param {'github' | 'linkedin' | 'instagram' | 'youtube' | 'website'} type
 */
export function normalizeUrl(input, type) {
  if (!input) return "";
  const trimmed = input.trim();
  if (!trimmed) return "";

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (
    trimmed.startsWith("www.") ||
    trimmed.includes(".com") ||
    trimmed.includes(".org") ||
    trimmed.includes(".dev") ||
    trimmed.includes(".io") ||
    trimmed.includes(".app") ||
    trimmed.includes(".in")
  ) {
    return `https://${trimmed}`;
  }

  const cleanHandle = trimmed.replace(/^@/, "");
  switch (type) {
    case "github":
      return `https://github.com/${cleanHandle}`;
    case "linkedin":
      if (cleanHandle.includes("/")) {
        return `https://linkedin.com/${cleanHandle}`;
      }
      return `https://linkedin.com/in/${cleanHandle}`;
    case "instagram":
      return `https://instagram.com/${cleanHandle}`;
    case "youtube":
      return `https://youtube.com/@${cleanHandle}`;
    case "website":
      return `https://${trimmed}`;
    default:
      return `https://${trimmed}`;
  }
}

/**
 * Clean URL label without protocol for compact resume rendering
 */
export function cleanDisplayUrl(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/**
 * Formats YYYY-MM to readable "Mon YYYY"
 */
export function formatDate(dateStr) {
  if (!dateStr) return "";
  if (dateStr.toLowerCase() === "present") return "Present";

  const parts = dateStr.split("-");
  if (parts.length === 2) {
    const year = parts[0];
    const month = parseInt(parts[1], 10);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (month >= 1 && month <= 12) {
      return `${months[month - 1]} ${year}`;
    }
  }
  return dateStr;
}
