// Track current tab and timing
let currentTab = null;
let currentHost = null;
let sessionStartTime = null;
let alertThresholds = {}; // Store alert thresholds per domain

// Initialize storage defaults and start tracking
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get('settings', (result) => {
    if (!result.settings) {
      chrome.storage.local.set({
        settings: {
          defaultAlert: 60, // minutes
          enabled: true
        },
        timeData: {},
        history: [],
        favicons: {} // Store favicons for each domain
      });
    }
  });
  console.log('Website Time Tracker installed and tracking started');
  startTracking();
  // Schedule daily history reset alarm on install
  scheduleDailyResetAlarm();
});

// Start extension and initialize tracking
startTracking();
// Ensure daily reset alarm is scheduled on service worker startup
scheduleDailyResetAlarm();

function startTracking() {
  // Get current active tab on startup
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length > 0) {
      saveCurrentSessionAndSwitchTab(tabs[0]);
      console.log('Tracking started for tab:', tabs[0].url);
    }
  });
}

// Helper function to get favicon for a domain
function getFaviconUrl(host) {
  // Use Google's favicon API for reliable favicon retrieval
  return `https://www.google.com/s2/favicons?sz=64&domain=${host}`;
}

// Helper function to cache favicon
function cacheFavicon(host, faviconUrl) {
  chrome.storage.local.get('favicons', (result) => {
    const favicons = (result && result.favicons) || {};
    favicons[host] = faviconUrl;
    chrome.storage.local.set({ favicons });
  });
}

// Auto-save session every 30 seconds to ensure data is persisted
setInterval(() => {
  if (currentHost && sessionStartTime) {
    const timeSpent = Math.floor((Date.now() - sessionStartTime) / 1000);
    if (timeSpent > 1) {
      // Update session start time so we don't double-count
      sessionStartTime = Date.now();
      addTimeToSite(currentHost, Date.now() - (timeSpent * 1000));
      console.log(`Auto-saved: ${currentHost} - ${timeSpent}s`);
    }
  }
}, 30000);

// Track when user switches tabs
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab) {
      saveCurrentSessionAndSwitchTab(tab);
    }
  });
});

// Track when tab URL changes
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.active) {
    saveCurrentSessionAndSwitchTab(tab);
  }
});

// Track when window changes
chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    // User switched away from Chrome, save session
    if (currentTab) {
      addTimeToSite(currentHost, sessionStartTime);
      currentTab = null;
      currentHost = null;
      sessionStartTime = null;
    }
  } else {
    // User switched back to Chrome
    chrome.tabs.query({ active: true, windowId: windowId }, (tabs) => {
      if (tabs.length > 0) {
        saveCurrentSessionAndSwitchTab(tabs[0]);
      }
    });
  }
});

function saveCurrentSessionAndSwitchTab(tab) {
  // Save time for previous tab if it exists
  if (currentTab && sessionStartTime) {
    addTimeToSite(currentHost, sessionStartTime);
  }

  // Set up new tab
  try {
    const url = new URL(tab.url);
    currentHost = url.hostname;
    currentTab = tab.id;
    sessionStartTime = Date.now();

    // Cache favicon for this domain
    const faviconUrl = getFaviconUrl(currentHost);
    cacheFavicon(currentHost, faviconUrl);

    // Check if alert threshold is exceeded
    checkAndAlertThreshold(currentHost);
  } catch (e) {
    console.log('Invalid URL:', tab.url);
  }
}

function addTimeToSite(host, startTime) {
  const timeSpent = Math.floor((Date.now() - startTime) / 1000); // seconds
  
  if (timeSpent < 1) return; // Don't log if less than 1 second

  chrome.storage.local.get(['timeData', 'history'], (result) => {
    try {
      const timeData = (result && result.timeData) || {};
      const history = (result && result.history) || [];

      // Get today's date
      const today = new Date().toISOString().split('T')[0];

      // Update time data
      if (!timeData[host]) {
        timeData[host] = {};
      }
      if (!timeData[host][today]) {
        timeData[host][today] = 0;
      }
      timeData[host][today] += timeSpent;

      // Add to history
      history.push({
        host: host,
        date: new Date().toISOString(),
        duration: timeSpent,
        totalToday: timeData[host][today]
      });

      // Keep only last 30 days of history
      const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
      const filteredHistory = history.filter(entry => new Date(entry.date) > thirtyDaysAgo);

      chrome.storage.local.set({
        timeData: timeData,
        history: filteredHistory
      }, () => {
        console.log(`Saved: ${host} +${timeSpent}s (Total today: ${timeData[host][today]}s)`);
      });
    } catch (error) {
      console.error('Error adding time to site:', error);
    }
  });
}

