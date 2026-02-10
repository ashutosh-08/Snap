# Step-by-Step Installation & Usage Manual

## 📥 PART 1: INSTALLATION (5 minutes)

### Step 1: Organize Your Files ✓
Create a folder named `time-tracker-extension` on your desktop containing:
```
📁 time-tracker-extension/
├── manifest.json
├── background.js
├── popup.html
├── popup.css
├── popup.js
├── README.md
└── 📁 images/ (empty folder is fine)
```

**Verify:** You have 6 files and 1 folder. ✓

---

### Step 2: Create Icons (Optional - 2 minutes)
**Option A: Skip Icons**
- Leave `images/` folder empty
- Extension works fine without icons

**Option B: Quick Icon Creation**
1. Go to https://www.favicon-generator.org/
2. Upload a timer/clock image or draw one
3. Download the icons
4. Put them in `time-tracker-extension/images/`:
   - `icon-16.png` (16x16)
   - `icon-48.png` (48x48)
   - `icon-128.png` (128x128)

**For now, skip this step - you can add later.**

---

### Step 3: Load Extension in Chrome (3 minutes)

**Step 3A:** Open Chrome Extensions Page
1. Open Google Chrome browser
2. In address bar, type: `chrome://extensions/`
3. Press Enter

You'll see a page listing your extensions.

**Step 3B:** Enable Developer Mode
1. Look at **top-right corner** of the extensions page
2. Find the toggle labeled "Developer mode"
3. Click it to turn it ON (it turns blue)

**Step 3C:** Load the Extension
1. Click the blue **"Load unpacked"** button (appears after Developer mode is ON)
2. A folder browser window opens
3. Navigate to your `time-tracker-extension` folder
4. Click "Select Folder"

**Wait 2-3 seconds...**

✅ **Success!** You should see:
- Extension appears in your extensions list
- **Icon appears in Chrome toolbar** (top-right, after address bar)

---

### Step 4: Verify Installation ✓

1. Look in top-right corner of Chrome
2. Find the **extension icon** (looks like a timer)
3. **Click it** 
4. A popup window appears showing "Website Time Tracker"
5. You should see "No data yet. Start browsing!" message

✅ **Installation complete!**

---

## 🚀 PART 2: FIRST USE (10 minutes)

### Before You Start
The extension automatically tracks time. You just need to:
1. Visit websites normally
2. Click the icon to see stats
3. Nothing else required!

---

### Step 1: Start Browsing (5 minutes)
1. Visit 5-10 different websites
2. Spend at least 30 seconds on each
3. Examples: Google, YouTube, GitHub, Facebook, Reddit
4. Browse naturally - extension runs in background

---

### Step 2: Check Your Stats
1. **Click the extension icon** in toolbar
2. **Look at "Top 10 Today"** section
3. You should see your visited sites with:
   - 🌐 Website name (domain)
   - ⏱️ Time spent
   - 🖼️ Favicon (website icon)

Example you might see:
```
Top 10 Today
🎥 youtube.com       5m 30s
🔵 google.com        3m 45s
📘 facebook.com      2m 20s
```

---

### Step 3: Understand Current Stats
At the top, you see:
```
Today's Time
[favicon] Current Website
Time Today: 5m
```

This shows:
- **Current Website**: The site you're viewing RIGHT NOW
- **Time Today**: Total minutes spent on that site since midnight
- **Favicon**: Small icon of the website

---

## 🔔 PART 3: SETTING ALERTS

### Goal: Get Alerts When Spending Too Much Time

### Step 1: Open Alerts Section
1. Click extension icon
2. Find "**Alerts**" section in the popup
3. You see:
   ```
   ☐ Enable Alerts
   Default Alert (minutes): [60] Save
   ```

---

### Step 2: Set Your Limit
**Example: Limit each website to 30 minutes/day**

1. In the input field, change `60` to `30`
2. Click **"Save"** button
3. Toggle **"Enable Alerts"** to ☑ (checked)
4. Done!

Now the extension will:
- Count your time on each website
- When you reach 30 minutes on ANY site
- Show a **notification alert**
- Tell you how much time you've spent

---

### Step 3: Test It
1. Set limit to **1 minute** (for testing)
2. Visit any website
3. Wait 1 minute
4. You should see a **notification popup**:
   ```
   "You've spent 1 minutes on youtube.com today!"
   ```
5. Click X to close notification
6. Change limit back to 60 (or your preferred time)

---

## ⚙️ PART 4: ADVANCED SETTINGS

### Open Settings
1. Click extension icon
2. Click **⚙️ (gear icon)** in top-right corner
3. A modal window appears with options

---

### Setting Options Explained

#### Option 1: Alert Sound Volume
```
Alert Sound Volume: [====80%====]
```
- Slide left = Quieter
- Slide right = Louder
- Click "Save Settings"

#### Option 2: Enable Tracking
```
☑ Enable Tracking
```
- **Checked (☑)** = Extension is tracking (default)
- **Unchecked (☐)** = Extension paused, no tracking
- Use to pause temporarily

#### Option 3: Exclude Domains
```
Exclude Domains:
┌────────────────────────────────┐
│ twitter.com                    │
│ instagram.com                  │
│ tiktok.com                     │
└────────────────────────────────┘
```

**What it does:** Sites listed here won't be tracked

**How to use:**
1. Type a website domain (e.g., `twitter.com`)
2. Press Enter to add new line
3. Type another site
4. Continue for all sites you want to ignore
5. Click "Save Settings"

