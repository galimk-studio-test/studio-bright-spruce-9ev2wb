const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** Synchronize native color rendering with the active theme. @returns {void} */
function applyTheme() {
  const theme = root.dataset.theme;
  root.style.colorScheme = theme === 'dark' || (theme !== 'light' && preference.matches) ? 'dark' : 'light';
}
applyTheme();
preference.addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
