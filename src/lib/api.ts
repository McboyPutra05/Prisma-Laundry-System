function isLocalNetworkHost(hostname: string): boolean {
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return true;
  }
  return /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(hostname);
}

export function getApiBaseUrl(): string {
  const envUrl = import.meta.env.VITE_API_URL as string | undefined;
  if (envUrl && envUrl.trim() !== "") {
    return envUrl.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined") {
    const { protocol, hostname } = window.location;
    if (isLocalNetworkHost(hostname)) {
      return `${protocol}//${hostname}:8080/api/v1`;
    }
  }
  // Fallback saat dibuka dari Vercel tanpa VITE_API_URL agar tetap mengarah ke backend lokal
  return "http://localhost:8080/api/v1";
}

export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const baseUrl = getApiBaseUrl();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${cleanPath}`;

  const token = localStorage.getItem("token");
  const headers = new Headers(options.headers || {});

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Jangan set Content-Type untuk FormData agar browser otomatis menyertakan boundary multipart
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401 && cleanPath !== "/login") {
    localStorage.clear();
    if (typeof window !== "undefined" && window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
  }

  return response;
}

export async function downloadFile(path: string, fallbackFilename: string): Promise<void> {
  const response = await apiFetch(path, { method: "GET" });

  if (!response.ok) {
    let errMsg = "Gagal mengunduh file dari server";
    try {
      const errJson = await response.json();
      errMsg = errJson.error || errJson.message || errMsg;
    } catch {
      // ignore non-JSON body
    }
    throw new Error(errMsg);
  }

  const disposition = response.headers.get("Content-Disposition") || "";
  let filename = fallbackFilename;
  const match = disposition.match(/filename="?([^"]+)"?/i);
  if (match && match[1]) {
    filename = match[1];
  }

  const blob = await response.blob();
  const blobUrl = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
}
