import { normalizeUrl } from "../../../utils/helpers";

export function extractPortfolioFields(portfolioData = {}) {
  const profile = portfolioData.personalProfile || {};
  const rawSocial = portfolioData.socialLinks || {};
  const rawSkills = portfolioData.skills || {};
  const projects = Array.isArray(portfolioData.projects) ? portfolioData.projects : [];
  const education = Array.isArray(portfolioData.education) ? portfolioData.education : [];
  const experience = Array.isArray(portfolioData.experience) ? portfolioData.experience : [];
  const certifications = Array.isArray(portfolioData.certifications) ? portfolioData.certifications : [];
  const achievements = Array.isArray(portfolioData.achievements) ? portfolioData.achievements : [];
  const services = Array.isArray(portfolioData.services) ? portfolioData.services : [];
  const contactInfo = portfolioData.contactInfo || {};
  const customSections = Array.isArray(portfolioData.customSections) ? portfolioData.customSections : [];

  const socialItems = [
    rawSocial.github ? { key: "github", label: "GitHub", url: normalizeUrl(rawSocial.github, "github") } : null,
    rawSocial.linkedin ? { key: "linkedin", label: "LinkedIn", url: normalizeUrl(rawSocial.linkedin, "linkedin") } : null,
    rawSocial.instagram ? { key: "instagram", label: "Instagram", url: normalizeUrl(rawSocial.instagram, "instagram") } : null,
    rawSocial.youtube ? { key: "youtube", label: "YouTube", url: normalizeUrl(rawSocial.youtube, "youtube") } : null,
    ...(Array.isArray(rawSocial.otherLinks)
      ? rawSocial.otherLinks
          .filter((l) => l.url && l.url.trim())
          .map((l) => ({
            key: l.id,
            label: l.label || "Link",
            url: normalizeUrl(l.url, "website")
          }))
      : [])
  ].filter(Boolean);

  const skillGroups = [
    { key: "technicalSkills", title: "Technical Skills", items: rawSkills.technicalSkills || [] },
    { key: "programmingLanguages", title: "Languages", items: rawSkills.programmingLanguages || [] },
    { key: "frameworks", title: "Frameworks", items: rawSkills.frameworks || [] },
    { key: "tools", title: "Tools", items: rawSkills.tools || [] },
    { key: "softSkills", title: "Soft Skills", items: rawSkills.softSkills || [] }
  ].filter((g) => Array.isArray(g.items) && g.items.length > 0);

  return {
    profile,
    socialItems,
    skillGroups,
    projects,
    education,
    experience,
    certifications,
    achievements,
    services,
    contactInfo,
    customSections
  };
}
