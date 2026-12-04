const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Role typing effect based on target internship roles
const roles = [
  'Aspiring Full-Stack Engineer Intern',
  'Aspiring Software Developer Intern'
];

function startRoleTyper(el, phrases, typeSpeed = 52, eraseSpeed = 30, holdMs = 2200) {
  if (!el || !phrases.length) return;
  if (prefersReduced) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  el.textContent = '';

  function tick() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, holdMs);
        return;
      }
      setTimeout(tick, typeSpeed);
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, eraseSpeed);
    }
  }

  tick();
}

startRoleTyper(document.getElementById('typeTarget'), roles);

// Scroll reveal animations
const revs = document.querySelectorAll('.reveal');
if (prefersReduced) {
  revs.forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revs.forEach(el => io.observe(el));
}

// Smooth scroll for anchor links
document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"], a.navbar-brand[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    const target = id ? document.querySelector(id) : null;
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 76,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
      const navc = document.getElementById('navc');
      if (navc?.classList.contains('show')) {
        new bootstrap.Collapse(navc).hide();
      }
    }
  });
});

// Active navigation link highlighting on scroll
const sections = [...document.querySelectorAll('section[id], header[id]')];
function updateActiveNav() {
  const nearBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 24;
  let activeId = 'home';

  if (nearBottom && sections.length) {
    activeId = sections[sections.length - 1].getAttribute('id') || 'home';
  } else {
    const y = window.scrollY + 110;
    for (const s of sections) {
      if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        activeId = s.getAttribute('id') || 'home';
        break;
      }
    }
  }

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + activeId);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);

// Dark / Light theme toggle
const body = document.body;
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeUI() {
  const isLight = body.classList.contains('theme-light');
  document.querySelectorAll('.switch .knob i').forEach(icon => {
    icon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isLight ? '#ffffff' : '#0a0a0a');
  }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.remove('theme-dark');
  body.classList.add('theme-light');
}
syncThemeUI();

function toggleTheme() {
  body.classList.toggle('theme-light');
  body.classList.toggle('theme-dark');
  localStorage.setItem('theme', body.classList.contains('theme-light') ? 'light' : 'dark');
  syncThemeUI();
}

document.getElementById('themeToggleNav')?.addEventListener('click', toggleTheme);
document.getElementById('themeToggleHero')?.addEventListener('click', toggleTheme);

// Scroll up / down FABs
const scrollUp = document.getElementById('scrollUp');
const scrollDown = document.getElementById('scrollDown');

function updateFab() {
  const nearTop = window.scrollY < 40;
  const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 40;
  scrollUp?.classList.toggle('show', !nearTop);
  scrollDown?.classList.toggle('show', !nearBottom);
}

window.addEventListener('scroll', updateFab, { passive: true });
window.addEventListener('load', updateFab);

scrollUp?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
});

scrollDown?.addEventListener('click', () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth' });
});
