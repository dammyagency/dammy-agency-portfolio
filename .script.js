/* ══════════════════════════════════════
   DAMMY AGENCY – JAVASCRIPT
══════════════════════════════════════ */

// ── NAVBAR: sticky + scroll state ──
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── HAMBURGER MENU ──
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── SMOOTH SCROLL for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = navbar.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 20;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings within the same parent
      const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
      let delay = 0;
      siblings.forEach(sib => {
        if (sib === entry.target) {
          sib.style.transitionDelay = `${delay}ms`;
        }
        delay += 80;
      });
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ── SKILL BARS: animate on reveal ──
function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar span');
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target; }, 200);
  });
}

// Trigger bars when About section enters view
const aboutSection = document.getElementById('about');
const barObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateSkillBars();
    barObserver.disconnect();
  }
}, { threshold: 0.2 });
if (aboutSection) barObserver.observe(aboutSection);

// ── ABOUT TABS ──
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    tabs.forEach(t => t.classList.remove('active'));
    tabContents.forEach(tc => tc.classList.remove('active'));

    tab.classList.add('active');
    const tc = document.getElementById(`tab-${target}`);
    if (tc) {
      tc.classList.add('active');
      if (target === 'skills') animateSkillBars();
    }
  });
});

// ── VIDEO CARDS: open placeholder modal ──
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('p').textContent;
    showVideoModal(title);
  });
});

function showVideoModal(title) {
  // Simple overlay notification
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.85);
    display:flex;align-items:center;justify-content:center;
    z-index:9999;backdrop-filter:blur(10px);
  `;
  overlay.innerHTML = `
    <div style="background:#111;border:1px solid rgba(255,255,255,0.1);
    border-radius:12px;padding:2.5rem;text-align:center;max-width:400px;
    font-family:'Syne',sans-serif;">
      <div style="font-size:3rem;margin-bottom:1rem">▶</div>
      <h3 style="color:#fff;font-size:1.2rem;margin-bottom:0.5rem">${title}</h3>
      <p style="color:#8a8a8a;font-size:0.85rem;margin-bottom:1.5rem">
        Video placeholder – replace with your YouTube/Vimeo embed URL.
      </p>
      <button onclick="this.closest('div[style]').remove()" style="
        background:#E50914;color:#fff;border:none;padding:0.7rem 1.8rem;
        border-radius:4px;font-family:'Syne',sans-serif;font-weight:700;
        cursor:pointer;font-size:0.85rem;
      ">Close</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

// ── CONTACT FORM: simple submit feedback ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#16a34a';
    btn.style.borderColor = '#16a34a';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3500);
  });
}

// ── ACTIVE NAV LINK on scroll ──
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? '#E50914' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── PARALLAX on hero glow ──
const heroGlow = document.querySelector('.hero-bg-glow');
if (heroGlow) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroGlow.style.transform = `translateY(${y * 0.2}px)`;
  }, { passive: true });
}

// ── SERVICE CARDS: tilt effect ──
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = (-y / rect.height * 6).toFixed(2);
    const rotY = (x / rect.width * 6).toFixed(2);
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── PAGE LOAD: stagger hero reveals ──
window.addEventListener('load', () => {
  const heroReveals = document.querySelectorAll('.hero .reveal');
  heroReveals.forEach((el, i) => {
    el.style.transitionDelay = `${i * 120}ms`;
    el.classList.add('visible');
  });
});