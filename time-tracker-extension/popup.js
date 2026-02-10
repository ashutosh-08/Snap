// Get current active tab info
function updateCurrentStats() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length > 0) {
      const url = new URL(tabs[0].url);
      const host = url.hostname;
      document.getElementById('currentHost').textContent = host;

      // Get favicon for current host
      const faviconUrl = `https://www.google.com/s2/favicons?sz=64&domain=${host}`;
      const faviconImg = document.getElementById('currentFavicon');
      faviconImg.src = faviconUrl;
      faviconImg.addEventListener('error', function() {
        this.style.display = 'none';
      });

      // Get time for current host today
      chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
        if (chrome.runtime.lastError) {
          console.error('Message error:', chrome.runtime.lastError);
          return;
        }
        if (!response) {
          console.warn('No response from background');
          document.getElementById('currentTime').textContent = '0m';
          return;
        }
        const today = new Date().toISOString().split('T')[0];
        const timeData = (response && response.timeData) || {};
        const todayTime = (timeData[host] && timeData[host][today]) ? Math.floor(timeData[host][today] / 60) : 0;
        document.getElementById('currentTime').textContent = `${todayTime}m`;
      });
    }
  });
}

// Update stats every 10 seconds
setInterval(updateCurrentStats, 10000);
updateCurrentStats();

// Display top sites
function displayTopSites() {
  chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
    if (chrome.runtime.lastError) {
      console.error('Message error:', chrome.runtime.lastError);
      return;
    }
    if (!response) {
      console.warn('No response from background');
      const container = document.getElementById('topSites');
      if (container) container.innerHTML = '<p class="placeholder">Loading...</p>';
      return;
    }
    const timeData = (response && response.timeData) || {};
    const favicons = (response && response.favicons) || {};
    const today = new Date().toISOString().split('T')[0];

    // Get today's data
    const todayData = {};
    Object.keys(timeData).forEach(host => {
      if (timeData[host][today]) {
        todayData[host] = timeData[host][today];
      }
    });

    // Sort by time spent
    const sorted = Object.entries(todayData)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    const container = document.getElementById('topSites');
    if (sorted.length === 0) {
      container.innerHTML = '<p class="placeholder">No data yet. Start browsing!</p>';
      return;
    }

    const htmlItems = sorted.map(([host, seconds]) => {
      const minutes = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      const timeStr = minutes > 0 ? `${minutes}m ${secs}s` : `${secs}s`;
      
      // Get favicon for this host
      const faviconUrl = favicons[host] || `https://www.google.com/s2/favicons?sz=64&domain=${host}`;
      
      return `
        <div class="site-item">
          <img src="${faviconUrl}" alt="${host}" class="site-favicon" data-host="${host}">
          <span class="site-name">${host}</span>
          <span class="site-time">${timeStr}</span>
        </div>
      `;
    }).join('');
    
    container.innerHTML = htmlItems;
    
    // Add error handlers to all favicons
    container.querySelectorAll('.site-favicon').forEach(img => {
      img.addEventListener('error', function() {
        this.src = 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22><rect fill=%22%23ddd%22 width=%2264%22 height=%2264%22/><text x=%2232%22 y=%2240%22 text-anchor=%22middle%22 font-size=%2232%22 font-family=%22Arial%22>?</text></svg>';
      });
    });
  });
}

