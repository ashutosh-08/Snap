// Dark mode toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// Load saved theme preference
function initializeTheme() {
  chrome.storage.local.get('theme', (result) => {
    const savedTheme = result.theme || 'light';
    
    if (savedTheme === 'dark') {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  });
}

function enableDarkMode() {
  body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
  themeToggle.title = 'Switch to light mode';
  chrome.storage.local.set({ theme: 'dark' });
}

function disableDarkMode() {
  body.classList.remove('dark-mode');
  themeToggle.textContent = '🌙';
  themeToggle.title = 'Switch to dark mode';
  chrome.storage.local.set({ theme: 'light' });
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
  if (body.classList.contains('dark-mode')) {
    disableDarkMode();
  } else {
    enableDarkMode();
  }
});

// Initialize on load
initializeTheme();
