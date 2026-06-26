document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('page-ready');

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  const applyTheme = (isDark) => {
    body.classList.toggle('dark-theme', isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? '☀️' : '🌙';
    }
  };

  const storedTheme = localStorage.getItem('travel-lanka-theme');
  if (storedTheme === 'dark') {
    applyTheme(true);
  } else {
    applyTheme(false);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = !body.classList.contains('dark-theme');
      applyTheme(isDark);
      localStorage.setItem('travel-lanka-theme', isDark ? 'dark' : 'light');
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  const summaryFields = {
    destination: document.querySelector('[data-summary="destination"]'),
    hotel: document.querySelector('[data-summary="hotel"]'),
    transport: document.querySelector('[data-summary="transport"]'),
    duration: document.querySelector('[data-summary="duration"]'),
    language: document.querySelector('[data-summary="language"]'),
    gender: document.querySelector('[data-summary="gender"]')
  };

  const packageForm = document.querySelector('[data-package-form]');
  if (packageForm && Object.values(summaryFields).some(Boolean)) {
    const updateSummary = () => {
      const destination = packageForm.querySelector('[name="destination"]')?.value || '';
      const hotel = packageForm.querySelector('[name="hotel"]')?.value || '';
      const transport = packageForm.querySelector('[name="transport"]')?.value || '';
      const duration = packageForm.querySelector('[name="duration"]')?.value || '';
      const language = packageForm.querySelector('[name="language"]')?.value || '';
      const gender = packageForm.querySelector('[name="gender"]')?.value || '';

      if (summaryFields.destination) summaryFields.destination.textContent = destination;
      if (summaryFields.hotel) summaryFields.hotel.textContent = hotel;
      if (summaryFields.transport) summaryFields.transport.textContent = transport;
      if (summaryFields.duration) summaryFields.duration.textContent = `${duration} days`;
      if (summaryFields.language) summaryFields.language.textContent = language;
      if (summaryFields.gender) summaryFields.gender.textContent = gender;
    };

    packageForm.querySelectorAll('select, input').forEach((field) => {
      field.addEventListener('change', updateSummary);
      field.addEventListener('input', updateSummary);
    });

    updateSummary();
  }

  const revealSelectors = [
    '.hero',
    '.page-hero',
    '.section',
    '.section-head',
    '.card',
    '.review-card',
    '.guide-card',
    '.offer-banner',
    '.about-card',
    '.about-points > div',
    '.stats-row div',
    '.site-header',
    '.site-footer',
    '.nav-links a',
    '.btn',
    '.theme-toggle',
    '.menu-toggle',
    'form',
    'input',
    'select',
    'textarea',
    '.form-result',
    'img'
  ];

  const revealItems = Array.from(document.querySelectorAll(revealSelectors.join(', ')));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
    revealObserver.observe(item);
  });

  const bookingForms = document.querySelectorAll('[data-booking-form]');
  bookingForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('[name="name"]')?.value || '';
      const email = form.querySelector('[name="email"]')?.value || '';
      const message = form.querySelector('[name="message"]')?.value || '';

      const result = document.createElement('p');
      result.className = 'form-result';
      result.textContent = `Thanks ${name || 'traveler'}! Your request has been received. We will contact you at ${email || 'your email'} soon.`;

      if (message) {
        result.textContent += ` Message received: ${message}`;
      }

      form.replaceWith(result);
    });
  });

  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const number = button.getAttribute('data-copy-number') || '';
      if (!number) return;

      try {
        await navigator.clipboard.writeText(number);
        const originalText = button.textContent;
        button.textContent = 'Copied';
        setTimeout(() => {
          button.textContent = originalText;
        }, 1200);
      } catch (error) {
        button.textContent = 'Try again';
      }
    });
  });
});