function checkAndAlertThreshold(host) {
  chrome.storage.local.get(['settings', 'timeData'], (result) => {
    const settings = result.settings || { defaultAlert: 60, enabled: true };
    const timeData = result.timeData || {};
    
    if (!settings.enabled) return;

    const today = new Date().toISOString().split('T')[0];
    const todayTime = (timeData[host] && timeData[host][today]) ? timeData[host][today] / 60 : 0; // convert to minutes

    // Get custom threshold or use default
    const threshold = alertThresholds[host] || settings.defaultAlert;

    // Alert if already exceeded threshold
    if (todayTime > threshold && todayTime < threshold + 1) {
      showNotification(
        host,
        `You've spent ${Math.round(todayTime)} minutes on ${host} today!`,
        `Time limit alert: ${threshold} minutes exceeded`
      );
    }
  });
}

function showNotification(host, title, message) {
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'images/image.png',
    title: title,
    message: message,
    priority: 2
  });

  // Auto-close notification after 10 seconds
  setTimeout(() => {
    chrome.notifications.clear(host);
  }, 10000);
}

// Schedule a chrome alarm to run every 24 hours to clear history
function scheduleDailyResetAlarm() {
  try {
    // Clear any existing alarm first
    chrome.alarms.clear('dailyReset', () => {
      // Create a new recurring alarm that fires every 24 hours (1440 minutes)
      chrome.alarms.create('dailyReset', { periodInMinutes: 1440 });
      console.log('Scheduled dailyReset alarm to fire every 24 hours');
    });
  } catch (e) {
    console.error('Failed to schedule daily reset alarm:', e);
  }
}

// Handle alarm events
chrome.alarms.onAlarm.addListener((alarm) => {
  if (!alarm || alarm.name !== 'dailyReset') return;

  try {
    // Clear history at the start of the day (UTC)
    chrome.storage.local.get(['history'], (result) => {
      chrome.storage.local.set({ history: [] }, () => {
        console.log('Daily history cleared by dailyReset alarm at', new Date().toISOString());
      });
    });
  } catch (err) {
    console.error('Error during daily history reset:', err);
  }
});

// Set custom alert threshold for a domain
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  try {
    if (request.action === 'setThreshold') {
      alertThresholds[request.host] = request.minutes;
      chrome.storage.local.get('settings', (result) => {
        const settings = (result && result.settings) || {};
        if (!settings.domainThresholds) {
          settings.domainThresholds = {};
        }
        settings.domainThresholds[request.host] = request.minutes;
        chrome.storage.local.set({ settings }, () => {
          sendResponse({ success: true });
        });
      });
      return true;
    }

    if (request.action === 'getStats') {
      chrome.storage.local.get(['timeData', 'history', 'settings', 'favicons'], (result) => {
        if (chrome.runtime.lastError) {
          console.error('Storage error:', chrome.runtime.lastError);
          sendResponse({
            timeData: {},
            history: [],
            settings: { defaultAlert: 60, enabled: true },
            favicons: {}
          });
          return;
        }
        sendResponse({
          timeData: (result && result.timeData) || {},
          history: (result && result.history) || [],
          settings: (result && result.settings) || { defaultAlert: 60, enabled: true },
          favicons: (result && result.favicons) || {}
        });
      });
      return true;
    }

    if (request.action === 'clearData') {
      chrome.storage.local.set({
        timeData: {},
        history: [],
        favicons: {}
      }, () => {
        sendResponse({ success: true });
      });
      return true;
    }

    if (request.action === 'updateSettings') {
      chrome.storage.local.get('settings', (result) => {
        const settings = (result && result.settings) || {};
        Object.assign(settings, request.settings);
        chrome.storage.local.set({ settings }, () => {
          sendResponse({ success: true });
        });
      });
      return true;
    }
  } catch (error) {
    console.error('Message handler error:', error);
    try {
      sendResponse({ error: error.message });
    } catch (e) {
      console.error('Failed to send error response:', e);
    }
  }
});
