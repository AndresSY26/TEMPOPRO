const CACHE_NAME = "tempopro-cache-v1.1";

// Critical static assets to cache immediately during installation
const PRECACHE_ASSETS = [
  "/",
  "/manifest.json",
  "/icon.svg"
];

// Installation event: Precache core shell assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Precaching app shell assets...");
      return cache.addAll(PRECACHE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activation event: Clean up old cache versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log("[Service Worker] Removing old cache:", name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch interception event
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 1. Only handle GET requests
  if (request.method !== "GET") {
    return;
  }

  // 2. Bypass Service Worker cache for third-party dynamic APIs and local /api routes
  if (
    url.pathname.startsWith("/api") ||
    url.hostname.includes("notion.co") ||
    url.hostname.includes("notion.so") ||
    url.hostname.includes("trello.com") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("google.com")
  ) {
    // Let these network requests pass through normally
    return;
  }

  // 3. For main document / navigation requests, use Network-First with Cache Fallback
  if (request.mode === "navigate" || url.pathname === "/") {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          // If successful network response, clone it and cache it
          if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // If network fails (completely offline), load from cache
          console.log("[Service Worker] Offline detected. Serving cached page for navigation:", request.url);
          return caches.match("/");
        })
    );
    return;
  }

  // 4. For standard static assets (JS, CSS, images, fonts), use Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((networkResponse) => {
          if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch((err) => {
          console.log("[Service Worker] Network asset fetch failed (might be offline):", request.url);
        });

      // Serve the cached asset instantly if found, else wait for network
      return cachedResponse || networkFetch;
    })
  );
});

// Push event listener for background notifications
self.addEventListener("push", (event) => {
  console.log("[Service Worker] Push received:", event);
  let data = { title: "Tempo", body: "¡Tu tiempo ha finalizado!" };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { title: "Tempo", body: event.data.text() };
    }
  }

  const options = {
    body: data.body,
    icon: "/icon.svg",
    badge: "/icon.svg",
    vibrate: [200, 100, 200, 100, 200],
    tag: "tempo-timer-completion",
    renotify: true,
    requireInteraction: true,
    data: {
      url: "/"
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Notification click event listener
self.addEventListener("notificationclick", (event) => {
  console.log("[Service Worker] Notification click:", event);
  event.notification.close();

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      // If a window is already open, focus it
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      // Otherwise, open a new window
      if (self.clients.openWindow) {
        return self.clients.openWindow("/");
      }
    })
  );
});
