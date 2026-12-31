/**
 * MDV GROUP OF INDUSTRIES — LAUNCHING SOON PREMIUM INTERACTIVE ENGINE
 * Features:
 * - Custom interactive cursor with magnetic attraction
 * - 3D Particle & Floating Geometric Shapes Canvas Engine
 * - Scroll Progress Bar & Scroll-to-Top with momentum feel
 * - Intersection Observer for staggered scroll reveals & text animation
 * - 3D Perspective Mouse Parallax on Glassmorphism Cards
 * - Interactive Email Notification Form with Animated Success Transition
 * - Copy-to-Clipboard Micro-interactions for Corporate Contact Info
 */

/* ==========================================================================
   SUPABASE INTEGRATION CONFIGURATION
   ========================================================================== */
const SUPABASE_KEY = 'sb_publishable_NCBJoyQFK-afjbPpvtwbww_k3e1MRug';
// Replace with your actual Supabase Project URL (found in Supabase Dashboard -> Project Settings -> API)
const SUPABASE_URL = 'https://wgxqirrktymrgkcnckut.supabase.co';
const SUPABASE_TABLE = 'mails'; // Table name in Supabase database

let supabaseClient = null;
try {
  if (window.supabase && SUPABASE_URL && !SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }
} catch (err) {
  console.warn('Supabase initialization warning:', err);
}

document.addEventListener('DOMContentLoaded', () => {
  initCacheReloader();
  initPreloader();
  initScrollProgress();
  initMobileMenu();
  initCustomCursor();
  initCanvasEngine();
  initScrollReveal();
  initCard3DTilt();
  initNotifyForm();
  initClipboardCopy();
  initBackToTop();
});

/* ==========================================================================
   Mobile Menu Navigation Drawer Logic
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-menu-drawer');
  const navLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');

  if (!toggleBtn || !drawer) return;

  function toggleMenu(forceClose = false) {
    const isOpen = drawer.classList.contains('open');
    if (isOpen || forceClose) {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    } else {
      drawer.classList.add('open');
      toggleBtn.classList.add('active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  }

  toggleBtn.addEventListener('click', () => toggleMenu());

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMenu(true);
    });
  });

  // Close when clicking outside menu inner area or pressing Escape
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) {
      toggleMenu(true);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleMenu(true);
    }
  });
}

/* ==========================================================================
   1. Preloader & Page Reveal
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.querySelector('.preloader-progress-bar');
  const progressText = document.querySelector('.preloader-text');

  if (!preloader || !progressBar) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 8;
    if (progress > 100) progress = 100;

    progressBar.style.width = `${progress}%`;
    if (progressText) {
      if (progress < 40) progressText.textContent = 'Loading Visionary Assets...';
      else if (progress < 80) progressText.textContent = 'Preparing Digital Experience...';
      else progressText.textContent = 'Unveiling MDV Group...';
    }

    if (progress === 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('loaded');
        document.body.classList.add('page-revealed');
        triggerInitialTransitions();
      }, 450);
    }
  }, 110);
}

function triggerInitialTransitions() {
  const heroItems = document.querySelectorAll('.hero-section .reveal-on-scroll');
  heroItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('revealed');
    }, index * 160);
  });
}

/* ==========================================================================
   2. Scroll Progress Indicator Bar
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${scrollPercent}%`;
  }, { passive: true });
}

/* ==========================================================================
   3. Custom Interactive Cursor
   ========================================================================== */
function initCustomCursor() {
  if (window.innerWidth <= 1024) return; // Skip on mobile/touch screens

  const dot = document.createElement('div');
  dot.className = 'custom-cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'custom-cursor-ring';

  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }, { passive: true });

  // Smooth interpolation for ring
  function renderCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  // Add hover state for interactive targets
  const interactiveElements = document.querySelectorAll('a, button, input, .orbit-card, .pillar-card, .contact-info-card, .social-circle-btn');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ==========================================================================
   4. Canvas Engine: Floating Particles & 3D Glass Geometry
   ========================================================================== */