**Example:**
```
For work focus, exclude social sites:
facebook.com
twitter.com
instagram.com
tiktok.com
reddit.com
```

---

## 📊 PART 5: VIEWING & EXPORTING DATA

### View History
1. Click extension icon
2. Scroll down to **"History (Last 24h)"** section
3. See recent activities:
   ```
   facebook.com - 10:00    5m
   youtube.com - 09:00    12m
   github.com - 08:30     45m
   ```
4. Shows: Site name, time of day, duration

---

### Export Your Data
**To backup or analyze your data:**

1. Click extension icon
2. Scroll to bottom
3. Click **"Export Data"** button (gray)
4. A JSON file downloads automatically
5. File name: `time-tracker-2026-02-07.json`
6. Check your Downloads folder

**What to do with the file:**
- 💾 Save as backup
- 📊 Open in Excel to create charts
- 📈 Analyze your browsing patterns
- 📧 Send to yourself for records

---

### Clear All Data
⚠️ **Warning: This cannot be undone!**

**Only do this if you're sure:**
1. Click extension icon
2. Click **"Clear All Data"** button (red)
3. Confirm deletion in popup
4. All data deleted permanently
5. Tracking starts fresh

**Better option:** Export first, then clear!

---

## 💡 PART 6: COMMON WORKFLOWS

### Daily Workflow
```
Morning:
① Click extension icon
② Check "Top 10 Today" (empty, fresh start)
③ Start working

Throughout day:
④ Check periodically
⑤ Notice your top sites
⑥ Adjust behavior if needed

Evening:
⑦ Review your stats
⑧ Export to save weekly data
⑨ Clear if starting fresh week
```

---

### Productivity Workflow
```
Goal: Stop procrastination on social media

① Settings ⚙️
② Add to Exclude Domains:
   - facebook.com
   - twitter.com
   - instagram.com
   - reddit.com
   
③ Set alert to 20 minutes
④ Enable alerts
⑤ Work normally

Result:
- Work sites tracked (GitHub, Gmail, etc.)
- Social media tracked separately
- Alerts remind you to refocus
```

---

### Analysis Workflow
```
Every Sunday:
① Click extension icon
② Check your top 10 sites for the week
③ Click "Export Data"
④ Save with date: time-tracker-2026-02-07.json
⑤ Open the previous week's export
⑥ Compare patterns
⑦ Plan next week improvements
```

---

## ❓ PART 7: TROUBLESHOOTING

### Problem 1: Icon Not Appearing
**Solution:**
1. Go to chrome://extensions/
2. Look for "Website Time Tracker"
3. Make sure it's enabled (toggle is ON)
4. Refresh Chrome
5. Check toolbar again

---

### Problem 2: No Tracking Data
**Solution:**
1. Make sure "Enable Tracking" is ON in Settings
2. Check if website is in "Exclude Domains"
3. Try visiting a website and waiting 30 seconds
4. Click icon again
5. Should appear in "Top 10 Today"

---

### Problem 3: Alerts Not Showing
**Solution:**
1. Check "Enable Alerts" is ☑ (checked)
2. Visit a website
3. Wait for your threshold time
4. Check Chrome notification settings (system level)

---

### Problem 4: Time Seems Wrong
**Solution:**
1. Verify the website isn't excluded
2. Check your alert threshold (might be very high)
3. Data resets daily at midnight UTC
4. Private/Incognito windows don't track (by design)

---

### Problem 5: Data Disappeared
**Likely cause:** You clicked "Clear All Data"

**Prevention for next time:**
- Always export before clearing
- Keep weekly backups

---

## 🎓 TIPS & TRICKS

### Tip 1: Quick Status Check
```
Busy with work? 
→ Click icon quickly
→ See if you're on track
→ Takes 2 seconds
```

### Tip 2: Use Favicons to Recognize Sites
```
At a glance see which sites eat time:
🎥 Video sites
📘 Social media
🐙 Dev sites

Color-coded mental notes!
```

### Tip 3: Set Tight Limits on Weak Points
```
Can't resist YouTube?
→ Set limit to 15 minutes
→ Get alerted early
→ Break the habit
```

### Tip 4: Review History for Patterns
```
See you visit Facebook at:
10:00, 14:00, 18:00, 22:00

Pattern = Every 4 hours!
Recognize the habit.
```

### Tip 5: Share Data for Accountability
```
Export your data
Share with friend/coach
Show your progress week-to-week
Get external motivation
```

---

## ✅ YOU'RE ALL SET!

You now know how to:
- ✅ Install the extension
- ✅ View your stats
- ✅ Set alerts
- ✅ Use settings
- ✅ Export data
- ✅ Troubleshoot issues
- ✅ Build better habits

**Start tracking your time today!** ⏱️

---

## 📞 Quick Reference Card

```
NEED TO...              DO THIS
─────────────────────────────────────
View stats              Click icon in toolbar
Set time limit          Alerts → Enter mins → Save
Exclude a site          Settings ⚙️ → List site
Pause tracking          Settings ⚙️ → Disable
Check history           Scroll in popup
Backup data             Export Data button
Wipe everything         Clear All Data (careful!)
Adjust volume           Settings ⚙️ → Volume slider
Test alerts             Set to 1 min → Browse → Wait
See current website     Top of popup shows it
```

---

**Questions? Check README.md for more details!** 📖
