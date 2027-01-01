import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "../../utils/helpers";
import { DEFAULT_SECTION_ORDER } from "../../data/initialData";

export function extractResumeFields(data = {}, settings = {}) {
  const personalInfo = data.personalInfo || {};
  const showPhotoOverride = settings.showPhoto !== undefined ? settings.showPhoto : true;
  const shouldShowPhoto = Boolean(personalInfo.photoUrl && personalInfo.showPhoto !== false && showPhotoOverride);

  const rawOrder = Array.isArray(settings.sectionOrder) ? settings.sectionOrder : DEFAULT_SECTION_ORDER;
  const sectionOrder = [
    ...rawOrder.filter((k) => DEFAULT_SECTION_ORDER.includes(k)),
    ...DEFAULT_SECTION_ORDER.filter((k) => !rawOrder.includes(k))
  ];

  // Combine skills conveniently while preserving typed arrays
  const technicalSkills = Array.isArray(data.technicalSkills) ? data.technicalSkills : [];
  const softSkills = Array.isArray(data.softSkills) ? data.softSkills : [];
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const flatCategorySkills = skills.flatMap((g) => (Array.isArray(g.items) ? g.items : []));
  const allSkillNames = [...new Set([...technicalSkills, ...flatCategorySkills, ...softSkills])].filter(Boolean);

  return {
    personalInfo,
    shouldShowPhoto,
    careerObjective: data.careerObjective || "",
    summary: data.summary || "",
    experiences: Array.isArray(data.experiences) ? data.experiences : [],
    education: Array.isArray(data.education) ? data.education : [],
    technicalSkills,
    softSkills,
    skills,
    allSkillNames,
    hasAnySkills: technicalSkills.length > 0 || softSkills.length > 0 || skills.some((g) => g?.items?.length > 0),
    projects: Array.isArray(data.projects) ? data.projects : [],
    certifications: Array.isArray(data.certifications) ? data.certifications : [],
    languages: Array.isArray(data.languages) ? data.languages : [],
    achievements: Array.isArray(data.achievements) ? data.achievements : [],
    hobbies: Array.isArray(data.hobbies) ? data.hobbies : [],
    customSections: Array.isArray(data.customSections) ? data.customSections : [],
    sectionOrder,
    links: {
      emailHref: normalizeMailtoUrl(personalInfo.email),
      phoneHref: normalizeTelUrl(personalInfo.phone),
      linkedinUrl: normalizeUrl(personalInfo.linkedin, "linkedin"),
      githubUrl: normalizeUrl(personalInfo.github, "github"),
      instagramUrl: normalizeUrl(personalInfo.instagram, "instagram"),
      youtubeUrl: normalizeUrl(personalInfo.youtube, "youtube"),
      websiteUrl: normalizeUrl(personalInfo.website, "website")
    }
  };
}
