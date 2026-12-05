/* Kids Games moved to XP Island (xpisland.com) on 5 Dec 2026. This clean-up helper replaces the old offline helper:
   it deletes the saved copy of the old games, removes itself, and reloads open pages so they follow the move. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("kids-games-")).map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then(cs => cs.forEach(c => c.navigate(c.url)))
  );
});
