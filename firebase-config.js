// Shared Firebase web config loader without hardcoded API keys.
// Priority:
// 1. Optional Vite build/dev environment variables (VITE_FIREBASE_*)
// 2. Firebase Hosting auto-configuration endpoint (/__/firebase/init.json)

let cachedConfigPromise = null;

function readEnvConfig() {
  try {
    const env = typeof import.meta !== "undefined" && import.meta.env ? import.meta.env : null;
    if (env && env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID) {
      return {
        apiKey: env.VITE_FIREBASE_API_KEY,
        authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || `${env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
        projectId: env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || `${env.VITE_FIREBASE_PROJECT_ID}.firebasestorage.app`,
        messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
        appId: env.VITE_FIREBASE_APP_ID || "",
        measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || ""
      };
    }
  } catch (_) {}
  return null;
}

export function loadFirebaseConfig() {
  if (cachedConfigPromise) return cachedConfigPromise;

  const envConfig = readEnvConfig();
  if (envConfig) {
    cachedConfigPromise = Promise.resolve(envConfig);
    return cachedConfigPromise;
  }

  cachedConfigPromise = fetch("/__/firebase/init.json", { cache: "no-store" })
    .then(async (res) => {
      if (!res.ok) return null;
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return null;
      const data = await res.json();
      if (data && data.apiKey && data.projectId) {
        return data;
      }
      return null;
    })
    .catch(() => null);

  return cachedConfigPromise;
}
