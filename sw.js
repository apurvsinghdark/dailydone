const CACHE = 'dailydone-v2';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './manifest.json'];

// ─── INSTALL ──────────────────────────────────────────────────────────────────
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// ─── ACTIVATE ─────────────────────────────────────────────────────────────────
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// ─── FETCH (offline-first) ────────────────────────────────────────────────────
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

// ─── SCHEDULED NOTIFICATIONS ─────────────────────────────────────────────────
// Since we can't use server push without a backend, we schedule local notifications
// via periodic checks. The SW sets alarms using setTimeout on each notification.

let notifScheduled = false;
const scheduledTimers = [];

function clearScheduled() {
  scheduledTimers.forEach(t => clearTimeout(t));
  scheduledTimers.length = 0;
}

function timeUntilNext(hhmm) {
  const [hh, mm] = hhmm.split(':').map(Number);
  const now = new Date();
  const target = new Date();
  target.setHours(hh, mm, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  return target - now;
}

function scheduleReminder(hhmm, title, body, tag) {
  const ms = timeUntilNext(hhmm);
  const tid = setTimeout(() => {
    self.registration.showNotification(title, {
      body,
      tag,
      icon: './icon-192.png',
      badge: './icon-192.png',
      vibrate: [200, 100, 200],
      requireInteraction: false,
      data: { url: './' },
    });
    // Reschedule for tomorrow
    scheduleReminder(hhmm, title, body, tag);
  }, ms);
  scheduledTimers.push(tid);
}

function applySchedule(settings) {
  clearScheduled();
  scheduleReminder(
    settings.morning,
    '🌅 Time to start your day',
    'Wake up, drink water, no phone for 20 min. You got this.',
    'morning'
  );
  scheduleReminder(
    settings.dsa,
    '🧠 DSA block — let\'s go',
    'Find your first free 90-min window. Start the LeetCode session now.',
    'dsa'
  );
  scheduleReminder(
    settings.gym,
    '💪 Gym time',
    'Pack your bag and head out. Post-gym protein is in the fridge.',
    'gym'
  );
  scheduleReminder(
    settings.night,
    '🌙 End-of-day check',
    'Write your 3 wins + 3 things for tomorrow. Phone goes across the room.',
    'night'
  );
}

// ─── MESSAGE FROM APP ─────────────────────────────────────────────────────────
self.addEventListener('message', e => {
  if (e.data?.type === 'SCHEDULE_NOTIFS') {
    applySchedule(e.data.settings);
  }
});

// ─── NOTIFICATION CLICK ───────────────────────────────────────────────────────
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
      for (const c of cs) {
        if (c.url.includes(self.location.origin)) return c.focus();
      }
      return clients.openWindow('./');
    })
  );
});
