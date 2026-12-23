import { localDbFallback } from "./localDbFallback";

const TOKEN_KEY = "resumify_jwt_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function apiFetch(path, options = {}, fallbackFn = null) {
  const token = getToken();

  // If user is on a local fallback session, keep using local fallback consistently
  if (token.startsWith("local-") && fallbackFn) {
    return fallbackFn();
  }

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  let res;
  try {
    res = await fetch(path, {
      ...options,
      headers
    });
  } catch (networkErr) {
    if (fallbackFn) {
      return fallbackFn();
    }
    throw networkErr;
  }

  // If static hosting / preview without backend returns 404/502/503, gracefully use local DB fallback
  if ((res.status === 404 || res.status === 502 || res.status === 503 || res.status === 504) && fallbackFn) {
    return fallbackFn();
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

export const api = {
  checkHealth: async () => {
    try {
      const res = await fetch("/api/health");
      if (!res.ok) return { ok: false, mode: "local" };
      const data = await res.json();
      return { ok: data.status === "ok", mode: "sqlite" };
    } catch {
      return { ok: false, mode: "local" };
    }
  },

  // Auth
  register: (payload) =>
    apiFetch(
      "/api/auth/register",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.register(payload)
    ),
  login: (payload) =>
    apiFetch(
      "/api/auth/login",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.login(payload)
    ),
  demoLogin: () =>
    apiFetch(
      "/api/auth/demo",
      { method: "POST" },
      () => localDbFallback.demoLogin()
    ),
  getMe: () =>
    apiFetch("/api/auth/me", {}, () => localDbFallback.getMe()),

  // Resumes CRUD
  listResumes: () =>
    apiFetch("/api/resumes", {}, () => localDbFallback.listResumes()),
  createResume: (payload) =>
    apiFetch(
      "/api/resumes",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.createResume(payload)
    ),
  updateResume: (id, payload) =>
    apiFetch(
      `/api/resumes/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      () => localDbFallback.updateResume(id, payload)
    ),
  duplicateResume: (id) =>
    apiFetch(
      `/api/resumes/${id}/duplicate`,
      { method: "POST" },
      () => localDbFallback.duplicateResume(id)
    ),
  deleteResume: (id) =>
    apiFetch(
      `/api/resumes/${id}`,
      { method: "DELETE" },
      () => localDbFallback.deleteResume(id)
    ),

  // Stored PDFs Vault
  listPdfs: () =>
    apiFetch("/api/pdfs", {}, () => localDbFallback.listPdfs()),
  savePdf: (payload) =>
    apiFetch(
      "/api/pdfs",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.savePdf(payload)
    ),
  deletePdf: (id) =>
    apiFetch(
      `/api/pdfs/${id}`,
      { method: "DELETE" },
      () => localDbFallback.deletePdf(id)
    ),
  getPdfFileUrl: (id, download = false) => {
    const token = getToken();
    if (token.startsWith("local-")) {
      return localDbFallback.getLocalPdfBlobUrl(id);
    }
    return `/api/pdfs/${id}/file?token=${encodeURIComponent(token)}${download ? "&download=1" : ""}`;
  }
};
