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
