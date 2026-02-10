# Complete Installation & Usage Guide

## 📋 Installation

### Step 1: Prepare Files
Make sure you have these files in `time-tracker-extension/` folder:
- ✅ manifest.json
- ✅ background.js
- ✅ popup.html
- ✅ popup.css
- ✅ popup.js
- ✅ README.md
- ✅ images/ (folder)

### Step 2: Create Icon Files (Optional but Recommended)
The extension works without icons, but icons look better. Create 3 PNG images:

**Easy Method - Use Online Generator:**
1. Visit https://www.favicon-generator.org/
2. Upload/create a timer icon
3. Download the icons
4. Save as:
   - `images/icon-128.png` (128x128 pixels)
   - `images/icon-48.png` (48x48 pixels)
   - `images/icon-16.png` (16x16 pixels)

**Or Skip Icons** - The extension still works fine!

### Step 3: Load Extension in Chrome
1. **Open Extensions Page**: Type `chrome://extensions/` in address bar
2. **Enable Developer Mode**: Toggle switch at top-right corner
3. **Click "Load unpacked"** button
4. **Select Folder**: Navigate to and select `time-tracker-extension` folder
5. **Done!** Extension appears in toolbar

## 🎯 How to Use

### Opening the Dashboard
Click the **extension icon** in your Chrome toolbar (top-right corner)

The popup shows:
- ⏱️ **Current Website** - Your active tab with its favicon
- ⏱️ **Time Today** - Minutes spent on current site today
- 🌐 **Top 10 Today** - Your most-visited websites ranked
- 📊 **Alerts** - Alert status and threshold settings
- 📝 **History** - Last 24 hours activity
- 🎛️ **Settings** (⚙️) - More options

### Key Features

#### 1️⃣ View Your Statistics
- **Current Website**: Shows favicon and time spent
- **Top 10 List**: Scroll to see all your tracked sites
- **Time Format**: Minutes and seconds (e.g., "23m 45s")

#### 2️⃣ Set Time Alerts
**For All Websites:**
1. In popup, find "Alerts" section
2. Enter minutes (e.g., `60` for 1 hour)
3. Toggle "Enable Alerts" to ON
4. Click "Save"
5. You'll get a notification when exceeded

**For Specific Websites:**
1. Click ⚙️ Settings icon (top-right)
2. Go to "Exclude Domains" section
3. Add websites to ignore tracking (one per line)
4. Click "Save Settings"

#### 3️⃣ Check Your History
- See recent activity in "History (Last 24h)" section
- Shows which sites you visited and when
- Auto-updates every 5 seconds

