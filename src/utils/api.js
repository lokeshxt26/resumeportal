const TOKEN_KEY = "resumify_jwt_token";
const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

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

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers
    });
  } catch {
    throw new Error("Unable to connect to the server. Please verify your internet connection and ensure the backend server is running.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Server error (${res.status}). Please try again.`);
    error.status = res.status;
    throw error;
  }
  return data;
}

export const api = {
  checkHealth: async () => {
    try {
      const res = await fetch(`${API_BASE}/api/health`);
      if (!res.ok) return { ok: false, label: "Server Offline", lanUrls: [] };
      const data = await res.json();
      return {
        ok: data.status === "ok",
        label: "Database Connected",
        usersCount: data.usersCount || 0,
        lanUrls: data.lanUrls || []
      };
    } catch {
      return { ok: false, label: "Server Offline", lanUrls: [] };
    }
  },

  // Authentication
  register: (payload) =>
    apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  login: (payload) =>
    apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  getMe: () => apiFetch("/api/auth/me"),

  logout: async () => {
    setToken("");
  },

  // Resumes CRUD
  listResumes: () => apiFetch("/api/resumes"),

  createResume: (payload) =>
    apiFetch("/api/resumes", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  updateResume: (id, payload) =>
    apiFetch(`/api/resumes/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    }),

  duplicateResume: (id) =>
    apiFetch(`/api/resumes/${id}/duplicate`, {
      method: "POST"
    }),

  deleteResume: (id) =>
    apiFetch(`/api/resumes/${id}`, {
      method: "DELETE"
    }),

  // Stored PDFs Vault
  listPdfs: () => apiFetch("/api/pdfs"),

  savePdf: (payload) =>
    apiFetch("/api/pdfs", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  deletePdf: (id) =>
    apiFetch(`/api/pdfs/${id}`, {
      method: "DELETE"
    }),

  getPdfFileUrl: async (id, download = false) => {
    const token = getToken();
    return `${API_BASE}/api/pdfs/${id}/file?token=${encodeURIComponent(token)}${download ? "&download=1" : ""}`;
  }
};
