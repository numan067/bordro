let cachedConfigPromise = null;

function readEnvConfig() {
  try {
    if (typeof import.meta === "undefined" || !import.meta.env) return null;
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY || "";
    const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "";
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || "";
    const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "";
    const messagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "";
    const appId = import.meta.env.VITE_FIREBASE_APP_ID || "";
    const measurementId = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "";
    if (!apiKey || !projectId) return null;
    const cfg = {
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId,
    };
    if (measurementId) cfg.measurementId = measurementId;
    return cfg;
  } catch (_e) {
    return null;
  }
}

export async function loadFirebaseConfig() {
  const envCfg = readEnvConfig();
  if (envCfg) return envCfg;

  if (!cachedConfigPromise) {
    cachedConfigPromise = fetch("/__/firebase/init.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === "object" && data.apiKey && data.projectId) {
          return data;
        }
        return null;
      })
      .catch(() => null);
  }
  return cachedConfigPromise;
}
