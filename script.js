(() => {
  const $ = (selector) => document.querySelector(selector);
  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  $('#year').textContent = new Date().getFullYear();
  const menuButton = $('.menu-toggle');
  const nav = $('.nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));

  // App details are maintained in apps.json. APKs belong in the /apps folder.
  fetch('apps.json')
    .then(response => {
      if (!response.ok) throw new Error('Could not load apps.json');
      return response.json();
    })
    .then(data => {
      const bankpath = data.apps.find(app => app.id === 'bankpath');
      if (bankpath) {
        $('#bankpath-version').textContent = `Version ${bankpath.version || '—'}${bankpath.updated ? ' · Updated ' + bankpath.updated : ''}`;
        const button = $('[data-app-download="bankpath"]');
        button.href = bankpath.apk || 'apps/bankpath.apk';
        checkFile(button, $('#bankpath-hint'), bankpath.apk || 'apps/bankpath.apk');
      }
      data.apps.filter(app => app.id !== 'bankpath').forEach(app => {
        const button = document.querySelector(`[data-app-download="${CSS.escape(app.id)}"]`);
        const hint = document.getElementById(`${app.id}-hint`);
        if (button) {
          button.href = app.apk || `apps/${app.id}.apk`;
          checkFile(button, hint, app.apk || `apps/${app.id}.apk`);
        }
      });
    })
    .catch(() => showToast('App listing could not be loaded. Please check apps.json.'));

  function checkFile(button, hint, path) {
    // Static hosting has no directory API; a HEAD request checks whether the APK exists.
    fetch(path, { method: 'HEAD' }).then(response => {
      if (response.ok) {
        button.classList.remove('download-disabled');
        if (hint) hint.textContent = 'Ready to download.';
      } else {
        disableDownload(button, hint);
      }
    }).catch(() => disableDownload(button, hint));
  }
  function disableDownload(button, hint) {
    button.classList.add('download-disabled');
    if (hint) hint.textContent = 'APK not uploaded yet. Add the file to the apps folder.';
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-app-download]');
    if (link && link.classList.contains('download-disabled')) {
      event.preventDefault();
      showToast('This APK is not uploaded yet. Add it to the apps folder first.');
    }
  });
})();