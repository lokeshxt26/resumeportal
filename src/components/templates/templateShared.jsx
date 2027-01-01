import React from "react";
import { Mail, Phone, MapPin, Globe, ExternalLink } from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon, YoutubeIcon } from "../icons/SocialIcons";
import { cleanDisplayUrl, formatDate, normalizeUrl } from "../../utils/helpers";

export function formatRange(start, end, current) {
  const s = formatDate(start);
  const e = current ? "Present" : formatDate(end);
  if (s && e) return `${s} – ${e}`;
  return s || e || "";
}

export function renderBullets(text) {
  if (!text) return [];
  return String(text)
    .split(/\n+/)
    .map((line) => line.replace(/^[•\-*]\s*/, "").trim())
    .filter(Boolean);
}

export function skillPercent(idx, total = 6) {
  const base = [92, 86, 82, 78, 88, 74, 80, 84];
  return base[idx % base.length] || Math.max(65, 92 - Math.round((idx / Math.max(1, total)) * 20));
}

export function buildContactEntries(personalInfo, links) {
  const items = [];
  if (personalInfo.phone) {
    items.push({
      key: "phone",
      icon: Phone,
      label: personalInfo.phone,
      href: links.phoneHref || undefined,
      external: false
    });
  }
  if (personalInfo.email) {
    items.push({
      key: "email",
      icon: Mail,
      label: personalInfo.email,
      href: links.emailHref || undefined,
      external: false
    });
  }
  if (personalInfo.location) {
    items.push({
      key: "location",
      icon: MapPin,
      label: personalInfo.location,
      href: undefined,
      external: false
    });
  }
  if (links.websiteUrl) {
    items.push({
      key: "website",
      icon: Globe,
      label: cleanDisplayUrl(links.websiteUrl),
      href: links.websiteUrl,
      external: true
    });
  }
  if (links.linkedinUrl) {
    items.push({
      key: "linkedin",
      icon: LinkedinIcon,
      label: cleanDisplayUrl(links.linkedinUrl),
      href: links.linkedinUrl,
      external: true
    });
  }
  if (links.githubUrl) {
    items.push({
      key: "github",
      icon: GithubIcon,
      label: cleanDisplayUrl(links.githubUrl),
      href: links.githubUrl,
      external: true
    });
  }
  if (links.instagramUrl) {
    items.push({
      key: "instagram",
      icon: InstagramIcon,
      label: cleanDisplayUrl(links.instagramUrl),
      href: links.instagramUrl,
      external: true
    });
  }
  if (links.youtubeUrl) {
    items.push({
      key: "youtube",
      icon: YoutubeIcon,
      label: cleanDisplayUrl(links.youtubeUrl),
      href: links.youtubeUrl,
      external: true
    });
  }
  return items;
}

export function ContactLink({ entry, className = "", iconClassName = "w-3.5 h-3.5 shrink-0", textClassName = "break-all" }) {
  const Icon = entry.icon;
  const content = (
    <>
      <Icon className={iconClassName} />
      <span className={textClassName}>{entry.label}</span>
    </>
  );

  if (!entry.href) {
    return <div className={`flex items-start gap-2 ${className}`}>{content}</div>;
  }

  return (
    <a
      href={entry.href}
      {...(entry.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex items-start gap-2 hover:underline ${className}`}
    >
      {content}
    </a>
  );
}

export function ProjectLinks({ project, linkColor = "#1d4ed8", className = "" }) {
  const gitUrl = normalizeUrl(project.githubUrl, "github");
  const liveUrl = normalizeUrl(project.liveUrl, "website");
  if (!gitUrl && !liveUrl) return null;

  return (
    <span className={`inline-flex items-center gap-2.5 text-[10px] font-semibold ${className}`}>
      {gitUrl && (
        <a
          href={gitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 hover:underline"
          style={{ color: linkColor }}
        >
          <GithubIcon className="w-2.5 h-2.5" />
          <span>GitHub</span>
        </a>
      )}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 hover:underline"
          style={{ color: linkColor }}
        >
          <ExternalLink className="w-2.5 h-2.5" />
          <span>Live</span>
        </a>
      )}
    </span>
  );
}

export function CertLink({ cert, linkColor = "#1d4ed8" }) {
  const certUrl = normalizeUrl(cert.url, "website");
  if (!certUrl) return <span>{cert.name}</span>;
  return (
    <a
      href={certUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:underline inline-flex items-center gap-1"
      style={{ color: linkColor }}
    >
      <span>{cert.name}</span>
      <ExternalLink className="w-2.5 h-2.5 shrink-0" />
    </a>
  );
}

export function SidebarList({ title, items, titleStyle, itemClassName = "text-[11px]", renderItem }) {
  if (!items || items.length === 0) return null;
  return (
    <section className="break-inside-avoid">
      <h3 style={titleStyle}>{title}</h3>
      <ul className="space-y-1">
        {items.map((item, idx) => (
          <li key={idx} className={itemClassName}>
            {renderItem ? renderItem(item, idx) : item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function normalizeAchievement(ach) {
  if (typeof ach === "string") return { title: ach, description: "" };
  return { title: ach?.title || "", description: ach?.description || "" };
}

/**
 * Helper to order main content sections based on user's sectionOrder setting.
 */
export function getOrderedSectionKeys(sectionOrder, allowedKeys) {
  const allowedSet = new Set(allowedKeys);
  const ordered = (sectionOrder || []).filter((k) => allowedSet.has(k));
  const missing = allowedKeys.filter((k) => !ordered.includes(k));
  return [...ordered, ...missing];
}
