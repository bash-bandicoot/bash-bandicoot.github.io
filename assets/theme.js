(() => {
  const key = 'blog-theme';
  const page = document.documentElement;

  try {
    if (localStorage.getItem(key) === 'light') page.dataset.theme = 'light';
  } catch {
    // The default theme also works when storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('[data-theme-toggle]');
    if (!button) return;

    function updateLabel() {
      const action = page.dataset.theme === 'light'
        ? 'Switch to dark mode'
        : 'Switch to light mode';
      button.setAttribute('aria-label', action);
      button.title = action;
    }

    button.addEventListener('click', () => {
      const theme = page.dataset.theme === 'light' ? 'dark' : 'light';
      page.dataset.theme = theme;
      updateLabel();
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The current page can still switch themes.
      }
    });

    updateLabel();
    button.hidden = false;
  });
})();
