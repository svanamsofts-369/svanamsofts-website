const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  }));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();


// Accessible dropdown navigation: hover/focus on desktop, tap on touch screens.
document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
  const trigger = dropdown.querySelector('.nav-dropdown-trigger');
  if (!trigger) return;
  trigger.addEventListener('click', event => {
    event.preventDefault();
    const willOpen = !dropdown.classList.contains('is-open');
    document.querySelectorAll('.nav-dropdown.is-open').forEach(openItem => {
      if (openItem !== dropdown) {
        openItem.classList.remove('is-open');
        openItem.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      }
    });
    dropdown.classList.toggle('is-open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));
  });
  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      dropdown.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    }
  });
});
document.addEventListener('click', event => {
  if (event.target.closest('.nav-dropdown')) return;
  document.querySelectorAll('.nav-dropdown.is-open').forEach(dropdown => {
    dropdown.classList.remove('is-open');
    dropdown.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  });
});


// Disciplined AI Alarm download analytics. Count link activations, not completed transfers.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  let destination;
  try { destination = new URL(link.href, window.location.href); } catch { return; }
  if (destination.hostname !== 'github.com' ||
      destination.pathname !== '/svanamsofts-369/Disciplined-AI-Alarm-Downloads/releases/download/v1.0.3/app-release.apk') return;

  event.preventDefault();
  const source = window.location.pathname === '/downloads.html' ? 'downloads' :
    window.location.pathname === '/disciplined-ai-alarm.html' ? 'product' : 'home';
  const target = destination.href;
  const continueToDownload = () => { window.location.assign(target); };

  fetch('/api/download-event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ app: 'disciplined-ai-alarm', version: '1.0.3', source }),
    keepalive: true
  }).catch(() => {}).finally(continueToDownload);
});
