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
    photoUrl: "",
    showPhoto: false,
  },
  summary: "",
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  customSections: []
};

export function createBlankResumeData() {
  return JSON.parse(JSON.stringify(emptyResumeData));
}
