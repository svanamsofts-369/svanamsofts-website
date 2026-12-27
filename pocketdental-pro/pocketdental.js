(() => {
  // Register PDF export before any other page code can fail.
  const printComparisonOnly = () => {
    const root = document.documentElement;
    const button = document.getElementById('pdp-compare-print-button');
    try {
      if (!document.querySelector('.pdp-comparison .pdp-compare-table')) {
        throw new Error('Comparison table is unavailable on this page.');
      }
      root.classList.add('pdp-print-mode');
      window.addEventListener('afterprint', () => root.classList.remove('pdp-print-mode'), { once: true });
      window.print();
    } catch (error) {
      root.classList.remove('pdp-print-mode');
      if (button) button.textContent = 'PDF unavailable — use browser Print';
      console.error('PocketDental Pro comparison PDF export failed:', error);
    }
  };
  window.printComparisonOnly = printComparisonOnly;
  const bindComparisonPrint = () => {
    const button = document.getElementById('pdp-compare-print-button');
    if (button && !button.dataset.printBound) {
      button.dataset.printBound = 'true';
      button.addEventListener('click', event => {
        event.preventDefault();
        printComparisonOnly();
      });
    }
  };
  bindComparisonPrint();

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

  // Use full-resolution editorial photography instead of the soft, low-detail hero asset.
  const heroPhoto = document.querySelector('.pdp-hero-photo');
  const photoSources = {
    hero: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2200&q=92',
    clinic: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=90'
  };
  if (heroPhoto) {
    heroPhoto.loading = 'eager';
    heroPhoto.decoding = 'async';
    heroPhoto.fetchPriority = 'high';
    heroPhoto.src = photoSources.hero;
    heroPhoto.addEventListener('error', () => {
      heroPhoto.src = '/assets/pocketdental-pro/clinic-hero.webp';
    }, { once: true });
  }
  const scenePhoto = document.querySelector('.pdp-scene-photo img');
  if (scenePhoto) {
    scenePhoto.decoding = 'async';
    scenePhoto.src = photoSources.clinic;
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
        'Hello SvanamSOFTS,', '',
        'I would like to request the three-month free PocketDental Pro trial.', '',
        'Dentist: ' + data.get('dentist_name'),
        'Clinic: ' + data.get('clinic_name'),
        'Active email to verify and use for account setup: ' + data.get('email'),
        'Mobile: ' + data.get('phone'),
        'City / town: ' + data.get('city'),
        'Message: ' + (data.get('message') || 'Not provided'), '',
        'I confirm that I can access the email address above and agree to be contacted about this trial request.', '',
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

  // Selectable clinic roles make the three distinct work perspectives easier to explore.
  const roles = Array.from(document.querySelectorAll('.pdp-role'));
  roles.forEach((role, index) => {
    role.tabIndex = 0;
    role.setAttribute('role', 'button');
    role.setAttribute('aria-pressed', 'false');
    const activate = () => {
      roles.forEach(item => {
        item.classList.remove('is-active');
        item.setAttribute('aria-pressed', 'false');
      });
      role.classList.add('is-active');
      role.setAttribute('aria-pressed', 'true');
    };
    role.addEventListener('click', activate);
    role.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
    if (index === 0) role.classList.add('role-ready');
  });

  // Enlarged module preview: the user can inspect each illustrative interface panel.
  const previewSlots = Array.from(document.querySelectorAll('.pdp-screen-slot'));
  if (previewSlots.length) {
    const modal = document.createElement('div');
    modal.className = 'pdp-preview-modal';
    modal.innerHTML = '<div class="pdp-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="pdp-preview-title"><button class="pdp-preview-close" type="button" aria-label="Close preview">×</button><h2 class="pdp-preview-title" id="pdp-preview-title">Module preview</h2><div class="pdp-preview-content"></div><p class="pdp-preview-note">ILLUSTRATIVE PRODUCT PREVIEW · SAMPLE CONTENT ONLY</p></div>';
    document.body.appendChild(modal);
    const closeButton = modal.querySelector('.pdp-preview-close');
    const content = modal.querySelector('.pdp-preview-content');
    const title = modal.querySelector('.pdp-preview-title');
    let previousFocus = null;
    const closePreview = () => {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      if (previousFocus) previousFocus.focus();
    };
    const openPreview = slot => {
      previousFocus = slot;
      const row = slot.closest('.pdp-module-row');
      const heading = row && row.querySelector('.pdp-module-copy h3');
      title.textContent = heading ? heading.textContent.replace(/\s+/g, ' ').trim() : 'PocketDental Pro module preview';
      const clone = slot.cloneNode(true);
      clone.querySelectorAll('.pdp-preview-zoom').forEach(button => button.remove());
      clone.removeAttribute('tabindex');
      content.replaceChildren(clone);
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      closeButton.focus();
    };
    previewSlots.forEach(slot => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pdp-preview-zoom';
      button.textContent = 'View larger ↗';
      button.setAttribute('aria-label', 'View larger illustrative preview');
      slot.appendChild(button);
      slot.tabIndex = 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', (slot.getAttribute('aria-label') || 'Module') + '. Activate to enlarge preview.');
      button.addEventListener('click', event => {
        event.stopPropagation();
        openPreview(slot);
      });
      slot.addEventListener('click', event => {
        if (event.target.closest('.pdp-preview-zoom')) return;
        openPreview(slot);
      });
      slot.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openPreview(slot);
        }
      });
    });
    closeButton.addEventListener('click', closePreview);
    modal.addEventListener('click', event => {
      if (event.target === modal) closePreview();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) closePreview();
    });
  }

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
        heroVisual.style.setProperty('--scene-x', (x * 5).toFixed(2) + 'deg');
        heroVisual.style.setProperty('--scene-y', (y * -4).toFixed(2) + 'deg');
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
        card.style.transform = 'perspective(1100px) rotateX(' + (-y * 3).toFixed(2) + 'deg) rotateY(' + (x * 4).toFixed(2) + 'deg) translateY(-2px)';
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  // Highlight the current section in the navigation.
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

  // Separate WhatsApp enquiry route; the free-trial email form above remains unchanged.
  const whatsappForm = document.getElementById('pdp-whatsapp-form');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!whatsappForm.reportValidity()) return;
      const data = new FormData(whatsappForm);
      const lines = [
        'Hello SvanamSOFTS,',
        'I am enquiring about PocketDental Pro.',
        '',
        'Name: ' + data.get('name'),
        'Clinic: ' + (data.get('clinic') || 'Not provided'),
        'Mobile: ' + data.get('phone'),
        'City / town: ' + (data.get('city') || 'Not provided'),
        '',
        'Enquiry: ' + data.get('message')
      ];
      const url = 'https://wa.me/916360953674?text=' + encodeURIComponent(lines.join('\\n'));
      const status = document.getElementById('pdp-whatsapp-status');
      if (status) status.textContent = 'Opening WhatsApp. Review your message and press Send to contact our team.';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

})();