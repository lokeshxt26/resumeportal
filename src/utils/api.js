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

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const res = await fetch(path, {
    ...options,
    headers
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

export const api = {
  // Auth
  register: (payload) =>
    apiFetch("/api/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) =>
    apiFetch("/api/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  demoLogin: () =>
    apiFetch("/api/auth/demo", { method: "POST" }),
  getMe: () =>
    apiFetch("/api/auth/me"),

  // Resumes CRUD
  listResumes: () =>
    apiFetch("/api/resumes"),
  createResume: (payload) =>
    apiFetch("/api/resumes", { method: "POST", body: JSON.stringify(payload) }),
  updateResume: (id, payload) =>
    apiFetch(`/api/resumes/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  duplicateResume: (id) =>
    apiFetch(`/api/resumes/${id}/duplicate`, { method: "POST" }),
  deleteResume: (id) =>
    apiFetch(`/api/resumes/${id}`, { method: "DELETE" }),

  // Stored PDFs Vault
  listPdfs: () =>
    apiFetch("/api/pdfs"),
  savePdf: (payload) =>
    apiFetch("/api/pdfs", { method: "POST", body: JSON.stringify(payload) }),
  deletePdf: (id) =>
    apiFetch(`/api/pdfs/${id}`, { method: "DELETE" }),
  getPdfFileUrl: (id, download = false) => {
    const token = encodeURIComponent(getToken());
    return `/api/pdfs/${id}/file?token=${token}${download ? "&download=1" : ""}`;
  }
};
