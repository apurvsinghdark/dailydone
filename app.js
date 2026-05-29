// ─── HABIT DATA ─────────────────────────────────────────────────────────────
const HABIT_GROUPS = [
  {
    id: 'morning', label: '🌅 Wake & Morning', color: '#fbbf24',
    tasks: [
      { id: 'm1', name: 'Wake up — get up immediately, no snooze' },
      { id: 'm2', name: 'No phone for first 20 min after waking' },
      { id: 'm3', name: 'Drink water before coffee or tea' },
      { id: 'm4', name: 'Eat breakfast (not skip it)' },
    ]
  },
  {
    id: 'dsa', label: '🧠 DSA Prep', color: '#38bdf8',
    tasks: [
      { id: 'd1', name: 'DSA session started (first free 90-min block)' },
      { id: 'd2', name: 'Solved ≥ 1 LeetCode problem' },
      { id: 'd3', name: 'Attempted problem before looking at solution' },
      { id: 'd4', name: 'Reviewed / wrote notes after session' },
    ]
  },
  {
    id: 'sd', label: '📐 System Design', color: '#a78bfa',
    tasks: [
      { id: 's1', name: 'System Design study (30+ min, any time)' },
      { id: 's2', name: 'Read or watched 1 SD concept today' },
    ]
  },
  {
    id: 'work', label: '🖥️ WFH Work', color: '#818cf8',
    tasks: [
      { id: 'w1', name: 'Cleared today\'s task list (WFH + freelance)' },
      { id: 'w2', name: 'No reels / shorts during active work time' },
      { id: 'w3', name: 'Responded to all pending messages' },
    ]
  },
  {
    id: 'nutrition', label: '🥗 Nutrition', color: '#fb923c',
    tasks: [
      { id: 'n1', name: 'Breakfast — clean meal (eggs/oats/chilla)' },
      { id: 'n2', name: 'Lunch — no cheat' },
      { id: 'n3', name: 'Dinner — no cheat' },
      { id: 'n4', name: 'Protein goal hit (≥ 110g)' },
      { id: 'n5', name: 'Water — 2.5L+ today' },
    ]
  },
  {
    id: 'gym', label: '💪 Gym', color: '#4ade80',
    tasks: [
      { id: 'g1', name: 'Left for gym (9:30 PM or whenever free)' },
      { id: 'g2', name: 'Completed full workout (didn\'t cut short)' },
      { id: 'g3', name: 'Post-workout protein within 30 min' },
    ]
  },
  {
    id: 'reels', label: '📵 Reel Control', color: '#f472b6',
    tasks: [
      { id: 'r1', name: 'Zero reels during DSA / work blocks' },
      { id: 'r2', name: 'Leisure screen < 1.5 hrs before gym' },
      { id: 'r3', name: 'Phone on greyscale during focus blocks' },
    ]
  },
  {
    id: 'night', label: '🌙 End of Day', color: '#c084fc',
    tasks: [
      { id: 'e1', name: 'Wrote journal (3 wins + 3 things for tomorrow)' },
      { id: 'e2', name: 'Reviewed DSA notes before sleeping' },
      { id: 'e3', name: 'Phone on charger across room before sleep' },
    ]
  },
];

