import { localDbFallback } from "./localDbFallback";
import { isSupabaseConfigured, supabaseApi } from "./supabaseClient";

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
    if (isSupabaseConfigured()) {
      return {
        ok: true,
        mode: "cloud-supabase",
        label: "Cloud Database (Supabase Postgres)",
        lanUrls: []
      };
    }

    try {
      const res = await fetch("/api/health");
      if (!res.ok) return { ok: false, mode: "local", label: "Browser Storage Mode", lanUrls: [] };
      const data = await res.json();
      return {
        ok: data.status === "ok",
        mode: "sqlite",
        label: "Server SQLite Database",
        usersCount: data.usersCount || 0,
        lanUrls: data.lanUrls || []
      };
    } catch {
      return { ok: false, mode: "local", label: "Browser Storage Mode", lanUrls: [] };
    }
  },

  // Auth
  register: (payload) => {
    if (isSupabaseConfigured()) return supabaseApi.register(payload);
    return apiFetch(
      "/api/auth/register",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.register(payload)
    );
  },

  login: (payload) => {
    if (isSupabaseConfigured()) return supabaseApi.login(payload);
    return apiFetch(
      "/api/auth/login",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.login(payload)
    );
  },

  demoLogin: () => {
    if (isSupabaseConfigured()) {
      return supabaseApi.login({
        email: "karthik.verma@example.com",
        password: "demo1234"
      }).catch(() =>
        supabaseApi.register({
          name: "Karthik Verma",
          email: "karthik.verma@example.com",
          password: "demo1234"
        })
      );
    }
    return apiFetch(
      "/api/auth/demo",
      { method: "POST" },
      () => localDbFallback.demoLogin()
    );
  },

  getMe: () => {
    if (isSupabaseConfigured()) return supabaseApi.getMe();
    return apiFetch("/api/auth/me", {}, () => localDbFallback.getMe());
  },

  logout: async () => {
    if (isSupabaseConfigured()) await supabaseApi.logout();
    setToken("");
  },

  // Resumes CRUD
  listResumes: () => {
    if (isSupabaseConfigured()) return supabaseApi.listResumes();
    return apiFetch("/api/resumes", {}, () => localDbFallback.listResumes());
  },

  createResume: (payload) => {
    if (isSupabaseConfigured()) return supabaseApi.createResume(payload);
    return apiFetch(
      "/api/resumes",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.createResume(payload)
    );
  },

  updateResume: (id, payload) => {
    if (isSupabaseConfigured()) return supabaseApi.updateResume(id, payload);
    return apiFetch(
      `/api/resumes/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      () => localDbFallback.updateResume(id, payload)
    );
  },

  duplicateResume: (id) => {
    if (isSupabaseConfigured()) return supabaseApi.duplicateResume(id);
    return apiFetch(
      `/api/resumes/${id}/duplicate`,
      { method: "POST" },
      () => localDbFallback.duplicateResume(id)
    );
  },

  deleteResume: (id) => {
    if (isSupabaseConfigured()) return supabaseApi.deleteResume(id);
    return apiFetch(
      `/api/resumes/${id}`,
      { method: "DELETE" },
      () => localDbFallback.deleteResume(id)
    );
  },

  // Stored PDFs Vault
  listPdfs: () => {
    if (isSupabaseConfigured()) return supabaseApi.listPdfs();
    return apiFetch("/api/pdfs", {}, () => localDbFallback.listPdfs());
  },

  savePdf: (payload) => {
    if (isSupabaseConfigured()) return supabaseApi.savePdf(payload);
    return apiFetch(
      "/api/pdfs",
      { method: "POST", body: JSON.stringify(payload) },
      () => localDbFallback.savePdf(payload)
    );
  },

  deletePdf: (id) => {
    if (isSupabaseConfigured()) return supabaseApi.deletePdf(id);
    return apiFetch(
      `/api/pdfs/${id}`,
      { method: "DELETE" },
      () => localDbFallback.deletePdf(id)
    );
  },

  getPdfFileUrl: async (id, download = false) => {
    if (isSupabaseConfigured()) {
      return supabaseApi.getPdfBlobUrl(id);
    }
    const token = getToken();
    if (token.startsWith("local-")) {
      return localDbFallback.getLocalPdfBlobUrl(id);
    }
    return `/api/pdfs/${id}/file?token=${encodeURIComponent(token)}${download ? "&download=1" : ""}`;
  }
};
