
(() => {
  const $ = (selector) => document.querySelector(selector);

  const toast = $('#toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(
      () => toast.classList.remove('show'), 3200
    );
  }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = $('.menu-toggle');
  const nav = $('.nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      });
    });
  }

  fetch('apps.json', { cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error('apps.json not found');
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data.apps)) {
        throw new Error('Invalid apps.json');
      }

      data.apps.forEach(app => {
        const button = document.querySelector(
          `[data-app-download="${CSS.escape(app.id)}"]`
        );

        const hint = document.getElementById(
          `${app.id}-hint`
        );

        if (button) {
          button.href = app.apk;
          button.classList.remove('download-disabled');
          button.removeAttribute('aria-disabled');
        }

        if (hint) {
          hint.textContent = app.apk
            ? 'Download the published APK.'
            : 'APK link not configured.';
        }

        if (app.id === 'bankpath') {
          const version = $('#bankpath-version');
          if (version) {
            version.textContent = `Version ${app.version || '1.0.0'}`;
          }
        }
      });
    })
    .catch(error => {
      console.error(error);
      showToast('Could not load apps.json. Check repository root.');
    });

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-app-download]');

    if (link && link.classList.contains('download-disabled')) {
      event.preventDefault();
      showToast('APK download is not configured.');
    }
  });
})();
