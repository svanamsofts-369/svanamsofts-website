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

  // Interactive FDI dental arch: illustrative navigation only, not a diagnostic chart.
  const dentalTeeth = document.querySelectorAll('.pdp-dental-tooth');
  const selectedNumber = document.getElementById('pdp-selected-number');
  const selectedName = document.getElementById('pdp-selected-name');
  const selectedDescription = document.getElementById('pdp-selected-description');
  dentalTeeth.forEach(tooth => tooth.addEventListener('click', () => {
    dentalTeeth.forEach(item => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-pressed', 'false');
    });
    tooth.classList.add('is-selected');
    tooth.setAttribute('aria-pressed', 'true');
    if (selectedNumber) selectedNumber.textContent = tooth.dataset.tooth;
    if (selectedName) selectedName.textContent = tooth.dataset.label || ('FDI tooth ' + tooth.dataset.tooth);
    if (selectedDescription) selectedDescription.textContent = 'You selected FDI ' + tooth.dataset.tooth + ' — ' + (tooth.dataset.label || 'tooth reference') + '. In PocketDental Pro, tooth and surface selections are recorded within the patient clinical examination workflow.';
  }));

  // Gentle pointer parallax for desktop; disabled for touch and reduced-motion users.
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (finePointer && !reduceMotion) {
    const heroVisual = document.querySelector('.pdp-hero-visual');
    if (heroVisual) {
      heroVisual.addEventListener('pointermove', event => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        heroVisual.style.setProperty('--scene-x', (x * 8).toFixed(2) + 'deg');
        heroVisual.style.setProperty('--scene-y', (y * -6).toFixed(2) + 'deg');
      });
      heroVisual.addEventListener('pointerleave', () => {
        heroVisual.style.setProperty('--scene-x', '0deg');
        heroVisual.style.setProperty('--scene-y', '0deg');
      });
    }
    document.querySelectorAll('.pdp-screen-slot').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = 'perspective(1100px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg) translateY(-3px)';
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  // Highlight the current section in the colourful sticky navigation.
  if ('IntersectionObserver' in window) {
    const navLinks = Array.from(document.querySelectorAll('.pdp-nav a[href^="#"]'));
    const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if (sections.length) {
      const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id));
        });
      }, { rootMargin: '-28% 0px -62% 0px' });
      sections.forEach(section => navObserver.observe(section));
    }
  }
})();
