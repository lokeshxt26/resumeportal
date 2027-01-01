export const DEFAULT_SECTION_ORDER = [
  "summary",
  "experience",
  "education",
  "projects",
  "skills",
  "certifications",
  "achievements",
  "languages",
  "hobbies",
  "custom"
];

export const SECTION_LABELS = {
  summary: "Objective & Summary",
  experience: "Work Experience",
  education: "Education",
  projects: "Projects",
  skills: "Skills",
  certifications: "Certifications",
  achievements: "Achievements",
  languages: "Languages",
  hobbies: "Interests & Hobbies",
  custom: "Custom Sections"
};

export const emptyResumeData = {
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    instagram: "",
    youtube: "",
    photoUrl: "",
    showPhoto: true
  },
  careerObjective: "",
  summary: "",
  experiences: [],
  education: [],
  technicalSkills: [],
  softSkills: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  achievements: [],
  hobbies: [],
  customSections: []
};

export function createBlankResumeData() {
  return JSON.parse(JSON.stringify(emptyResumeData));
}
