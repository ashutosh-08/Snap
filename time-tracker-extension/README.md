# Website Time Tracker Extension

A Chrome extension to monitor and track time spent on different websites with history, alerts, and analytics.

## Features

✅ **Real-time Tracking** - Automatically tracks time spent on each website  
✅ **Daily Analytics** - View top websites by time spent today  
✅ **Smart Alerts** - Get notified when you exceed time thresholds per domain  
✅ **History** - Keep records of your browsing activity for 30 days  
✅ **Custom Thresholds** - Set different alert limits for different websites  
✅ **Data Export** - Export your tracking data as JSON for analysis  
✅ **Privacy Focused** - All data stored locally on your device  

## Installation

1. **Download/Clone the extension**
   ```
   git clone <repo-url>
   cd time-tracker-extension
   ```

2. **Load in Chrome**
   - Open `chrome://extensions/`
   - Enable "Developer mode" (top-right toggle)
   - Click "Load unpacked"
   - Select the `time-tracker-extension` folder
   - The extension icon will appear in your toolbar

## How to Use

### Popup Dashboard
Click the extension icon to open the dashboard showing:
- **Current Website** - Time spent on the active site today
- **Top 10 Today** - Websites ranked by time spent
- **Alerts Status** - Enable/disable alerts and set default threshold
- **Recent History** - Last 24 hours of activity

### Setting Alerts
1. Open the extension popup
2. Set your default alert threshold (in minutes)
3. Click "Save"
4. Custom thresholds can be added per domain (edit in settings)

### Settings Modal
Click the ⚙️ icon to access:
- **Enable/Disable Tracking** - Turn tracking on/off
- **Alert Volume** - Control notification volume
- **Exclude Domains** - List domains to skip tracking (one per line)

### Exporting Data
- Click "Export Data" button to download a JSON file with all tracking information
- Perfect for backup or analysis in other tools

## Data Storage

All data is stored locally using Chrome's `storage.local` API:
- Time tracking data per domain and date
- Full history entries (last 30 days)
- Custom settings and thresholds
- **No data is sent to external servers**

## Architecture

### Files Overview
- **manifest.json** - Extension configuration and permissions
- **background.js** - Core tracking logic, tab monitoring, alerts
- **popup.html** - UI structure
- **popup.css** - Styling and responsive design
- **popup.js** - UI interactions and data display

### How It Works

1. **Tab Monitoring** - Listens to tab switches via `chrome.tabs.onActivated`
2. **Time Calculation** - Measures session duration when switching tabs
3. **Storage** - Stores time data organized by domain and date
4. **Alerts** - Compares daily time against thresholds and shows notifications
5. **History** - Maintains a rolling 30-day history log

## Permissions Used

- **tabs** - To detect active tab and URL changes
- **storage** - To save tracking data and settings
- **alarms** - For scheduled alert checks
- **notifications** - To show alert notifications
- **\<all_urls\>** - To read URLs of all websites visited

## Customization

### Change Alert Sound
Edit the `showNotification()` function in `background.js` to add sound alerts.

### Modify Default Threshold
Update the `defaultAlert` value in the settings initialization (background.js line ~20).

### Add New Features
The extension uses message passing for communication between popup and background:
```javascript
chrome.runtime.sendMessage({ action: 'yourAction' }, (response) => {
  // Handle response
});
```

## Troubleshooting

**Extension not tracking?**
- Ensure "Enable Tracking" is checked in Settings
- Check if the domain is in the "Exclude Domains" list
- Refresh the extension in `chrome://extensions/`

**Alerts not showing?**
- Enable alerts in the popup
- Check Chrome notification settings
- Ensure you've set a threshold

**Data not persisting?**
- Check Chrome storage quota
- Clear browser cache and reload extension
- Try exporting data first to save locally

## Limitations

- Tracking pauses when you switch to a different application
- Very short visits (<1 second) are not recorded
- Works only in Chrome/Chromium browsers
- Data resets if you uninstall the extension (unless you've exported)

## Future Enhancements

- 📊 Weekly/monthly statistics
- 🎯 Goal setting and streak tracking
- 🔔 Sound alerts
- 📱 Mobile companion app
- ☁️ Cloud sync option
- 🌙 Dark mode
- ⏰ Break reminders

## License

MIT License - Feel free to modify and distribute

## Support

For issues, feature requests, or feedback, please create an issue in the repository.

---

**Happy tracking! Monitor your web usage and stay productive.** ⏱️
