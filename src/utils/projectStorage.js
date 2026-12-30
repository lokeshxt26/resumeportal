import { createBlankResumeData } from "../data/initialData";
import { createBlankPortfolioData } from "../data/portfolioData";

const ACTIVE_DRAFT_KEY = "resumeportal_active_workspace_v2";
const SAVED_PROJECTS_KEY = "resumeportal_saved_projects_v2";
const THEME_MODE_KEY = "resumeportal_theme_mode";

export function getDefaultWorkspace() {
  return {
    projectName: "My Project",
    resumeData: createBlankResumeData(),
    resumeSettings: {
      templateId: "modern-professional",
      themeColor: "#2563eb",
      fontFamily: "'Inter', sans-serif",
      fontSize: 13,
      pageCount: 1 // 1 = Single Page (A4), 2 = Two Page (A4)
    },
    portfolioData: createBlankPortfolioData(),
    portfolioSettings: {
      templateId: "modern-dev",
      accentColor: "#2563eb"
    }
  };
}

export function loadActiveWorkspace() {
  try {
    const raw = localStorage.getItem(ACTIVE_DRAFT_KEY);
    if (!raw) return getDefaultWorkspace();
    const parsed = JSON.parse(raw);
    const def = getDefaultWorkspace();
    return {
      projectName: parsed.projectName || def.projectName,
      resumeData: { ...def.resumeData, ...(parsed.resumeData || {}) },
      resumeSettings: { ...def.resumeSettings, ...(parsed.resumeSettings || {}) },
      portfolioData: { ...def.portfolioData, ...(parsed.portfolioData || {}) },
      portfolioSettings: { ...def.portfolioSettings, ...(parsed.portfolioSettings || {}) }
    };
  } catch {
    return getDefaultWorkspace();
  }
}

export function saveActiveWorkspace(workspace) {
  try {
    localStorage.setItem(ACTIVE_DRAFT_KEY, JSON.stringify(workspace));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function listSavedProjects() {
  try {
    const raw = localStorage.getItem(SAVED_PROJECTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveProjectSnapshot(name, workspace) {
  const list = listSavedProjects();
  const entry = {
    id: "proj-" + Date.now(),
    name: (name || workspace.projectName || "Untitled Project").trim(),
    updatedAt: new Date().toISOString(),
    workspace: JSON.parse(JSON.stringify(workspace))
  };
  const next = [entry, ...list];
  localStorage.setItem(SAVED_PROJECTS_KEY, JSON.stringify(next));
  return next;
}

export function deleteSavedProject(id) {
  const next = listSavedProjects().filter((p) => p.id !== id);
  localStorage.setItem(SAVED_PROJECTS_KEY, JSON.stringify(next));
  return next;
}

export function clearAllLocalData() {
  localStorage.removeItem(ACTIVE_DRAFT_KEY);
  localStorage.removeItem(SAVED_PROJECTS_KEY);
}

export function getSavedThemeMode() {
  return localStorage.getItem(THEME_MODE_KEY) || "light";
}

export function saveThemeMode(mode) {
  localStorage.setItem(THEME_MODE_KEY, mode);
}
