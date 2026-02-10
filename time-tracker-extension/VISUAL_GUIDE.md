# Visual User Guide

## 🖼️ Extension Interface Overview

### Main Popup Layout
```
┌─────────────────────────────────────┐
│ ⏱️ Time Tracker           ⚙️         │  ← Header with settings button
├─────────────────────────────────────┤
│ Today's Time                        │
│ ┌─────────────────────────────────┐ │
│ │ 🔵 [favicon]  google.com        │ │  ← Current website with icon
│ │              45m 30s             │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ Top 10 Today                        │
│ ┌─────────────────────────────────┐ │
│ │ 📘 facebook.com         23m 15s │ │
│ │ 🎥 youtube.com          18m 42s │ │
│ │ 🐙 github.com           12m 05s │ │
│ │ 🔴 reddit.com            8m 33s │ │
│ │ ... (6 more sites)              │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ Alerts                              │
│ ☑ Enable Alerts                    │
│ Default Alert: [60] Save            │
│ ┌─────────────────────────────────┐ │
│ │ Custom thresholds per domain... │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ History (Last 24h)                  │
│ ┌─────────────────────────────────┐ │
│ │ facebook.com - 10:00        5m  │ │
│ │ youtube.com - 09:00        12m  │ │
│ │ github.com - 08:30         45m  │ │
│ │ ... (more recent items)        │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ [Clear All Data]  [Export Data]     │
└─────────────────────────────────────┘
```

---

## 🔧 Settings Modal

```
┌──────────────────────────────────────┐
│ Settings                          ×  │
├──────────────────────────────────────┤
│                                      │
│ Alert Sound Volume:                  │
│ [━━━━━━━━━━━━━━━━━━━━━] 100%        │
│                                      │
│ ☑ Enable Tracking                   │
│                                      │
│ Exclude Domains:                     │
│ ┌──────────────────────────────────┐ │
│ │ twitter.com                      │ │
│ │ instagram.com                    │ │
│ │ tiktok.com                       │ │
│ └──────────────────────────────────┘ │
│                                      │
│         [Save Settings]              │
│                                      │
└──────────────────────────────────────┘
```

---

## 📱 Step-by-Step Usage

### 1️⃣ Installation
```
Step 1: chrome://extensions/
        ↓
Step 2: Developer mode ON ✓
        ↓
Step 3: Load unpacked
        ↓
Step 4: Select folder
        ↓
Step 5: Icon appears in toolbar ✓
```

### 2️⃣ First Use
```
① Click extension icon
  ↓
② See "No data yet. Start browsing!"
  ↓
③ Visit some websites
  ↓
④ Wait a few seconds
  ↓
⑤ Click icon again → See your stats!
```

### 3️⃣ Setting Alerts
```
Current Time: 15 minutes on YouTube

Want to limit to 30 minutes?
  ↓
① Set threshold to "30"
  ↓
② Enable Alerts ☑
  ↓
③ Continue browsing
  ↓
④ After 30 minutes → 🔔 Notification!
```

### 4️⃣ Viewing Statistics
```
Top 10 Today shows:

Rank  Site            Time       Icon
─────────────────────────────────────
1.    youtube.com     45m 30s    🎥
2.    facebook.com    23m 15s    📘
3.    github.com      18m 42s    🐙
4.    reddit.com      15m 05s    🔴
5.    google.com      12m 33s    🔵
6.    linkedin.com    10m 20s    🔗
7.    twitter.com      8m 45s    🐦
8.    instagram.com    6m 22s    📷
9.    pinterest.com    4m 50s    📌
10.   medium.com       3m 15s    ✏️
```

---

## 🎯 Common Workflows

### Workflow 1: Morning Check
```
Time: 9:00 AM

① Open browser
② Click extension icon
③ See: "No tracking yet today"
④ Start working
⑤ Check periodically to monitor time
```

### Workflow 2: Productivity Mode
```
Goal: Limit social media to 1 hour

① Settings ⚙️ → Exclude Domains
② Add: facebook.com, twitter.com, instagram.com
③ Set threshold: 60 minutes for others
④ Enable Alerts ☑
⑤ Browse normally
⑥ Alerts remind you about work sites
```

### Workflow 3: Weekly Review
```
Every Sunday:

① Export Data button
② Save the JSON file
③ Open in Excel/Google Sheets
④ Create charts of your usage
⑤ Plan next week based on patterns
```

### Workflow 4: Site-Specific Limits
```
Want different limits per site?

① YouTube: 30 min/day
② News: 20 min/day
③ Work: unlimited

Edit in Settings:
- Add YouTube/News to "Exclude Domains"
- Set main threshold to 20 min
- News limits itself
- YouTube tracks separately
```

---

## 🔍 Data Interpretation

### Understanding "Top 10 Today"
```
facebook.com    23m 15s
                ↓
        Time spent since midnight
        
23m = 23 minutes
15s = 15 seconds

Reset at: Midnight every day
```

### Understanding History
```
facebook.com - 10:00    5m 30s
                ↓         ↓
         Time of    Duration of
         activity   that session
         
10:00 = 10 AM session
5m 30s = You spent 5 min 30 sec
```

### Understanding Export
```
Click "Export Data"
        ↓
Downloads: time-tracker-2026-02-07.json
        ↓
Open in Excel/Text editor
        ↓
Contains:
- All daily time data
- Complete history (30 days)
- Your settings
```

---

## 🎨 Icon Legend

| Icon | Meaning |
|------|---------|
| ⏱️ | Extension/tracking feature |
| ⚙️ | Settings |
| ☑️ | Enable/checkbox |
| 🌐 | Website/domain |
| 📊 | Statistics/data |
| 🔔 | Notification/alert |
| 📥 | Download/export |
| 🗑️ | Delete/clear |
| ✓ | Completed/enabled |

---

## 🎬 Quick Actions

### View Current Time
```
Click extension icon
↓
Top stat shows current website
↓
See time spent TODAY on that site
```

### Get Notified
```
① Set threshold (default 60m)
② Enable Alerts
③ Browse normally
④ Auto notification when exceeded
```

### Export History
```
Click "Export Data"
↓
JSON file downloads
↓
Use for analysis, backup, or sharing
```

### Take a Break
```
① Click extension
② See you've been on YouTube 2 hours
③ Take a 15 min break
④ Come back refreshed
```

---

## ⚡ Pro Tips with Visuals

### Tip 1: The Favicon Helps Recognition
```
At a glance, you can see which sites:

🎥 YouTube      (lots of time?)
📘 Facebook     (getting too much?)
🐙 GitHub       (good balance?)

Icons make patterns obvious!
```

### Tip 2: Use History for Insights
```
History shows WHEN you visit:

facebook.com - 10:00    5m
facebook.com - 14:00   12m
facebook.com - 18:00   15m

Pattern? You check every few hours!
```

### Tip 3: Create Habits
```
Set low limits → Get alerts
↓
Alerts remind you → Break habit
↓
Over time → Less procrastination
```

### Tip 4: Daily Reviews
```
Every evening:
① Click icon
② Check "Top 10 Today"
③ Note which sites dominated
④ Plan improvements for tomorrow
```

---

## 📞 Quick Reference Card

```
ACTION                  STEPS
─────────────────────────────────────
View stats              Click icon
Set alert limit         Settings area
Enable/disable          Toggle checkbox
See history             Scroll in popup
Export data             Click "Export Data"
Clear data              Click "Clear All Data"
Change exclusions       ⚙️ Settings → Exclude
Adjust volume           ⚙️ Settings → Volume
```

---

**Your time tracking journey starts with one click! 🚀**
