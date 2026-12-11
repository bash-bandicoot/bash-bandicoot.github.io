(() => {
  const section = document.querySelector('[data-post-feedback][data-giscus="on"]');
  if (!section) return;

  const origin = 'https://giscus.app';
  const repo = 'bash-bandicoot/bash-bandicoot.github.io';
  const discussionIndex = `https://github.com/${repo}/discussions`;
  const fallback = section.querySelector('[data-discussion-link]');
  const count = section.querySelector('[data-like-count]');
  const frame = () => section.querySelector('iframe.giscus-frame');
  const theme = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

  function syncTheme() {
    frame()?.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, origin);
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== origin || event.source !== frame()?.contentWindow) return;
    const discussion = event.data?.giscus?.discussion;
    if (discussion?.repository?.nameWithOwner !== repo) return;

    const url = discussion.url;
    const prefix = `${discussionIndex}/`;
    if (typeof url !== 'string' || !url.startsWith(prefix) || !/^[1-9]\d*$/.test(url.slice(prefix.length))) return;
    if (fallback.href !== discussionIndex && fallback.href !== url) return;

    if (fallback.href === discussionIndex) {
      fallback.href = url;
      fallback.textContent = 'Open discussion on GitHub';
    }

    const likes = discussion.reactions?.THUMBS_UP?.count;
    if (!Number.isSafeInteger(likes) || likes < 0) return;

    count.textContent = `${likes.toLocaleString('en')} ${likes === 1 ? 'like' : 'likes'}`;
    count.hidden = false;
  });

  const script = document.createElement('script');
  script.src = `${origin}/client.js`;
  script.crossOrigin = 'anonymous';
  script.async = true;
  Object.assign(script.dataset, {
    repo,
    repoId: 'R_kgDOWGQvjg',
    category: 'General',
    categoryId: 'DIC_kwDOWGQvjs4DNPZc',
    mapping: 'pathname',
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '1',
    inputPosition: 'top',
    theme: theme(),
    lang: 'en',
    loading: 'lazy',
  });

  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  script.addEventListener('load', () => {
    frame()?.addEventListener('load', syncTheme);
    syncTheme();
  });
  section.append(script);
})();