#### 4️⃣ Clear Data
1. Click "Clear All Data" button (red)
2. Confirm deletion
3. All tracking data erased (can't undo!)

#### 5️⃣ Export Your Data
1. Click "Export Data" button (gray)
2. Automatically downloads JSON file
3. File name: `time-tracker-YYYY-MM-DD.json`
4. Use for backup or analysis

---

## 🚀 Quick Usage Examples

### Example 1: Daily Monitoring
```
9:00 AM  - Open extension
         - See "facebook.com: 15m" (from yesterday evening)
         - Time resets daily at midnight
10:00 AM - Check again, "youtube.com: 5m" appears
3:00 PM  - Check again, "github.com: 45m" at the top
```

### Example 2: Setting Productivity Alerts
```
Goal: Limit social media to 30 minutes/day

1. Click extension icon
2. Set threshold to 30 minutes
3. Enable alerts
4. Visit Facebook normally
5. After 30 minutes → Notification appears!
6. You can continue, but you're aware
```

### Example 3: Understanding Favicons
```
Top 10 Today section shows:

🔵 google.com          45m 30s
📘 facebook.com         23m 15s
🎥 youtube.com          18m 42s
🐙 github.com           12m 05s
🔴 reddit.com            8m 33s

Each site shows its real website icon (favicon)
Blue timer icon = time spent
```

---

## ⚙️ Advanced Settings

### Access Settings Modal
Click **⚙️** icon in top-right corner of popup

**Available Options:**
- 🔊 **Alert Sound Volume** - Slider 0-100
- ✅ **Enable Tracking** - Toggle on/off
- 📝 **Exclude Domains** - List sites to ignore
  ```
  Example:
  twitter.com
  instagram.com
  tiktok.com
  ```

### What Gets Tracked?
- Domain name only (privacy focused)
- Time spent in minutes/seconds
- Date of activity
- **NOT tracked**: Page titles, passwords, content

### What Doesn't Get Tracked?
- Sites in "Exclude Domains" list
- Time when Chrome is minimized
- Private/Incognito mode (by default)

---

## 🔔 Understanding Alerts

### How Alerts Work
1. You set a time limit (default: 60 minutes)
2. Extension counts time spent each day
3. When limit is exceeded → Notification appears
4. Notification auto-closes after 10 seconds
5. You can continue browsing (alerts are just reminders)

### Types of Notifications
- ✅ **Basic Alert**: "You've spent 60 minutes on youtube.com"
- 🎯 **Purpose**: Help you notice excessive browsing

### Disable Alerts Anytime
- Uncheck "Enable Alerts" in popup
- Go to Settings ⚙️ and toggle off

---

## 📊 Understanding Your Data

### What the Statistics Show
```
Time Today = Total time spent today (resets at midnight)
Top 10 = Your most visited sites in order
History = Detailed log of all visits
```

### Example Data Structure
```
{
  "google.com": {
    "2026-02-07": 1850 seconds (≈ 31 minutes)
  },
  "youtube.com": {
    "2026-02-07": 1125 seconds (≈ 19 minutes)
  }
}
```

### Exporting Data
- **Format**: JSON (machine-readable)
- **Use Cases**: Backup, analysis, spreadsheets
- **Location**: Downloads folder

---

## ❓ Common Questions

### Q: Does the extension work offline?
**A:** No, but it still tracks time. Data syncs when online.

### Q: Can I track private/incognito browsing?
**A:** No (by design). Only regular browsing is tracked.

### Q: When does my data reset?
**A:** Every day at midnight (UTC). "Today" always means current calendar day.

### Q: Can I recover deleted data?
**A:** Only if you exported it before deleting. Otherwise it's gone.

### Q: Is my data sent to anyone?
**A:** No! All data stored locally on your computer only.

### Q: Can I pause tracking?
**A:** Yes, uncheck "Enable Tracking" in Settings ⚙️

### Q: What if a website's favicon doesn't load?
**A:** You'll see a "?" placeholder icon instead. Still tracks normally.

### Q: How long is history kept?
**A:** 30 days. Older entries auto-delete to save storage.

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| **Extension icon missing** | Reload at chrome://extensions/ |
| **No tracking data** | Check if "Enable Tracking" is ON in Settings |
| **Alerts not showing** | Make sure "Enable Alerts" is ON and notification volume > 0 |
| **Time seems wrong** | Check if site is in "Exclude Domains" list |
| **Favicon not showing** | Use Google's API as fallback (works offline) |
| **Data disappeared** | You might have clicked "Clear All Data" |
| **Extension won't load** | Check manifest.json syntax with JSONLint tool |

---

## 🎓 Pro Tips

✨ **Set Multiple Time Limits**
- Edit "Exclude Domains" to skip tracking for work sites
- Focus on leisure sites only

✨ **Export Weekly**
- Download data every Sunday
- Build a library of your usage patterns

✨ **Use for Productivity**
- Set tight limits on social media
- Reward yourself when you meet goals

✨ **Analyze Your Patterns**
- Export and open JSON in Excel
- See which sites consume most time
- Make data-driven decisions

---

## 📞 Need More Help?

1. **Read Full Documentation**: See `README.md` for detailed info
2. **Check Favicon Feature**: See `FAVICON_FEATURE.md` for icon details
3. **Review Code**: All source files are commented and readable

---

**Enjoy tracking your time! Stay productive!** ⏱️✨
