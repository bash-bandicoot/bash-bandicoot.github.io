(() => {
  "use strict";
  const configured = window.BLOG_CONFIG?.githubProfileUrl;
  if (!configured) return;
  try {
    const profile = new URL(configured);
    if (profile.protocol !== "https:" || profile.hostname !== "github.com" || profile.username || profile.password || profile.search || profile.hash || !/^\/[A-Za-z0-9-]+\/?$/.test(profile.pathname)) return;
    document.querySelectorAll("[data-profile-link]").forEach((link) => {
      link.href = profile.href;
      link.hidden = false;
    });
  } catch {
    // An unset or invalid profile leaves the optional link absent.
  }
})();