const DSA_PLAN = [
  { week: 1,  phase: '🏗️ Foundation',   dsa: 'Arrays, Strings, HashMap, Two Pointers',              sd: 'HTTP/HTTPS, DNS, CDN, Load Balancers',          lc: '20 Easy' },
  { week: 2,  phase: '🏗️ Foundation',   dsa: 'Sliding Window, Binary Search, Prefix Sum',            sd: 'Caching (Redis), Reverse Proxy, API Gateway',   lc: '15E + 5M' },
  { week: 3,  phase: '🔗 Linear DS',    dsa: 'Linked List (all types), Stack, Queue',                sd: 'SQL vs NoSQL, Indexing, ACID, Sharding',         lc: '15E + 8M' },
  { week: 4,  phase: '🔗 Linear DS',    dsa: 'Monotonic Stack, Deque, Heap / Priority Queue',        sd: 'CAP Theorem, Replication, Consistent Hashing',  lc: '10E + 12M' },
  { week: 5,  phase: '🌳 Trees',        dsa: 'Binary Tree, BST, All Traversals (BFS/DFS)',           sd: 'URL Shortener — full design walkthrough',        lc: '10E + 12M' },
  { week: 6,  phase: '🌳 Trees',        dsa: 'Trie, Segment Tree basics, LCA',                       sd: 'Design Instagram, Pastebin, Twitter Feed',       lc: '5E + 15M' },
  { week: 7,  phase: '🕸️ Graphs',       dsa: 'BFS, DFS, Union Find, Topological Sort',               sd: 'Message Queues (Kafka), Pub/Sub patterns',      lc: '5E + 15M' },
  { week: 8,  phase: '🕸️ Graphs',       dsa: 'Dijkstra, Bellman-Ford, MST',                          sd: 'Design WhatsApp / Chat System',                 lc: '5E + 15M' },
  { week: 9,  phase: '🔁 DP Phase 1',   dsa: '1D DP: Fibonacci, House Robber, Coin Change',          sd: 'Design Netflix / Video Streaming + CDN',         lc: '5E + 12M + 2H' },
  { week: 10, phase: '🔁 DP Phase 2',   dsa: '2D DP: Grid DP, LCS, Edit Distance',                   sd: 'Design Uber, Geo-spatial, Rate Limiter',         lc: '3E + 12M + 4H' },
  { week: 11, phase: '🔁 DP Phase 3',   dsa: 'Interval DP, Bitmask DP, DP on Trees',                 sd: 'Design Google Drive, Notification Service',      lc: '2E + 10M + 5H' },
  { week: 12, phase: '🎯 Mock Finals',  dsa: 'Full mock interviews ×3 (timed, no hints)',            sd: 'Full SD mock rounds ×3 (end-to-end walkthroughs)', lc: '10M + 6H' },
];

const ALL_TASKS = HABIT_GROUPS.flatMap(g => g.tasks.map(t => ({ ...t, group: g.id, groupColor: g.color })));
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const STATUS = { none: '', done: 'done', partial: 'partial', missed: 'missed' };
const STATUS_LABELS = { done: '✓', partial: '~', missed: '✗', '': '' };
const TICK_CYCLE = ['', 'done', 'partial', 'missed'];

// ─── STORAGE ─────────────────────────────────────────────────────────────────
const Store = {
  key: (date) => `habits_${date}`,
  dsaKey: 'dsa_status',
  settingsKey: 'settings',
  get(date) {
    try { return JSON.parse(localStorage.getItem(this.key(date)) || '{}'); } catch { return {}; }
  },
  set(date, data) {
    localStorage.setItem(this.key(date), JSON.stringify(data));
  },
  setTask(date, taskId, status) {
    const d = this.get(date);
    d[taskId] = status;
    this.set(date, d);
  },
  getDSA() {
    try { return JSON.parse(localStorage.getItem(this.dsaKey) || '{}'); } catch { return {}; }
  },
  setDSA(weekNum, status) {
    const d = this.getDSA();
    d[weekNum] = status;
    localStorage.setItem(this.dsaKey, JSON.stringify(d));
  },
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem(this.settingsKey) || '{}');
    } catch { return {}; }
  },
  saveSettings(s) {
    localStorage.setItem(this.settingsKey, JSON.stringify(s));
  },
  getWeekData() {
    const result = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const data = this.get(dateStr);
      result.push({ date: dateStr, day: DAYS[d.getDay()], isToday: i === 0, data });
    }
    return result;
  },
  reset() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('habits_'));
    keys.forEach(k => localStorage.removeItem(k));
    localStorage.removeItem(this.dsaKey);
  }
};

// ─── DATE HELPERS ─────────────────────────────────────────────────────────────
function today() { return new Date().toISOString().split('T')[0]; }
function formatDate(d) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
}

