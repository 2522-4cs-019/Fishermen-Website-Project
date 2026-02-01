self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-sos') {
    event.waitUntil(
      new Promise((resolve) => {
        console.log("🌊 CONNECTION RESTORED: Sending Emergency Alert to Coast Guard...");
        setTimeout(resolve, 1000);
      })
    );
  }
});