const AUTH_API_BASE = "http://localhost:8080";

function clearAuthSession() {
  localStorage.removeItem("jwtToken");
  localStorage.removeItem("user");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  localStorage.removeItem("userRole");
}

function parseJwtPayload(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

function isTokenLocallyValid(token, email) {
  if (!token || !email) return false;
  const payload = parseJwtPayload(token);
  if (!payload || !payload.sub) return false;
  if (payload.sub.toLowerCase() !== email.toLowerCase()) return false;
  if (payload.exp && payload.exp * 1000 <= Date.now()) return false;
  return true;
}

function logoutUser() {
  clearAuthSession();
  window.location.replace("index.html");
}

function requireAuth() {
  const token = localStorage.getItem("jwtToken");
  const email = localStorage.getItem("user") || localStorage.getItem("userEmail");

  if (!isTokenLocallyValid(token, email)) {
    clearAuthSession();
    window.location.replace("index.html");
    return false;
  }

  // Verify token asynchronously against user-service via API Gateway
  fetch(
    `${AUTH_API_BASE}/auth/validate?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`
  )
    .then((resp) => {
      if (resp.status === 401) {
        clearAuthSession();
        window.location.replace("index.html");
      }
    })
    .catch((err) => {
      console.warn("Auth validation skipped (network unavailable):", err);
    });

  return true;
}

async function authFetch(url, options = {}) {
  const token = localStorage.getItem("jwtToken");
  const email = localStorage.getItem("user") || localStorage.getItem("userEmail");

  if (!isTokenLocallyValid(token, email)) {
    clearAuthSession();
    window.location.replace("index.html");
    throw new Error("Unauthorized: missing or expired session");
  }

  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (response.status === 401) {
    clearAuthSession();
    alert("Your session has expired or is unauthorized. Please log in again.");
    window.location.replace("index.html");
    throw new Error("Unauthorized (401)");
  }

  return response;
}

// Immediately enforce route guard on protected pages
(function enforceRouteGuard() {
  const path = window.location.pathname.toLowerCase();
  const isProtected = path.endsWith("main.html") || path.endsWith("admin.html");
  if (isProtected) {
    requireAuth();
  }
})();

window.authFetch = authFetch;
window.logoutUser = logoutUser;
window.requireAuth = requireAuth;

