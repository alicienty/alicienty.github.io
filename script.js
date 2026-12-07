// Выбор сохраняется между посещениями, если браузер разрешает localStorage.
const toggle = document.querySelector('.theme-toggle');
const root = document.documentElement;
const storageKey = 'portfolio-theme';

function applyTheme(theme) {
  const dark = theme === 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
}

let savedTheme;
try {
  savedTheme = localStorage.getItem(storageKey);
} catch {
  // При запрете хранения переключатель продолжает работать.
}
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
toggle.hidden = false;

toggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // Тема останется активной до перезагрузки страницы.
  }
});