function initCanvasEngine() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Create floating nodes and geometric glass prisms (Optimized for mobile performance)
  const particles = [];
  const isMobile = window.innerWidth <= 768;
  const particleCount = isMobile ? Math.min(Math.floor(width / 42), 16) : Math.min(Math.floor(width / 24), 48);
  const maxConnectionDist = isMobile ? 85 : 130;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * (isMobile ? 3 : 4) + 1.5,
      vx: (Math.random() - 0.5) * (isMobile ? 0.25 : 0.4),
      vy: (Math.random() - 0.5) * (isMobile ? 0.25 : 0.4),
      color: i % 3 === 0 ? '#0B5ED7' : (i % 3 === 1 ? '#D4AF37' : '#94A3B8'),
      opacity: Math.random() * 0.45 + 0.15
    });
  }

  // Mouse interaction coordinates
  let mouse = { x: null, y: null, radius: isMobile ? 100 : 160 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around screen edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Mouse repulsion/attraction subtle effect
      if (!isMobile && mouse.x && mouse.y) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.fill();

      // Connect nearby nodes with delicate lines
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
        if (dist < maxConnectionDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = (1 - dist / maxConnectionDist) * 0.15;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ==========================================================================
   5. Intersection Observer for Scroll Reveals
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. 3D Perspective Tilt on Glass Cards
   ========================================================================== */
function initCard3DTilt() {
  if (window.innerWidth <= 1024) return;

  const cards = document.querySelectorAll('.tilt-element, .pillar-card, .contact-info-card, .spotlight-card, .about-main-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top;  // y position within element

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6; // max 6 deg tilt
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ==========================================================================
   7. Notify Me Interactive Subscription Form
   ========================================================================== */
function initNotifyForm() {
  const form = document.getElementById('notify-form');
  const emailInput = document.getElementById('email-input');
  const errorMsg = document.getElementById('error-message');
  const formGroup = document.getElementById('form-group');
  const successCard = document.getElementById('success-card');
  const successEmailSpan = document.getElementById('success-email-display');

  if (!form || !emailInput) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      showError('Please enter your corporate email address.');
      return;
    }

    if (!emailRegex.test(email)) {
      showError('Please enter a valid email format (e.g., name@company.com).');
      return;
    }

    if (errorMsg) errorMsg.textContent = '';
    const submitBtn = form.querySelector('.notify-submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Registering...`;
    submitBtn.disabled = true;

    // Check if Supabase URL has been configured by the user
    if (!supabaseClient || SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
      showError('Supabase Setup: Please replace SUPABASE_URL in js/script.js with your project URL.');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      return;
    }

    try {
      // Connect to Supabase and insert subscriber record
      const { data, error } = await supabaseClient
        .from(SUPABASE_TABLE)
        .insert([{ email: email, created_at: new Date().toISOString() }]);

      if (error) {
        console.error('Supabase error:', error);
        let errorDisplay = error.message || 'Subscription failed. Please try again.';
        if (error.code === '23505' || errorDisplay.toLowerCase().includes('duplicate') || errorDisplay.toLowerCase().includes('unique')) {
          errorDisplay = 'This corporate email is already registered for VIP access.';
        } else if (errorDisplay.includes('relation') && errorDisplay.includes('does not exist')) {
          errorDisplay = `Database error: Table '${SUPABASE_TABLE}' not found in your Supabase project.`;
        }
        showError(errorDisplay);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
      }

      // Success State
      if (formGroup) formGroup.style.display = 'none';
      if (errorMsg) errorMsg.style.display = 'none';
      if (successEmailSpan) successEmailSpan.textContent = email;
      if (successCard) {
        successCard.classList.add('active');
        triggerConfettiEffect();
      }
    } catch (err) {
      console.error('Network/Supabase Exception:', err);
      showError('Network error connecting to Supabase. Please verify your connection.');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });

  function showError(msg) {
    if (errorMsg) errorMsg.textContent = msg;
    emailInput.focus();
    formGroup.style.animation = 'shake 0.4s ease';
    setTimeout(() => formGroup.style.animation = '', 400);
  }

  // Inject keyframe for shake animation dynamically if needed
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-8px); }
      40%, 80% { transform: translateX(8px); }
    }
  `;
  document.head.appendChild(style);
}

function triggerConfettiEffect() {
  // Create celebratory floating sparkles around success card
  const container = document.getElementById('success-card');
  if (!container) return;

  for (let i = 0; i < 24; i++) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.width = '6px';
    sparkle.style.height = '6px';
    sparkle.style.backgroundColor = i % 2 === 0 ? '#0B5ED7' : '#D4AF37';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.top = '50%';
    sparkle.style.left = '50%';
    container.appendChild(sparkle);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 140 + 40;
    const destX = Math.cos(angle) * distance;
    const destY = Math.sin(angle) * distance;

    sparkle.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
    ], {
      duration: Math.random() * 600 + 600,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
    }).onfinish = () => sparkle.remove();
  }
}

/* ==========================================================================
   8. Copy to Clipboard Micro-interactions
   ========================================================================== */
function initClipboardCopy() {
  const contactCards = document.querySelectorAll('.contact-info-card');
  contactCards.forEach((card) => {
    const valueEl = card.querySelector('.contact-value');
    if (!valueEl) return;

    card.addEventListener('click', (e) => {
      // If clicked element is an anchor link, let it navigate unless user wants copy
      const textToCopy = valueEl.textContent.trim();
      navigator.clipboard.writeText(textToCopy).then(() => {
        const badge = card.querySelector('.copy-badge');
        if (badge) {
          const origText = badge.textContent;
          badge.textContent = 'Copied to Clipboard!';
          badge.style.opacity = '1';
          badge.style.backgroundColor = '#D0FAF4';
          badge.style.color = '#0D9488';
          setTimeout(() => {
            badge.textContent = origText;
            badge.style.opacity = '';
            badge.style.backgroundColor = '';
            badge.style.color = '';
          }, 2000);
        }
      }).catch(err => console.log('Copy failed', err));
    });
  });
}

/* ==========================================================================
   9. Back to Top Button
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   10. Automatic Cache Purging & Manual Reload Engine
   ========================================================================== */
const SITE_BUILD_VERSION = '2026.07.16.v2';

function initCacheReloader() {
  // 1. Check local storage against current site build version
  const cachedVersion = localStorage.getItem('mdv_site_build_version');
  if (cachedVersion && cachedVersion !== SITE_BUILD_VERSION) {
    console.log(`[Cache Engine] New build detected (${SITE_BUILD_VERSION}). Purging stale caches...`);
    
    if ('caches' in window) {
      caches.keys().then((names) => {
        names.forEach((name) => caches.delete(name));
      });
    }
    
    localStorage.setItem('mdv_site_build_version', SITE_BUILD_VERSION);
    
    // Automatically do a clean reload once when a new version is detected
    if (!sessionStorage.getItem('mdv_autocleansed_' + SITE_BUILD_VERSION)) {
      sessionStorage.setItem('mdv_autocleansed_' + SITE_BUILD_VERSION, 'true');
      window.location.reload(true);
    }
  } else if (!cachedVersion) {
    localStorage.setItem('mdv_site_build_version', SITE_BUILD_VERSION);
  }

  // 2. Attach click event to all Reload buttons across footer and mobile drawer
  const reloadBtns = document.querySelectorAll('.cache-refresh-btn');
  reloadBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerManualCacheReload();
    });
  });

  // 3. Add keyboard shortcut (Alt + R) for power users
  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'r') {
      e.preventDefault();
      triggerManualCacheReload();
    }
  });
}

function triggerManualCacheReload() {
  let toast = document.getElementById('cache-reload-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cache-reload-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: #0F172A;
      color: #FFFFFF;
      padding: 14px 28px;
      border-radius: 50px;
      border: 1.5px solid #D4AF37;
      box-shadow: 0 15px 35px rgba(0,0,0,0.35);
      z-index: 100000;
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      font-size: 0.92rem;
      display: flex;
      align-items: center;
      gap: 12px;
      animation: fadeIn 0.3s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-arrows-rotate fa-spin" style="color: #D4AF37; font-size: 1.1rem;"></i> <span>Purging Cache & Reloading Latest Version...</span>`;
  
  if ('caches' in window) {
    caches.keys().then((names) => names.forEach((name) => caches.delete(name)));
  }
  localStorage.setItem('mdv_site_build_version', SITE_BUILD_VERSION + '-' + Date.now());
  
  setTimeout(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('reload_time', Date.now());
    window.location.href = url.toString();
  }, 750);
}
