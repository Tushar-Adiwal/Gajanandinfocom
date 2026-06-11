/**
 * GAJANAND INFOCOM — Premium IT Company Website
 * script.js — Main JavaScript
 */

'use strict';

/* ============================================================
   1. LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
});
document.body.style.overflow = 'hidden';

/* ============================================================
   2. SPA PAGE NAVIGATION
   ============================================================ */
const pageMap = {
  'home':     'page-home',
  'services': 'page-services',
  'about':    'page-about',
  'products': 'page-products',
  'cctv':     'page-cctv',
  'repair':   'page-repair',
  'contact':  'page-contact'
};

function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active-page'));

  // Show target page
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-trigger reveal animations for newly shown page
    target.querySelectorAll('[data-reveal]').forEach(el => {
      el.classList.remove('revealed');
    });
    setTimeout(() => {
      target.querySelectorAll('[data-reveal]').forEach((el, i) => {
        setTimeout(() => el.classList.add('revealed'), i * 80);
      });
    }, 50);

    // Re-run counters if about page is shown (stats are in about page now)
    if (pageId === 'page-about') {
      setTimeout(runCounters, 300);
    }

    // Re-init testimonials slider if repair page shown
    if (pageId === 'page-repair') {
      setTimeout(initTestimonialsSlider, 100);
    }
  }
}

function getPageFromHash(hash) {
  const id = hash.replace('#', '');
  return pageMap[id] || 'page-home';
}

// Handle nav link clicks
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link, .footer a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const id = href.replace('#', '');
      if (pageMap[id]) {
        e.preventDefault();
        history.pushState(null, '', href);
        showPage(pageMap[id]);
        updateActiveNavLink(href);

        // Close mobile menu
        hamburger.classList.remove('active');
        navLinksMenu.classList.remove('open');
        overlay.style.display = 'none';
      }
    });
  });

  // Also handle all internal anchor links (buttons like "Book Service", "Get Quote" etc.)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      const id = href.replace('#', '');
      if (pageMap[id]) {
        e.preventDefault();
        history.pushState(null, '', href);
        showPage(pageMap[id]);
        updateActiveNavLink(href);
      }
    });
  });
}

function updateActiveNavLink(href) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === href) {
      link.classList.add('active');
    }
  });
}

// Handle browser back/forward
window.addEventListener('popstate', () => {
  const pageId = getPageFromHash(window.location.hash);
  showPage(pageId);
  updateActiveNavLink(window.location.hash || '#home');
});

// Init on load
const initialPage = getPageFromHash(window.location.hash);
showPage(initialPage);
updateActiveNavLink(window.location.hash || '#home');

/* ============================================================
   3. NAVBAR — Scroll Effect
   ============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

/* ============================================================
   4. HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('navLinks');

// Create overlay for mobile menu
const overlay = document.createElement('div');
overlay.style.cssText = `
  position: fixed; inset: 0; background: rgba(0,0,0,0.5);
  z-index: 998; display: none; backdrop-filter: blur(4px);
`;
document.body.appendChild(overlay);

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksMenu.classList.toggle('open');
  overlay.style.display = navLinksMenu.classList.contains('open') ? 'block' : 'none';
});

overlay.addEventListener('click', () => {
  hamburger.classList.remove('active');
  navLinksMenu.classList.remove('open');
  overlay.style.display = 'none';
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('active');
    navLinksMenu.classList.remove('open');
    overlay.style.display = 'none';
  }
});

// Init navigation after overlay is created
initNavigation();

/* ============================================================
   5. BACK TO TOP
   ============================================================ */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   6. FLOATING PARTICLES (Hero)
   ============================================================ */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 25;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const opacity = Math.random() * 0.5 + 0.2;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      opacity: ${opacity};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(particle);
  }
}
createParticles();

/* ============================================================
   7. HERO STAT COUNTER (on load)
   ============================================================ */
function animateHeroStats() {
  const statNums = document.querySelectorAll('.hero-stat .stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

setTimeout(animateHeroStats, 2200);

/* ============================================================
   8. SCROLL REVEAL ANIMATION
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
      let delay = 0;
      siblings.forEach((sib, i) => {
        if (sib === entry.target) delay = i * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('[data-reveal]').forEach(el => {
  revealObserver.observe(el);
});

/* ============================================================
   9. ANIMATED COUNTERS (Statistics Section)
   ============================================================ */
function runCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    // Reset to 0 and re-animate every time
    counter.textContent = '0';
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounters();
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats');
if (statsSection) counterObserver.observe(statsSection);

/* ============================================================
   10. TESTIMONIALS SLIDER
   ============================================================ */
let testimonialsInitialized = false;

function initTestimonialsSlider() {
  if (testimonialsInitialized) return;
  testimonialsInitialized = true;

  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let currentIndex = 0;
  let autoSlideTimer;

  function getCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  let cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(cards.length / cardsPerView);

  function createDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }
  createDots();

  function updateDots() {
    dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function goToSlide(index) {
    cardsPerView = getCardsPerView();
    const cardWidth = cards[0].offsetWidth + 24;
    currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
    track.style.transform = `translateX(-${currentIndex * cardsPerView * cardWidth}px)`;
    updateDots();
  }

  prevBtn.addEventListener('click', () => {
    goToSlide(currentIndex - 1 < 0 ? totalSlides - 1 : currentIndex - 1);
    resetAutoSlide();
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(currentIndex + 1 >= totalSlides ? 0 : currentIndex + 1);
    resetAutoSlide();
  });

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
      goToSlide(currentIndex + 1 >= totalSlides ? 0 : currentIndex + 1);
    }, 4500);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  startAutoSlide();

  track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
  track.addEventListener('mouseleave', startAutoSlide);

  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0
        ? (currentIndex + 1 >= totalSlides ? 0 : currentIndex + 1)
        : (currentIndex - 1 < 0 ? totalSlides - 1 : currentIndex - 1)
      );
    }
  });

  window.addEventListener('resize', () => {
    cardsPerView = getCardsPerView();
    goToSlide(0);
  });
}

// Init slider when repair page is first shown
if (initialPage === 'page-repair') {
  setTimeout(initTestimonialsSlider, 300);
}

/* ============================================================
   11. CONTACT FORM SUBMISSION
   ============================================================ */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

      setTimeout(() => {
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

/* ============================================================
   12. CARD TILT EFFECT
   ============================================================ */
function initTiltEffect() {
  const tiltCards = document.querySelectorAll('.service-card, .product-card, .why-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
initTiltEffect();

/* ============================================================
   13. ACTIVE SERVICE CARD HIGHLIGHT ON SCROLL
   ============================================================ */
const serviceCards = document.querySelectorAll('.service-card');
const serviceObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.2 });
serviceCards.forEach(card => serviceObserver.observe(card));

/* ============================================================
   14. DYNAMIC YEAR IN FOOTER
   ============================================================ */
const yearEl = document.querySelector('.footer-bottom p');
if (yearEl) {
  yearEl.innerHTML = yearEl.innerHTML.replace('2025', new Date().getFullYear());
}

/* ============================================================
   15. PERFORMANCE: Lazy load images
   ============================================================ */
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imageObserver.observe(img));
}

/* ============================================================
   16. GLOW CURSOR EFFECT
   ============================================================ */
(function initGlowCursor() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

console.log('%cGajanand Infocom Website Loaded ✓', 'color: #2563eb; font-size: 14px; font-weight: bold;');
