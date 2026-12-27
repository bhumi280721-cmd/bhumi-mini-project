const API_BASE = process.env.REACT_APP_ADMIN_API || "";
const TOKEN_KEY = "imuhbAdminToken";

export function getAdminToken() {
  return sessionStorage.getItem(TOKEN_KEY) || "";
}

export function setAdminToken(token) {
  if (token) {
    sessionStorage.setItem(TOKEN_KEY, token);
  } else {
    sessionStorage.removeItem(TOKEN_KEY);
  }
}

async function apiFetch(path, options = {}) {
  const token = getAdminToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    // If dev proxy is unavailable, retry directly against localhost:4000
    if (!API_BASE && res.status === 404 && window.location.port === "3000") {
      res = await fetch(`http://localhost:4000${path}`, { ...options, headers });
    }
  } catch {
    if (!API_BASE && window.location.port === "3000") {
      res = await fetch(`http://localhost:4000${path}`, { ...options, headers });
    } else {
      throw new Error("Admin backend server is offline.");
    }
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function saveResumeToServer(payload) {
  try {
    return await apiFetch("/api/resumes", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch {
    return null;
  }
}

export const adminApi = {
  getStatus: () => apiFetch("/api/admin/status"),
  setupAdmin: (email, password) =>
    apiFetch("/api/admin/setup", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  login: (email, password) =>
    apiFetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  getResumes: () => apiFetch("/api/admin/resumes"),
  deleteResume: (id) => apiFetch(`/api/admin/resumes/${id}`, { method: "DELETE" }),
  getJobs: (refresh = false) => apiFetch(`/api/admin/jobs${refresh ? "?refresh=1" : ""}`),
  matchJobs: (resumeId) =>
    apiFetch("/api/admin/match", {
      method: "POST",
      body: JSON.stringify({ resumeId }),
    }),
  getDispatches: () => apiFetch("/api/admin/dispatches"),
  dispatchResume: (payload) =>
    apiFetch("/api/admin/dispatch", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getSettings: () => apiFetch("/api/admin/settings"),
  saveSettings: (payload) =>
    apiFetch("/api/admin/settings", {
      method: "POST",
      body: JSON.stringify(typeof payload === "string" ? { webhookUrl: payload } : payload),
    }),
  atsOptimize: (resumeId, targetJob = null, saveToLibrary = true) =>
    apiFetch("/api/admin/ats-optimize", {
      method: "POST",
      body: JSON.stringify({ resumeId, targetJob, saveToLibrary }),
    }),
  runAutopilot: (saveAtsUpdates = true) =>
    apiFetch("/api/admin/autopilot", {
      method: "POST",
      body: JSON.stringify({ saveAtsUpdates }),
    }),
  lockAdmin: (email, password) =>
    apiFetch("/api/admin/lock", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
};