// ─── SCORE CALC ───────────────────────────────────────────────────────────────
function calcScore(data) {
  const total = ALL_TASKS.length;
  const done = Object.values(data).filter(v => v === 'done').length;
  const partial = Object.values(data).filter(v => v === 'partial').length;
  const missed = Object.values(data).filter(v => v === 'missed').length;
  const pct = total > 0 ? Math.round(((done + partial * 0.5) / total) * 100) : 0;
  return { total, done, partial, missed, pct };
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
async function requestNotifPermission() {
  if (!('Notification' in window)) { showToast('Notifications not supported in this browser'); return false; }
  if (Notification.permission === 'granted') return true;
  const perm = await Notification.requestPermission();
  return perm === 'granted';
}

function scheduleNotifications(settings) {
  if (!('serviceWorker' in navigator) || Notification.permission !== 'granted') return;
  navigator.serviceWorker.ready.then(reg => {
    reg.active?.postMessage({
      type: 'SCHEDULE_NOTIFS',
      settings: {
        morning: settings.morningTime || '10:30',
        dsa:     settings.dsaTime     || '11:00',
        gym:     settings.gymTime     || '21:15',
        night:   settings.nightTime   || '23:30',
      }
    });
  });
}

// ─── RENDER ───────────────────────────────────────────────────────────────────
function renderHeader() {
  document.getElementById('headerDate').textContent = formatDate(today());
}

function renderScore() {
  const data = Store.get(today());
  const { done, partial, missed, pct } = calcScore(data);
  document.getElementById('scoreValue').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('scoreCounts').textContent =
    `${done} done · ${partial} partial · ${missed} missed`;
}

function renderChecklist() {
  const container = document.getElementById('checklist');
  const data = Store.get(today());

  // Notification banner if not granted
  let bannerHtml = '';
  if ('Notification' in window && Notification.permission === 'default') {
    bannerHtml = `
      <div class="notif-banner">
        <div class="notif-banner-icon">🔔</div>
        <div class="notif-banner-body">
          <div class="notif-banner-title">Enable push notifications</div>
          <div class="notif-banner-text">Get daily reminders for DSA, gym, and your end-of-day journal</div>
          <button class="notif-banner-btn" id="enableNotifBtn">Enable Reminders</button>
        </div>
      </div>`;
  }

  let html = bannerHtml;

  HABIT_GROUPS.forEach((group, gi) => {
    html += `
      <div class="group-header" style="animation-delay:${gi * 0.04}s">
        <div class="group-dot" style="background:${group.color}"></div>
        ${group.label}
      </div>`;
    group.tasks.forEach((task, ti) => {
      const status = data[task.id] || '';
      const delay = (gi * 0.04 + ti * 0.03).toFixed(2);
      html += `
        <div class="task-card status-${status}" data-task="${task.id}" style="animation-delay:${delay}s">
          <div class="task-tick">${STATUS_LABELS[status] || ''}</div>
          <div class="task-info">
            <div class="task-name">${task.name}</div>
          </div>
        </div>`;
    });
  });

  container.innerHTML = html;

  // Bind tap events
  container.querySelectorAll('.task-card').forEach(card => {
    card.addEventListener('click', () => {
      const taskId = card.dataset.task;
      const current = Store.get(today())[taskId] || '';
      const idx = TICK_CYCLE.indexOf(current);
      const next = TICK_CYCLE[(idx + 1) % TICK_CYCLE.length];
      Store.setTask(today(), taskId, next);
      renderChecklist();
      renderScore();
    });
  });

  const notifBtn = document.getElementById('enableNotifBtn');
  if (notifBtn) {
    notifBtn.addEventListener('click', async () => {
      const ok = await requestNotifPermission();
      if (ok) {
        const s = Store.getSettings();
        scheduleNotifications(s);
        showToast('✓ Reminders enabled!');
        renderChecklist();
      } else {
        showToast('Permission denied — enable from browser settings');
      }
    });
  }
}

function renderWeek() {
  const container = document.getElementById('weekView');
  const weekData = Store.getWeekData();
  const totalTasks = ALL_TASKS.length;

  let html = '';
  weekData.forEach(({ date, day, isToday, data }) => {
    const { done, partial, pct } = calcScore(data);
    const hasSomeData = Object.keys(data).length > 0;
    const dotHtml = ALL_TASKS.map(t => {
      const s = data[t.id] || '';
      return `<div class="mini-dot ${s}" title="${t.name}"></div>`;
    }).join('');

    html += `
      <div class="week-day-card">
        <div class="week-day-header">
          <div class="week-day-name ${isToday ? 'today' : ''}">${isToday ? '📍 Today' : day} ${isToday ? '' : `<span style="color:var(--text3);font-weight:400;font-size:12px">${date.slice(5)}</span>`}</div>
          <div class="week-day-score" style="color:${pct >= 70 ? 'var(--green)' : pct >= 40 ? 'var(--yellow)' : hasSomeData ? 'var(--red)' : 'var(--text3)'}">
            ${hasSomeData ? pct + '%' : '—'}
          </div>
        </div>
        <div class="week-mini-bar">${dotHtml}</div>
      </div>`;
  });

  container.innerHTML = html;
}

function renderDSA() {
  const container = document.getElementById('dsaPlan');
  const dsaData = Store.getDSA();

  const phaseColors = {
    '🏗️ Foundation': '#38bdf8', '🔗 Linear DS': '#4ade80', '🌳 Trees': '#fbbf24',
    '🕸️ Graphs': '#f472b6', '🔁 DP Phase 1': '#fb923c', '🔁 DP Phase 2': '#fb923c',
    '🔁 DP Phase 3': '#fb923c', '🎯 Mock Finals': '#a78bfa',
  };

  let html = '';
  DSA_PLAN.forEach(w => {
    const status = dsaData[w.week] || '';
    const color = phaseColors[w.phase] || '#a78bfa';
    const statusOptions = ['', 'In Progress', 'Done', 'Skipped', 'Revisit'];
    const optionsHtml = statusOptions.map(o =>
      `<option value="${o}" ${status === o ? 'selected' : ''}>${o || 'Not started'}</option>`
    ).join('');

    html += `
      <div class="dsa-week-card">
        <div class="dsa-week-header">
          <span class="dsa-week-num">Week ${w.week}</span>
          <span class="dsa-phase-badge" style="color:${color};background:${color}18">${w.phase}</span>
          <select class="dsa-status-select" data-week="${w.week}">${optionsHtml}</select>
        </div>
        <div class="dsa-week-body">
          <div class="dsa-topic">
            <div class="dsa-topic-icon">💻</div>
            <div class="dsa-topic-content">
              <div class="dsa-topic-label">DSA Topics</div>
              <div class="dsa-topic-text">${w.dsa}</div>
            </div>
          </div>
          <div class="dsa-topic">
            <div class="dsa-topic-icon">📐</div>
            <div class="dsa-topic-content">
              <div class="dsa-topic-label">System Design</div>
              <div class="dsa-topic-text">${w.sd}</div>
            </div>
          </div>
          <div class="dsa-lc-target">🎯 ${w.lc}</div>
        </div>
      </div>`;
  });

  container.innerHTML = html;

  container.querySelectorAll('.dsa-status-select').forEach(sel => {
    sel.addEventListener('change', () => {
      Store.setDSA(Number(sel.dataset.week), sel.value);
      showToast('Week ' + sel.dataset.week + ' updated');
    });
  });
}

function renderStats() {
  const body = document.getElementById('statsBody');
  const weekData = Store.getWeekData();
  const todayData = Store.get(today());

  const weekScores = weekData.map(d => calcScore(d.data));
  const weekAvg = weekScores.length
    ? Math.round(weekScores.reduce((a, b) => a + b.pct, 0) / weekScores.length)
    : 0;

  // Streak calc
  let streak = 0;
  const t = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(t); d.setDate(t.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    const { pct } = calcScore(Store.get(ds));
    if (pct >= 50) streak++;
    else if (i > 0) break;
  }

  const { pct: todayPct, done, partial } = calcScore(todayData);

  body.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-card-title">Today</div>
        <div class="stat-card-value" style="color:${todayPct >= 70 ? 'var(--green)' : 'var(--accent2)'}">${todayPct}%</div>
        <div class="stat-card-sub">${done} done · ${partial} partial</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-title">7-Day Avg</div>
        <div class="stat-card-value">${weekAvg}%</div>
        <div class="stat-card-sub">This week</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-title">Current Streak</div>
        <div class="stat-card-value"><span class="streak-fire">🔥</span>${streak}</div>
        <div class="stat-card-sub">days ≥ 50%</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-title">Tasks Total</div>
        <div class="stat-card-value">${ALL_TASKS.length}</div>
        <div class="stat-card-sub">per day</div>
      </div>
    </div>
    <div style="margin-top:4px">
      <div class="stat-card-title" style="padding:8px 0 10px;color:var(--text3)">7-DAY BREAKDOWN</div>
      ${weekData.map(({ day, isToday, data }) => {
        const { pct, done } = calcScore(data);
        const hasData = Object.keys(data).length > 0;
        return `
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <div style="width:36px;font-size:12px;color:${isToday ? 'var(--accent2)' : 'var(--text3)'};font-weight:${isToday ? '700' : '400'}">${day}</div>
            <div style="flex:1;height:6px;background:var(--bg3);border-radius:99px;overflow:hidden">
              <div style="height:100%;width:${pct}%;background:${pct >= 70 ? 'var(--green)' : pct >= 40 ? 'var(--yellow)' : 'var(--red)'};border-radius:99px;transition:width 0.4s"></div>
            </div>
            <div style="width:32px;text-align:right;font-size:12px;color:var(--text3)">${hasData ? pct + '%' : '—'}</div>
          </div>`;
      }).join('')}
    </div>`;
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 2500);
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + tab).classList.add('active');
      if (tab === 'week') renderWeek();
      if (tab === 'dsa') renderDSA();
    });
  });
}

// ─── DRAWERS ──────────────────────────────────────────────────────────────────
function openDrawer(id) {
  document.getElementById(id).classList.remove('hidden');
  document.getElementById('drawerOverlay').classList.remove('hidden');
}
function closeAllDrawers() {
  document.querySelectorAll('.drawer').forEach(d => d.classList.add('hidden'));
  document.getElementById('drawerOverlay').classList.add('hidden');
}

function initDrawers() {
  // Settings
  document.getElementById('settingsBtn').addEventListener('click', () => {
    const s = Store.getSettings();
    document.getElementById('morningTime').value = s.morningTime || '10:30';
    document.getElementById('dsaTime').value     = s.dsaTime     || '11:00';
    document.getElementById('gymTime').value     = s.gymTime     || '21:15';
    document.getElementById('nightTime').value   = s.nightTime   || '23:30';
    openDrawer('settingsDrawer');
  });
  document.getElementById('closeSettings').addEventListener('click', closeAllDrawers);

  document.getElementById('saveSettings').addEventListener('click', async () => {
    const s = {
      morningTime: document.getElementById('morningTime').value,
      dsaTime:     document.getElementById('dsaTime').value,
      gymTime:     document.getElementById('gymTime').value,
      nightTime:   document.getElementById('nightTime').value,
    };
    Store.saveSettings(s);
    const ok = await requestNotifPermission();
    if (ok) {
      scheduleNotifications(s);
      showToast('✓ Settings saved & reminders scheduled!');
    } else {
      showToast('✓ Settings saved (enable notifications for reminders)');
    }
    closeAllDrawers();
  });

  document.getElementById('resetData').addEventListener('click', () => {
    if (confirm('Reset ALL habit data? This cannot be undone.')) {
      Store.reset();
      renderChecklist(); renderScore();
      showToast('Data reset');
      closeAllDrawers();
    }
  });

  // Stats
  document.getElementById('statsBtn').addEventListener('click', () => {
    renderStats();
    openDrawer('statsDrawer');
  });
  document.getElementById('closeStats').addEventListener('click', closeAllDrawers);

  // Notif button in header
  document.getElementById('notifBtn').addEventListener('click', async () => {
    const ok = await requestNotifPermission();
    if (ok) {
      const s = Store.getSettings();
      scheduleNotifications(s);
      showToast('🔔 Notifications enabled!');
      renderChecklist(); // remove banner
    } else if (Notification.permission === 'denied') {
      showToast('Blocked — enable in browser/phone settings');
    } else {
      showToast('Permission needed for reminders');
    }
  });

  // Overlay click
  document.getElementById('drawerOverlay').addEventListener('click', closeAllDrawers);
}

// ─── SERVICE WORKER ───────────────────────────────────────────────────────────
async function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  try {
    await navigator.serviceWorker.register('./sw.js');
    console.log('[App] SW registered');
  } catch (e) {
    console.warn('[App] SW registration failed', e);
  }
}

// ─── BOOT ─────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', async () => {
  await registerSW();

  // Auto-schedule if already granted
  if (Notification.permission === 'granted') {
    const s = Store.getSettings();
    setTimeout(() => scheduleNotifications(s), 1500);
  }

  // Splash
  setTimeout(() => {
    document.getElementById('splash').classList.add('fade-out');
    setTimeout(() => {
      document.getElementById('splash').style.display = 'none';
      document.getElementById('app').classList.remove('hidden');
      renderHeader();
      renderScore();
      renderChecklist();
      initTabs();
      initDrawers();
    }, 500);
  }, 1000);
});
