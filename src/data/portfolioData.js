export const emptyPortfolioData = {
  personalProfile: {
    fullName: "",
    photoUrl: "",
    showPhoto: true,
    jobTitle: "",
    shortIntro: "",
    aboutMe: "",
    location: "",
    email: "",
    phone: "",
    portfolioUrl: "",
    includeResumeDownload: true
  },
  socialLinks: {
    github: "",
    linkedin: "",
    instagram: "",
    youtube: "",
    otherLinks: [] // { id, label, url }
  },
  skills: {
    technicalSkills: [],       // { id, name, level }
    programmingLanguages: [],  // { id, name, level }
    frameworks: [],            // { id, name, level }
    tools: [],                 // { id, name, level }
    softSkills: []             // { id, name, level }
  },
  projects: [], // { id, name, description, technologies, imageUrl, githubUrl, liveUrl }
  education: [], // { id, collegeName, degree, department, academicYear, achievements }
  experience: [], // { id, companyName, role, duration, description }
  certifications: [], // { id, name, issuer, year, url }
  achievements: [], // { id, title, description }
  services: [], // { id, title, description }
  contactInfo: {
    heading: "Get In Touch",
    availability: "",
    note: "",
    enableContactForm: true
  },
  customSections: [] // { id, title, content }
};

export function createBlankPortfolioData() {
  return JSON.parse(JSON.stringify(emptyPortfolioData));
}

/**
 * Merges entered Resume Builder data into Portfolio Builder ("Use My Resume Details").
 * Preserves existing portfolio-specific entries if resume fields are empty.
 */
export function mapResumeToPortfolio(resumeData, currentPortfolio) {
  const r = resumeData || {};
  const p = JSON.parse(JSON.stringify(currentPortfolio || emptyPortfolioData));
  const rInfo = r.personalInfo || {};

  if (rInfo.fullName) p.personalProfile.fullName = rInfo.fullName;
  if (rInfo.jobTitle) p.personalProfile.jobTitle = rInfo.jobTitle;
  if (rInfo.email) p.personalProfile.email = rInfo.email;
  if (rInfo.phone) p.personalProfile.phone = rInfo.phone;
  if (rInfo.location) p.personalProfile.location = rInfo.location;
  if (rInfo.website) p.personalProfile.portfolioUrl = rInfo.website;
  if (rInfo.photoUrl) {
    p.personalProfile.photoUrl = rInfo.photoUrl;
    p.personalProfile.showPhoto = rInfo.showPhoto !== false;
  }
  if (r.careerObjective && !p.personalProfile.shortIntro) {
    p.personalProfile.shortIntro = r.careerObjective;
  }
  if (r.summary) {
    p.personalProfile.aboutMe = r.summary;
    if (!p.personalProfile.shortIntro) {
      p.personalProfile.shortIntro = r.summary.split(".")[0] + (r.summary.includes(".") ? "." : "");
    }
  }

  if (rInfo.github) p.socialLinks.github = rInfo.github;
  if (rInfo.linkedin) p.socialLinks.linkedin = rInfo.linkedin;
  if (rInfo.instagram) p.socialLinks.instagram = rInfo.instagram;
  if (rInfo.youtube) p.socialLinks.youtube = rInfo.youtube;

  // Map Technical & Soft Skills
  const toSkillObjs = (arr) =>
    (arr || []).map((name, idx) => ({
      id: `sk-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
      name,
      level: 85
    }));

  if (Array.isArray(r.technicalSkills) && r.technicalSkills.length > 0) {
    p.skills.technicalSkills = toSkillObjs(r.technicalSkills);
  }
  if (Array.isArray(r.softSkills) && r.softSkills.length > 0) {
    p.skills.softSkills = toSkillObjs(r.softSkills);
  }
  if (Array.isArray(r.skills) && r.skills.length > 0) {
    const extraTech = r.skills.flatMap((g) => (Array.isArray(g.items) ? g.items : []));
    if (extraTech.length > 0 && p.skills.technicalSkills.length === 0) {
      p.skills.technicalSkills = toSkillObjs(extraTech);
    }
  }

  // Map Projects (preserving existing imageUrl by id or name match)
  if (Array.isArray(r.projects) && r.projects.length > 0) {
    const existingByName = new Map(
      (p.projects || []).map((ep) => [(ep.name || "").trim().toLowerCase(), ep.imageUrl || ""])
    );
    p.projects = r.projects.map((proj, idx) => ({
      id: proj.id || `pproj-${Date.now()}-${idx}`,
      name: proj.name || "",
      description: proj.description || "",
      technologies: proj.techStack || "",
      imageUrl: existingByName.get((proj.name || "").trim().toLowerCase()) || "",
      githubUrl: proj.githubUrl || "",
      liveUrl: proj.liveUrl || ""
    }));
  }

  // Map Education
  if (Array.isArray(r.education) && r.education.length > 0) {
    p.education = r.education.map((edu, idx) => ({
      id: edu.id || `pedu-${Date.now()}-${idx}`,
      collegeName: edu.institution || "",
      degree: edu.degree || "",
      department: edu.fieldOfStudy || "",
      academicYear: [edu.startDate, edu.endDate].filter(Boolean).join(" – "),
      achievements: edu.grade || ""
    }));
  }

  // Map Experience
  if (Array.isArray(r.experiences) && r.experiences.length > 0) {
    p.experience = r.experiences.map((exp, idx) => ({
      id: exp.id || `pexp-${Date.now()}-${idx}`,
      companyName: exp.company || "",
      role: exp.role || "",
      duration: [exp.startDate, exp.current ? "Present" : exp.endDate].filter(Boolean).join(" – "),
      description: exp.description || ""
    }));
  }

  // Map Certifications
  if (Array.isArray(r.certifications) && r.certifications.length > 0) {
    p.certifications = r.certifications.map((c, idx) => ({
      id: c.id || `pcert-${Date.now()}-${idx}`,
      name: c.name || "",
      issuer: c.issuer || "",
      year: c.date || "",
      url: c.url || ""
    }));
  }

  // Map Achievements
  if (Array.isArray(r.achievements) && r.achievements.length > 0) {
    p.achievements = r.achievements.map((a, idx) => ({
      id: `pach-${Date.now()}-${idx}`,
      title: typeof a === "string" ? a : a.title || "",
      description: typeof a === "string" ? "" : a.description || ""
    }));
  }

  return p;
}
