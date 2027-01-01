/**
 * Checks whether a URL uses a safe web protocol (prevents javascript:, data:, vbscript:, etc.).
 */
export function isSafeHttpUrl(url) {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Checks if a trimmed string looks like a bare domain or URL (e.g. example.net, github.com/user, www.site.io/app).
 */
function looksLikeDomain(value) {
  if (!value || /\s/.test(value)) return false;
  return /^([a-z0-9-]+\.)+[a-z]{2,}([/:?#].*)?$/i.test(value);
}

/**
 * Normalizes and validates user-provided URLs so they always open properly in a new tab.
 * Handles URLs entered with or without https://, protocol-relative // URLs, or platform handles.
 * Never replaces user input with dummy links and rejects unsafe protocols.
 *
 * @param {string} input
 * @param {'github' | 'linkedin' | 'instagram' | 'youtube' | 'website'} type
 * @returns {string} Valid absolute http(s) URL or ""
 */
export function normalizeUrl(input, type = "website") {
  if (!input || typeof input !== "string") return "";
  const trimmed = input.trim();
  if (!trimmed) return "";

  // Reject unsafe schemes immediately
  if (/^(javascript|vbscript|data|file):/i.test(trimmed)) {
    return "";
  }

  // If user pasted a mailto: or tel: link into a generic link field, ignore for http links
  if (/^(mailto|tel):/i.test(trimmed)) {
    return "";
  }

  // Already absolute http/https
  if (/^https?:\/\//i.test(trimmed)) {
    return isSafeHttpUrl(trimmed) ? trimmed : "";
  }

  // Protocol-relative URL (//example.com)
  if (trimmed.startsWith("//")) {
    const candidate = `https:${trimmed}`;
    return isSafeHttpUrl(candidate) ? candidate : "";
  }

  // Bare domain (with or without www. and path)
  if (looksLikeDomain(trimmed)) {
    const candidate = `https://${trimmed}`;
    return isSafeHttpUrl(candidate) ? candidate : "";
  }

  // Platform-specific handle handling
  const cleanHandle = trimmed.replace(/^@+/, "").replace(/^\/+/, "");
  if (!cleanHandle || /\s/.test(cleanHandle)) return "";

  let candidate = "";
  switch (type) {
    case "github":
      candidate = `https://github.com/${cleanHandle}`;
      break;
    case "linkedin":
      if (/^(in|company|pub|school)\//i.test(cleanHandle)) {
        candidate = `https://www.linkedin.com/${cleanHandle}`;
      } else if (cleanHandle.includes("/")) {
        candidate = `https://www.linkedin.com/${cleanHandle}`;
      } else {
        candidate = `https://www.linkedin.com/in/${cleanHandle}`;
      }
      break;
    case "instagram":
      candidate = `https://www.instagram.com/${cleanHandle}`;
      break;
    case "youtube":
      if (/^(@|channel\/|c\/|user\/)/i.test(trimmed)) {
        candidate = `https://www.youtube.com/${trimmed.replace(/^\/+/, "")}`;
      } else {
        candidate = `https://www.youtube.com/@${cleanHandle}`;
      }
      break;
    case "website":
    default:
      // Reject single words without a dot when used as a generic website
      return "";
  }

  return isSafeHttpUrl(candidate) ? candidate : "";
}

/**
 * Validates and builds a safe mailto: href from an email address.
 */
export function normalizeMailtoUrl(email) {
  if (!email || typeof email !== "string") return "";
  const cleaned = email.trim().replace(/^mailto:/i, "").trim();
  if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) return "";
  return `mailto:${cleaned}`;
}

/**
 * Validates and builds a safe tel: href from a phone number string.
 */
export function normalizeTelUrl(phone) {
  if (!phone || typeof phone !== "string") return "";
  const cleaned = phone.trim().replace(/^tel:/i, "").trim();
  const hasPlus = cleaned.startsWith("+");
  const digits = cleaned.replace(/[^\d]/g, "");
  if (digits.length < 3) return "";
  return `tel:${hasPlus ? "+" : ""}${digits}`;
}

/**
 * Validates whether a user-entered string is a usable URL for display/UI feedback.
 */
export function isValidUserUrl(input, type = "website") {
  if (!input || !input.trim()) return true; // empty is allowed (optional)
  return Boolean(normalizeUrl(input, type));
}

/**
 * Clean URL label without protocol or trailing slash for compact resume rendering.
 */
export function cleanDisplayUrl(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
}

/**
 * Formats YYYY-MM or free-text date strings to readable "Mon YYYY".
 */
export function formatDate(dateStr) {
  if (!dateStr) return "";
  const s = String(dateStr).trim();
  if (s.toLowerCase() === "present") return "Present";

  const parts = s.split("-");
  if (parts.length === 2 && /^\d{4}$/.test(parts[0]) && /^\d{1,2}$/.test(parts[1])) {
    const year = parts[0];
    const month = parseInt(parts[1], 10);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (month >= 1 && month <= 12) {
      return `${months[month - 1]} ${year}`;
    }
  }
  return s;
}

/**
 * Splits a full name into first/middle and last name for visual templates that style the surname.
 */
export function splitName(fullName = "") {
  const parts = String(fullName).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return {
    first: parts.slice(0, -1).join(" "),
    last: parts[parts.length - 1]
  };
}

/**
 * Normalizes a hex color and returns a light tinted background rgba string.
 */
export function hexToRgba(hex, alpha = 0.1) {
  if (!hex || typeof hex !== "string") return `rgba(30, 58, 138, ${alpha})`;
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(30, 58, 138, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return `rgba(30, 58, 138, ${alpha})`;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
