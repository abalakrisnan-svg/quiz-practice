/**
 * ============================================================================
 * CS Quiz Practice — Service Worker
 * Uses relative paths so offline caching works at root AND under GitHub Pages
 * project subfolders (e.g. https://user.github.io/cs-quiz-practice/).
 * ============================================================================
 */

const CACHE_NAME = "cs-quiz-practice-v5";

// Core app shell and all built-in data/*.json files to precache for offline use
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./data/topics.json",
  "./data/dbms.json",
  "./data/data-structures.json",
  "./data/python.json",
  "./data/c.json",
  "./data/cpp.json",
  "./data/os.json",
  "./data/system-structure.json",
  "./data/html.json",
  "./data/mysql.json"
];

/**
 * Returns an explicit Accept header for precaching so dev servers (such as Vite)
 * always return raw CSS/JSON/HTML instead of JS module wrappers.
 */
function getAcceptHeaderForPath(assetPath) {
  if (assetPath.endsWith(".css")) return "text/css,*/*;q=0.1";
  if (assetPath.endsWith(".json")) return "application/json,*/*;q=0.1";
  if (assetPath.endsWith(".js")) return "application/javascript,*/*;q=0.1";
  if (assetPath.endsWith(".svg")) return "image/svg+xml,*/*;q=0.1";
  if (assetPath.endsWith(".png")) return "image/png,*/*;q=0.1";
  return "text/html,application/xhtml+xml,*/*;q=0.1";
}

/**
 * Validates that a response has the expected MIME type before caching it.
 * Prevents caching a JS/HTML error page under a .css or .json URL.
 */
function isValidResponseForUrl(urlStr, response) {
  if (!response || !response.ok) return false;
  const ct = (response.headers.get("content-type") || "").toLowerCase();
  const pathname = new URL(urlStr).pathname.toLowerCase();

  if (pathname.endsWith(".css")) return ct.includes("text/css");
  if (pathname.endsWith(".json")) return ct.includes("json");
  if (pathname.endsWith(".js")) return ct.includes("javascript") || ct.includes("ecmascript");
  if (pathname.endsWith(".svg")) return ct.includes("svg");
  if (pathname.endsWith(".png")) return ct.includes("image/png");
  return true;
}

/* Install: precache the app shell and all JSON data files */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Cache each asset individually with proper Accept header & MIME check
      return Promise.all(
        PRECACHE_ASSETS.map(async (assetPath) => {
          const url = new URL(assetPath, self.registration.scope).href;
          try {
            const response = await fetch(url, {
              headers: { Accept: getAcceptHeaderForPath(assetPath) },
              cache: "no-cache"
            });
            if (isValidResponseForUrl(url, response)) {
              await cache.put(url, response);
            }
          } catch (err) {
            console.warn("[SW] Failed to precache:", assetPath, err);
          }
        })
      );
    })
  );
  self.skipWaiting();
});

/* Activate: clean up outdated caches from older versions immediately */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

/* Fetch: network-first with cache fallback for same-origin app files & data/*.json */
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only handle GET requests
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);

  // Never intercept Gemini API calls — let them go straight to the network
  if (requestUrl.hostname === "generativelanguage.googleapis.com") {
    return;
  }

  // Never intercept dev-server internal endpoints
  if (
    requestUrl.origin === self.location.origin &&
    (requestUrl.pathname.startsWith("/@") || requestUrl.pathname.startsWith("/node_modules/"))
  ) {
    return;
  }

  // Network-first with cache fallback for same-origin app files & data/*.json
  // Online: always serves up-to-date HTML/CSS/JS/JSON and refreshes cache.
  // Offline: falls back seamlessly to the precached copy.
  if (requestUrl.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const networkResponse = await fetch(request);
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === "basic" &&
            isValidResponseForUrl(request.url, networkResponse)
          ) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cachedResponse = await cache.match(request, { ignoreSearch: true });
          if (cachedResponse && isValidResponseForUrl(request.url, cachedResponse)) {
            return cachedResponse;
          }

          // Offline navigation fallback to index.html
          if (request.mode === "navigate") {
            const fallbackUrl = new URL("./index.html", self.registration.scope).href;
            const fallback = await cache.match(fallbackUrl);
            if (fallback) return fallback;
          }

          return new Response("Offline — resource not cached.", {
            status: 503,
            headers: { "Content-Type": "text/plain" }
          });
        }
      })
    );
    return;
  }

  // Runtime cache for Google Fonts (cache-first)
  if (
    requestUrl.hostname === "fonts.googleapis.com" ||
    requestUrl.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.status === 200 || response.type === "opaque")) {
            cache.put(request, response.clone());
          }
          return response;
        } catch {
          return new Response("", { status: 504 });
        }
      })
    );
  }
});
