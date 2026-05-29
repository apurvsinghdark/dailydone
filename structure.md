Files needed:
- index.html (main app shell)
- manifest.json (PWA manifest)
- sw.js (service worker - handles push notifications + offline)
- app.js (main app logic)
- styles.css (app styles)
- icons/ (192x192 and 512x512 - we'll use SVG inline)

Push notification flow:
1. User opens app → requests notification permission
2. sw.js schedules daily reminders via Notification API
3. No server needed — self-contained push via SW scheduled notifications
   (True server push needs a backend; we'll use SW-based local scheduled notifications
    which work perfectly for daily habit reminders)
