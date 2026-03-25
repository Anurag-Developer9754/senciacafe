/* =============================================
   SENCIA CAFE — Premium JS
   ============================================= */

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor scale on hover
document.querySelectorAll('a, button, .menu-card, .g-item, .feature').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    cursorFollower.style.opacity = '0.2';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.opacity = '0.5';
  });
});

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    mobileMenu.classList.add('open');
    hamburger.style.opacity = '0.6';
  } else {
    mobileMenu.classList.remove('open');
    hamburger.style.opacity = '1';
  }
});

function closeMobile() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  hamburger.style.opacity = '1';
}

// ---- HERO IMAGE PARALLAX ----
const heroImg = document.getElementById('heroImg');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroImg) {
    heroImg.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
  }
});

// ---- MENU TABS ----
const tabBtns = document.querySelectorAll('.tab-btn');
const menuCards = document.querySelectorAll('.menu-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;

    // Update active tab
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show/hide cards with animation
    menuCards.forEach(card => {
      if (card.classList.contains('tab-' + tab)) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.5s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children if in a grid
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach((el, i) => {
  // Stagger sibling elements
  const parent = el.parentElement;
  const siblings = parent ? [...parent.querySelectorAll('.reveal, .reveal-left, .reveal-right')] : [];
  const siblingIndex = siblings.indexOf(el);
  el.style.transitionDelay = siblingIndex * 0.08 + 's';
  revealObserver.observe(el);
});

// ---- HERO ENTRANCE ANIMATION ----
window.addEventListener('load', () => {
  // Animate hero content on load
  const heroContent = document.querySelector('.hero-content');
  const heroChildren = heroContent ? heroContent.querySelectorAll('.reveal') : [];
  heroChildren.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('revealed');
    }, 300 + i * 200);
  });

  // Also reveal hero stats and scroll indicator
  setTimeout(() => {
    document.querySelector('.hero-stats')?.classList.add('revealed');
    document.querySelector('.hero-scroll-indicator')?.style.setProperty('opacity', '1');
  }, 1200);
});

// ---- SMOOTH ANCHOR SCROLL (offset for navbar) ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- GALLERY ITEM TILT EFFECT ----
document.querySelectorAll('.g-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    item.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'perspective(600px) rotateY(0) rotateX(0) scale(1)';
    item.style.transition = 'transform 0.6s ease';
  });
});

// ---- MENU CARD TILT EFFECT ----
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) perspective(600px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) perspective(600px) rotateY(0) rotateX(0)';
    card.style.transition = 'transform 0.5s ease, border-color 0.3s';
  });
});

// ---- INJECT FADE IN KEYFRAME ----
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// ---- MARQUEE HOVER PAUSE ----
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.parentElement.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.parentElement.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

// ---- ACTIVE NAV LINK HIGHLIGHT ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + id) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(section => sectionObserver.observe(section));