// Same keys as components/ThemeToggle.jsx and the boot script in app/layout.jsx.
export function isDark() {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
}

export function setDark(on) {
  const r = document.documentElement;
  r.classList.toggle('dark', on);
  r.dataset.theme = on ? 'dark' : 'light';
  try { localStorage.theme = on ? 'dark' : 'light'; } catch {}
  window.dispatchEvent(new CustomEvent('themechange', { detail: on }));
}

export function toggleDark() {
  setDark(!isDark());
}
