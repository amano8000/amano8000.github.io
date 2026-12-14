/* ============ ASCII Background Animation ============ */
const canvas = document.getElementById('ascii-bg');
const ctx = canvas.getContext('2d');

const asciiChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
const fontSize = 14;
let columns = 0;
let drops = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = Math.floor(canvas.width / fontSize);
  drops = new Array(columns).fill(1);
}

function drawASCII() {
  ctx.fillStyle = 'rgba(10, 14, 23, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `${fontSize}px 'JetBrains Mono', 'Fira Code', monospace`;
  ctx.fillStyle = '#00ff88';

  for (let i = 0; i < drops.length; i++) {
    const char = asciiChars[Math.floor(Math.random() * asciiChars.length)];
    const x = i * fontSize;
    const y = drops[i] * fontSize;

    // Vary opacity for depth
    const opacity = 0.1 + Math.random() * 0.3;
    ctx.fillStyle = `rgba(0, 255, 136, ${opacity})`;
    ctx.fillText(char, x, y);

    if (y > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
setInterval(drawASCII, 50);

/* ============ Floating Particles ============ */
const particlesContainer = document.getElementById('particles');
const particleCount = 30;

for (let i = 0; i < particleCount; i++) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  const size = Math.random() * 6 + 2;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.top = `${Math.random() * 100}%`;
  particle.style.background = Math.random() > 0.5
    ? 'radial-gradient(circle, #00ff88, transparent)'
    : 'radial-gradient(circle, #22d3ee, transparent)';
  particle.style.animationDelay = `${Math.random() * 10}s`;
  particle.style.animationDuration = `${10 + Math.random() * 10}s`;
  particlesContainer.appendChild(particle);
}

/* ============ Counter Animation ============ */
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  const speed = 200;

  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(animateCounters, 1);
    } else {
      counter.innerText = target + '+';
    }
  });
}

/* ============ Typewriter Effect ============ */
const typewriterTexts = [
  'Incident Response • Threat Hunting • Detection Engineering',
  'SIEM Rules • SOAR Playbooks • Threat Intelligence',
  'MITRE ATT&CK • Sigma • Python Automation'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriter = document.querySelector('.typewriter');

function typeWriter() {
  if (!typewriter) return;

  const currentText = typewriterTexts[textIndex];

  if (isDeleting) {
    typewriter.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriter.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % typewriterTexts.length;
    typeSpeed = 500;
  }

  setTimeout(typeWriter, typeSpeed);
}

/* ============ Scroll Reveal ============ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ============ Skill Bar Animation ============ */
const skillBars = document.querySelectorAll('.skill-level');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const level = entry.target.getAttribute('data-level');
      entry.target.style.setProperty('--level', `${level}%`);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* ============ Counter Trigger ============ */
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats').forEach(el => statsObserver.observe(el));

/* ============ Smooth Scroll for Anchor Links ============ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============ Form Handling ============ */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        btn.textContent = 'Sent!';
        btn.style.background = '#00ff88';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      btn.textContent = 'Error - Try Again';
      btn.style.background = '#ef4444';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }
  });
}

/* ============ Year in Footer ============ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ Parallax on Scroll ============ */
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

/* ============ Reduce Motion ============ */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
  document.documentElement.style.setProperty('--transition', 'none');
  document.querySelectorAll('*').forEach(el => {
    el.style.animationDuration = '0.01ms';
    el.style.transitionDuration = '0.01ms';
  });
}

/* ============ Console Easter Egg ============ */
console.log('%c🔍 SOC Analyst Portfolio', 'font-size: 24px; color: #00ff88; font-weight: bold;');
console.log('%cBuilt with vanilla JS • GitHub Pages ready', 'color: #22d3ee;');
console.log('%cWant to see the source? Check out the GitHub repo!', 'color: #94a3b8;');