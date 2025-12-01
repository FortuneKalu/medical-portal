export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;

  const method = (options.method || "GET").toUpperCase();
  const hasBody = options.body !== undefined && options.body !== null;

  // Only set Content-Type if we actually have a body (typically POST/PUT/PATCH)
  const defaultHeaders = hasBody ? { "Content-Type": "application/json" } : {};

  const resp = await fetch(url, {
    method,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {}),
    },
    body: hasBody ? options.body : undefined,
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`API error ${resp.status}: ${text}`);
  }

  try {
    return await resp.json();
  } catch {
    return null;
  }
}
