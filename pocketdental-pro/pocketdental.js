(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.pdp-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    }));
  }

  const progress = document.getElementById('pdp-progress-bar');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const revealItems = document.querySelectorAll('.pdp-reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const trialForm = document.getElementById('pdp-trial-form');
  if (trialForm) {
    trialForm.addEventListener('submit', event => {
      event.preventDefault();
      const status = document.getElementById('pdp-trial-status');
      if (!trialForm.reportValidity()) return;
      const data = new FormData(trialForm);
      const subject = 'PocketDental Pro — 3-month free trial request';
      const lines = [
        'Hello SvanamSOFTS,',
        '',
        'I would like to request the three-month free PocketDental Pro trial.',
        '',
        'Dentist: ' + data.get('dentist_name'),
        'Clinic: ' + data.get('clinic_name'),
        'Active email to verify and use for account setup: ' + data.get('email'),
        'Mobile: ' + data.get('phone'),
        'City / town: ' + data.get('city'),
        'Message: ' + (data.get('message') || 'Not provided'),
        '',
        'I confirm that I can access the email address above and agree to be contacted about this trial request.',
        '',
        'Please verify my email and send the secure clinic-owner invitation and account setup instructions.'
      ];
      const mailto = 'mailto:svanamsofts@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = 'Opening your email app. Please send the prepared message from the active email address you want us to verify and use for your PocketDental Pro account.';
      window.location.href = mailto;
    });
  }
})();