// Display history for last 24 hours
function displayHistory() {
  chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
    if (chrome.runtime.lastError) {
      console.error('Message error:', chrome.runtime.lastError);
      return;
    }
    if (!response) {
      console.warn('No response from background');
      const container = document.getElementById('history');
      if (container) container.innerHTML = '<p class="placeholder">Loading...</p>';
      return;
    }
    const history = (response && response.history) || [];
    
    // Get last 24 hours
    const now = Date.now();
    const last24h = history.filter(entry => {
      return (now - new Date(entry.date).getTime()) < (24 * 60 * 60 * 1000);
    });

    // Group by site and hour
    const grouped = {};
    last24h.forEach(entry => {
      const time = new Date(entry.date);
      const hour = time.getHours().toString().padStart(2, '0') + ':00';
      const key = `${entry.host} - ${hour}`;
      if (!grouped[key]) grouped[key] = 0;
      grouped[key] += entry.duration;
    });

    const container = document.getElementById('history');
    if (Object.keys(grouped).length === 0) {
      container.innerHTML = '<p class="placeholder">No history yet.</p>';
      return;
    }

    container.innerHTML = Object.entries(grouped)
      .slice(-10)
      .reverse()
      .map(([key, seconds]) => {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `
          <div class="history-item">
            <span>${key}</span>
            <span class="history-time">${minutes}m ${secs}s</span>
          </div>
        `;
      }).join('');
  });
}

// Load and display settings
function loadSettings() {
  chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
    const settings = response.settings || { defaultAlert: 60, enabled: true };
    document.getElementById('enableAlerts').checked = settings.enabled !== false;
    document.getElementById('defaultThreshold').value = settings.defaultAlert || 60;
  });
}

// Save default threshold
document.getElementById('saveThreshold').addEventListener('click', () => {
  const minutes = parseInt(document.getElementById('defaultThreshold').value);
  chrome.runtime.sendMessage(
    {
      action: 'updateSettings',
      settings: { defaultAlert: minutes }
    },
    () => {
      showToast('Threshold saved!');
    }
  );
});

// Toggle alerts
document.getElementById('enableAlerts').addEventListener('change', (e) => {
  chrome.runtime.sendMessage(
    {
      action: 'updateSettings',
      settings: { enabled: e.target.checked }
    }
  );
});

// Clear all data
document.getElementById('clearBtn').addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all tracking data? This cannot be undone.')) {
    chrome.runtime.sendMessage({ action: 'clearData' }, () => {
      displayTopSites();
      displayHistory();
      updateCurrentStats();
      showToast('All data cleared!');
    });
  }
});

// Export data as JSON
document.getElementById('exportBtn').addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
    const dataStr = JSON.stringify(response, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `time-tracker-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  });
});

// Settings modal
document.getElementById('settingsBtn').addEventListener('click', () => {
  document.getElementById('settingsModal').classList.remove('hidden');
});

document.getElementById('closeModal').addEventListener('click', () => {
  document.getElementById('settingsModal').classList.add('hidden');
});

document.getElementById('saveSetting').addEventListener('click', () => {
  const trackingEnabled = document.getElementById('trackingEnabled').checked;
  const excludeDomains = document.getElementById('excludeDomains').value
    .split('\n')
    .map(d => d.trim())
    .filter(d => d);

  chrome.runtime.sendMessage(
    {
      action: 'updateSettings',
      settings: {
        trackingEnabled,
        excludeDomains
      }
    },
    () => {
      showToast('Settings saved!');
      document.getElementById('settingsModal').classList.add('hidden');
    }
  );
});

// Toast notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #28a745;
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    z-index: 2000;
    animation: slideIn 0.3s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Initial load
loadSettings();
displayTopSites();
displayHistory();

// Auto-refresh every 10 seconds for real-time updates
const refreshInterval = setInterval(() => {
  updateCurrentStats();
  displayTopSites();
  displayHistory();
}, 10000);

// Clean up interval when popup closes
window.addEventListener('beforeunload', () => {
  clearInterval(refreshInterval);
});

// Refresh immediately when popup opens (in case it was closed)
window.addEventListener('focus', () => {
  console.log('Popup focused, refreshing data');
  updateCurrentStats();
  displayTopSites();
  displayHistory();
});

// Also refresh on page visibility change
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    console.log('Popup became visible, refreshing data');
    updateCurrentStats();
    displayTopSites();
    displayHistory();
  }
});
