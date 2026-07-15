import { API_BASE_URL, TOKEN_KEY } from "../config/constants";

async function request(endpoint, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });

  if (res.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.location.href = "/login";
    throw new Error("Session expired");
  }

  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw { status: res.status, detail: data.detail || "Request failed" };
  return data;
}

export const get = (url) => request(url);
export const post = (url, body) => request(url, { method: "POST", body: JSON.stringify(body) });
export const patch = (url, body) => request(url, { method: "PATCH", body: JSON.stringify(body) });
export const del = (url) => request(url, { method: "DELETE" });
