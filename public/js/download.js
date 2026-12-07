import { recordDownload } from './download-api.js';

// Runs inside the "Yes, download it" click, so the browser treats the navigation as user-initiated.
// The APK lives on GitHub Releases, not on this domain, so neither browsers nor link scanners
// ever see this site as a file host.
function startDownload() {
  recordDownload();

  const btn = document.getElementById('download-btn');
  if (btn) window.open(btn.href, '_blank', 'noopener');
}

function closeDownloadDialog() {
  const dialog = document.getElementById('download-dialog');
  if (dialog && dialog.open) dialog.close();
}

function triggerDownload(e) {
  e.preventDefault();

  const dialog = document.getElementById('download-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
    return;
  }

  if (window.confirm('Android will warn you because this is an APK. Rumor has it we can be trusted — go ahead?')) {
    startDownload();
  }
}

export function initDownload() {
  const button = document.getElementById('download-btn');
  const dialog = document.getElementById('download-dialog');

  if (button) button.addEventListener('click', triggerDownload);

  const cancel = document.getElementById('download-cancel');
  const confirm = document.getElementById('download-confirm');
  if (cancel) cancel.addEventListener('click', closeDownloadDialog);
  if (confirm) {
    confirm.addEventListener('click', function () {
      closeDownloadDialog();
      startDownload();
    });
  }

  if (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeDownloadDialog();
    });
  }
}
