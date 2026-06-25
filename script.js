/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Mobile menu ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (mobileMenu.classList.contains('open') && 
      !mobileMenu.contains(e.target) && 
      !hamburger.contains(e.target)) {
    closeMobile();
  }
});

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    closeMobile();
  }
});

/* ── Scroll reveal (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

/* ── Animated counters ── */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el       = entry.target;
    const target   = +el.dataset.target;
    const suffix   = target >= 100 ? '+' : '';
    const duration = 1800;
    const step     = target / (duration / 16);
    let current    = 0;

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString() + suffix;
      if (current < target) requestAnimationFrame(tick);
    };

    tick();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number')
  .forEach(el => counterObserver.observe(el));

/* ── Category filter ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards      = document.querySelectorAll('.video-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach((card, i) => {
      const show = filter === 'all' || card.dataset.category === filter;

      if (show) {
        card.style.display = '';
        card.style.animationDelay = (i * 0.05) + 's';
        card.style.animation = 'none';
        void card.offsetWidth; /* force reflow to restart animation */
        card.style.animation = 'fadeIn .4s ease both';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ── Video modal ── */
const overlay    = document.getElementById('modalOverlay');
const iframe     = document.getElementById('modalIframe');
const modalTitle = document.getElementById('modalTitle');
const closeBtn   = document.getElementById('modalClose');

function openModal(videoId, title) {
  iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0';
  modalTitle.textContent = title;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeModal() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  iframe.src = '';
  document.body.style.overflow = '';
}

cards.forEach(card => {
  // Mouse click
  card.addEventListener('click', () => {
    openModal(card.dataset.videoid, card.dataset.title);
  });

  // Keyboard accessibility: Enter or Space
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card.dataset.videoid, card.dataset.title);
    }
  });

  // Make cards focusable
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'View video: ' + card.dataset.title);
});

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── Subscriber form ── */
const subscriberForm = document.getElementById('subscriberForm');
const subscriberEmail = document.getElementById('subscriberEmail');
const subscriberMsg = document.getElementById('subscriberMsg');

if (subscriberForm) {
  subscriberForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = subscriberEmail.value.trim();

    if (!email) {
      subscriberMsg.textContent = 'Please enter a valid email.';
      subscriberMsg.style.color = '#ff6b6b';
      return;
    }

    subscriberMsg.textContent = 'Subscribing...';
    subscriberMsg.style.color = 'var(--text-muted)';

    try {
      // Send email to Google Sheets via Formspree or a custom backend
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: email,
          type: 'subscriber'
        })
      });

      if (response.ok) {
        subscriberMsg.textContent = '✓ Thanks for subscribing! Check your email for confirmation.';
        subscriberMsg.style.color = 'var(--accent)';
        subscriberEmail.value = '';
      } else {
        subscriberMsg.textContent = 'Something went wrong. Please try again.';
        subscriberMsg.style.color = '#ff6b6b';
      }
    } catch (error) {
      console.error('Subscription error:', error);
      subscriberMsg.textContent = 'Network error. Please try again.';
      subscriberMsg.style.color = '#ff6b6b';
    }
  });
}

/* ── Hero reveal on load ── */
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
  heroContent.classList.add('visible');
}

/* ── Performance: Lazy load images ── */
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  lazyImages.forEach(img => {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.src = entry.target.dataset.src;
          entry.target.removeAttribute('data-src');
          obs.unobserve(entry.target);
        }
      });
    });
    observer.observe(img);
  });
}

/* ── Contact form ── */
const contactForm = document.getElementById('contactForm');
const contactMsg = document.getElementById('contactMsg');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !phone || !message) {
      contactMsg.textContent = 'Please fill in all fields.';
      contactMsg.style.color = '#ff6b6b';
      return;
    }

    contactMsg.textContent = 'Sending your message...';
    contactMsg.style.color = 'var(--text-muted)';

    try {
      // Send to Formspree (replace YOUR_FORM_ID with your actual form ID)
      const response = await fetch('https://formspree.io/f/YOUR_CONTACT_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: name,
          email: email,
          phone: phone,
          message: message,
          type: 'contact'
        })
      });

      if (response.ok) {
        contactMsg.textContent = '✓ Message sent! We\'ll get back to you within 24 hours.';
        contactMsg.style.color = 'var(--accent)';
        contactForm.reset();
      } else {
        contactMsg.textContent = 'Something went wrong. Please try again.';
        contactMsg.style.color = '#ff6b6b';
      }
    } catch (error) {
      console.error('Contact form error:', error);
      contactMsg.textContent = 'Network error. Please try again.';
      contactMsg.style.color = '#ff6b6b';
    }
  });
}