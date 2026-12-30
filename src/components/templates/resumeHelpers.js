import { normalizeUrl } from "../../utils/helpers";

export function extractResumeFields(data = {}) {
  const personalInfo = data.personalInfo || {};
  return {
    personalInfo,
    careerObjective: data.careerObjective || "",
    summary: data.summary || "",
    experiences: Array.isArray(data.experiences) ? data.experiences : [],
    education: Array.isArray(data.education) ? data.education : [],
    technicalSkills: Array.isArray(data.technicalSkills) ? data.technicalSkills : [],
    softSkills: Array.isArray(data.softSkills) ? data.softSkills : [],
    skills: Array.isArray(data.skills) ? data.skills : [],
    projects: Array.isArray(data.projects) ? data.projects : [],
    certifications: Array.isArray(data.certifications) ? data.certifications : [],
    languages: Array.isArray(data.languages) ? data.languages : [],
    achievements: Array.isArray(data.achievements) ? data.achievements : [],
    hobbies: Array.isArray(data.hobbies) ? data.hobbies : [],
    customSections: Array.isArray(data.customSections) ? data.customSections : [],
    links: {
      linkedinUrl: normalizeUrl(personalInfo.linkedin, "linkedin"),
      githubUrl: normalizeUrl(personalInfo.github, "github"),
      instagramUrl: normalizeUrl(personalInfo.instagram, "instagram"),
      websiteUrl: normalizeUrl(personalInfo.website, "website")
    }
  };
}
