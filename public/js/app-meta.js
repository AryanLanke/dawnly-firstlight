// Reads the app-version / app-size meta tags (written by
// scripts/sync-apk.mjs) and fills every place the page shows them.
// The download button itself is a plain link to GitHub Releases, so nothing here touches its href.
export function applyAppMeta() {
  const version = document.querySelector('meta[name="app-version"]');
  const size = document.querySelector('meta[name="app-size"]');
  if (!version) return;

  document.querySelectorAll('[data-app-version]').forEach(function (el) {
    el.textContent = version.content;
  });
  document.querySelectorAll('[data-app-size]').forEach(function (el) {
    el.textContent = size ? size.content : '';
  });
}
