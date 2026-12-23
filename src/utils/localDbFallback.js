import { initialResumeData, emptyResumeData } from "../data/initialData";

const USERS_KEY = "resumify_local_users_db";
const RESUMES_KEY = "resumify_local_resumes_db";
const PDFS_KEY = "resumify_local_pdfs_db";
const SESSION_KEY = "resumify_local_session_user";

function readJson(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function makeStarterResume(userId, name, email, useSample = true) {
  const baseData = JSON.parse(JSON.stringify(useSample ? initialResumeData : emptyResumeData));
  if (name) baseData.personalInfo.fullName = name;
  if (email) baseData.personalInfo.email = email;

  return {
    id: "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    userId,
    title: `${name ? name.split(" ")[0] + "'s" : "My"} Professional Resume`,
    templateId: "luxe-gradient",
    themeColor: "#4f46e5",
    fontFamily: "'Inter', sans-serif",
    fontSize: 13,
    data: baseData,
    lastModified: new Date().toISOString()
  };
}

function getCurrentLocalUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export const localDbFallback = {
  register: async ({ name, email, password }) => {
    if (!name?.trim() || !email?.trim() || !password) {
      throw new Error("Name, email, and password are required.");
    }
    if (password.length < 4) {
      throw new Error("Password must be at least 4 characters.");
    }
    const users = readJson(USERS_KEY, []);
    const normEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === normEmail)) {
      throw new Error("An account with this email already exists. Please sign in.");
    }

    const user = {
      id: "user-" + Date.now(),
      name: name.trim(),
      email: normEmail,
      password,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=4f46e5&color=fff&bold=true`,
      createdAt: new Date().toISOString()
    };
    users.push(user);
    writeJson(USERS_KEY, users);

    const resumes = readJson(RESUMES_KEY, []);
    resumes.unshift(makeStarterResume(user.id, user.name, user.email, true));
    writeJson(RESUMES_KEY, resumes);

    const publicUser = { id: user.id, name: user.name, email: user.email, avatar: user.avatar, createdAt: user.createdAt };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    return { token: `local-${user.id}`, user: publicUser };
  },

  login: async ({ email, password }) => {
    if (!email?.trim() || !password) {
      throw new Error("Email and password are required.");
    }
    const users = readJson(USERS_KEY, []);
    const normEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email === normEmail);
    if (!user) {
      throw new Error("No account found with this email.");
    }
    if (user.password !== password) {
      throw new Error("Incorrect password. Please try again.");
    }

    const publicUser = { id: user.id, name: user.name, email: user.email, avatar: user.avatar, createdAt: user.createdAt };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    return { token: `local-${user.id}`, user: publicUser };
  },

  demoLogin: async () => {
    const users = readJson(USERS_KEY, []);
    const demoEmail = "karthik.verma@example.com";
    let user = users.find((u) => u.email === demoEmail);
    if (!user) {
      user = {
        id: "user-demo-karthik",
        name: "Karthik Verma",
        email: demoEmail,
        password: "demo1234",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
        createdAt: new Date().toISOString()
      };
      users.push(user);
      writeJson(USERS_KEY, users);

      const resumes = readJson(RESUMES_KEY, []);
      resumes.unshift(makeStarterResume(user.id, user.name, user.email, true));
      writeJson(RESUMES_KEY, resumes);
    }

    const publicUser = { id: user.id, name: user.name, email: user.email, avatar: user.avatar, createdAt: user.createdAt };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    return { token: `local-${user.id}`, user: publicUser };
  },

  getMe: async () => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Session expired. Please sign in.");
    return { user };
  },

  listResumes: async () => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const resumes = readJson(RESUMES_KEY, []).filter((r) => r.userId === user.id);
    return { resumes };
  },

  createResume: async ({ title, useSample, templateId, themeColor, fontFamily, fontSize, data }) => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const resume = makeStarterResume(user.id, user.name, user.email, useSample);
    if (title) resume.title = title;
    if (templateId) resume.templateId = templateId;
    if (themeColor) resume.themeColor = themeColor;
    if (fontFamily) resume.fontFamily = fontFamily;
    if (fontSize) resume.fontSize = fontSize;
    if (data) resume.data = data;

    const resumes = readJson(RESUMES_KEY, []);
    resumes.unshift(resume);
    writeJson(RESUMES_KEY, resumes);
    return { resume };
  },

  updateResume: async (id, payload) => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const resumes = readJson(RESUMES_KEY, []);
    let updated = null;
    const next = resumes.map((r) => {
      if (r.id === id && r.userId === user.id) {
        updated = {
          ...r,
          ...payload,
          lastModified: new Date().toISOString()
        };
        return updated;
      }
      return r;
    });
    writeJson(RESUMES_KEY, next);
    if (!updated) throw new Error("Resume not found.");
    return { resume: updated };
  },

  duplicateResume: async (id) => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const resumes = readJson(RESUMES_KEY, []);
    const target = resumes.find((r) => r.id === id && r.userId === user.id);
    if (!target) throw new Error("Resume not found.");
    const copy = {
      ...JSON.parse(JSON.stringify(target)),
      id: "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      title: `${target.title} (Copy)`,
      lastModified: new Date().toISOString()
    };
    resumes.unshift(copy);
    writeJson(RESUMES_KEY, resumes);
    return { resume: copy };
  },

  deleteResume: async (id) => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const resumes = readJson(RESUMES_KEY, []).filter((r) => !(r.id === id && r.userId === user.id));
    writeJson(RESUMES_KEY, resumes);
    return { success: true };
  },

  listPdfs: async () => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const pdfs = readJson(PDFS_KEY, [])
      .filter((p) => p.userId === user.id)
      .map(({ pdfBase64, ...meta }) => meta);
    return { pdfs };
  },

  savePdf: async ({ resumeId, title, fileName, templateId, pdfBase64 }) => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const clean = pdfBase64.includes(",") ? pdfBase64.split(",")[1] : pdfBase64;
    const entry = {
      id: "local-pdf-" + Date.now(),
      userId: user.id,
      resumeId: resumeId || null,
      title: title || "Generated Resume PDF",
      fileName,
      templateId: templateId || "luxe-gradient",
      fileSize: Math.round((clean.length * 3) / 4),
      pdfBase64: clean,
      createdAt: new Date().toISOString()
    };
    const pdfs = readJson(PDFS_KEY, []);
    pdfs.unshift(entry);
    writeJson(PDFS_KEY, pdfs);
    const { pdfBase64: _, ...meta } = entry;
    return { pdf: meta };
  },

  deletePdf: async (id) => {
    const user = getCurrentLocalUser();
    if (!user) throw new Error("Unauthorized");
    const pdfs = readJson(PDFS_KEY, []).filter((p) => !(p.id === id && p.userId === user.id));
    writeJson(PDFS_KEY, pdfs);
    return { success: true };
  },

  getLocalPdfBlobUrl: (id) => {
    const pdfs = readJson(PDFS_KEY, []);
    const found = pdfs.find((p) => p.id === id);
    if (!found?.pdfBase64) return "";
    const byteChars = atob(found.pdfBase64);
    const bytes = new Uint8Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
      bytes[i] = byteChars.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: "application/pdf" });
    return URL.createObjectURL(blob);
  }
};
