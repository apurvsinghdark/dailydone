# DailyDone — Habit Tracker PWA

Flexible daily habit tracker for Apurv.
No fixed times. Tap to mark ✓ / ✗ / ~. Push notifications. Works on phone, PC, laptop.

---

## 🚀 Deploy to Vercel (5 minutes)

### Step 1 — Upload to GitHub
1. Go to [github.com](https://github.com) → New repository → name it `dailydone`
2. Upload all files from this folder (drag and drop in the GitHub UI)
3. Commit

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub (free)
2. Click **Add New Project** → Import your `dailydone` repo
3. Framework Preset: **Other**
4. Root directory: `/` (leave default)
5. Click **Deploy** — done in ~30 seconds

Your app is live at `https://dailydone-xxxx.vercel.app`

---

## 📱 Install on Phone (Android)

1. Open your Vercel URL in **Chrome**
2. Tap the **⋮ menu** (top right) → **Add to Home Screen**
3. Tap Add — icon appears on home screen
4. Open it → tap 🔔 or Enable Reminders → Allow notifications
5. Set your reminder times in ⚙️ Settings

## 💻 Install on PC / Laptop (Chrome)

1. Open your Vercel URL in Chrome
2. Look for the **install icon** (⊕) in the address bar
3. Click Install → app opens in its own window
4. Or: Chrome menu → **Cast, save, and share** → **Install page as app**

## 🍎 Install on iPhone

1. Open URL in **Safari** (not Chrome — Safari needed for iOS PWA)
2. Tap **Share** button (box with arrow) → **Add to Home Screen**
3. Tap Add

> Note: iOS Safari has limited push notification support.
> Notifications work best on Android + Chrome and Desktop Chrome.

---

## How to use

- **Today tab**: Tap any task to cycle ✓ → ~ → ✗ → empty
  - ✓ = Done
  - ~ = Partial (WFH call interrupted, family issue, etc.)
  - ✗ = Missed
- **Week tab**: See your last 7 days at a glance
- **DSA tab**: Track your 12-week prep plan
- **📊 Stats**: Streak + 7-day breakdown
- **⚙️ Settings**: Set reminder times for morning, DSA, gym, end-of-day

---

## Files

```
index.html      — App shell
styles.css      — All styles
app.js          — App logic, habit data, rendering
sw.js           — Service worker (offline + notifications)
manifest.json   — PWA manifest
vercel.json     — Vercel routing config
icon-192.png    — App icon
icon-512.png    — App icon (large)
```
