const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function api(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
