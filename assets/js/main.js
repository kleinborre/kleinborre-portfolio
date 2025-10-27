const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeLine(el, text, speed = 55) {
  if (!el) return;
  el.textContent = '';
  let i = 0;
  (function tick(){
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, prefersReduced ? 0 : speed);
    }
  })();
}
typeLine(document.getElementById('typeTarget'), 'Aspiring Junior Java Developer');

const revs = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }});
},{threshold:0.14});
revs.forEach(el=>io.observe(el));

document.querySelectorAll('.progress-bar').forEach(bar=>{
  const obs = new IntersectionObserver((es)=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        bar.style.width = (bar.getAttribute('data-progress') || 0) + '%';
        obs.unobserve(bar);
      }
    });
  },{threshold:.4});
  obs.observe(bar);
});

document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"]').forEach(link=>{
  link.addEventListener('click', e=>{
    const id = link.getAttribute('href');
    const target = id ? document.querySelector(id) : null;
    if(target){
      e.preventDefault();
      window.scrollTo({top: target.offsetTop - 80, behavior: prefersReduced ? 'auto' : 'smooth'});
      const navc = document.getElementById('navc');
      if(navc?.classList.contains('show')) new bootstrap.Collapse(navc).hide();
    }
  });
});

document.getElementById('contactForm')?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const subject = encodeURIComponent('Portfolio Inquiry — ' + name);
  const body = encodeURIComponent(`From: ${name} <${email}>\n\n${msg}`);
  window.location.href = `mailto:ojkvborre@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('formStatus').textContent = 'Opening your mail app…';
});

const avatarBtn = document.getElementById('avatarBtn');
if(avatarBtn){
  avatarBtn.addEventListener('click', ()=>{
    const img = avatarBtn.querySelector('.avatar');
    img.classList.remove('avatar-bounce'); void img.offsetWidth; img.classList.add('avatar-bounce');
  });
}
document.querySelectorAll('.tilt').forEach(el=>{
  const D = 18;
  el.addEventListener('mousemove', (e)=>{
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y - r.height/2) / r.height) * -D;
    const ry = ((x - r.width/2) / r.width) * D;
    if(!prefersReduced) el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  el.addEventListener('mouseleave', ()=> el.style.transform = 'rotateX(0) rotateY(0)');
});

const sections = [...document.querySelectorAll('section, header.section-hero')];
window.addEventListener('scroll', ()=>{
  const y = window.scrollY + 90;
  for(const s of sections){
    if(y >= s.offsetTop && y < s.offsetTop + s.offsetHeight){
      const id = s.getAttribute('id') || 'home';
      document.querySelectorAll('.nav-link')
        .forEach(l=>l.classList.toggle('active', l.getAttribute('href') === '#' + id));
      break;
    }
  }
});

const body = document.body;
const saved = localStorage.getItem('theme');
if(saved === 'light'){ body.classList.remove('theme-dark'); body.classList.add('theme-light'); }
function toggleTheme(){
  body.classList.toggle('theme-light');
  body.classList.toggle('theme-dark');
  localStorage.setItem('theme', body.classList.contains('theme-light') ? 'light' : 'dark');
}
document.getElementById('themeToggleNav')?.addEventListener('click', toggleTheme);
document.getElementById('themeToggleHero')?.addEventListener('click', toggleTheme);

const scrollUp = document.getElementById('scrollUp');
const scrollDown = document.getElementById('scrollDown');
function updateFab(){
  const nearTop = window.scrollY < 40;
  const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 40;
  if(!nearTop){ scrollUp.classList.add('show'); } else { scrollUp.classList.remove('show'); }
  if(nearTop){ scrollDown.classList.add('show'); } else if(nearBottom){ scrollDown.classList.remove('show'); } else { scrollDown.classList.add('show'); }
}
window.addEventListener('scroll', updateFab, {passive:true});
window.addEventListener('load', updateFab);
scrollUp.addEventListener('click', ()=> window.scrollTo({top:0, behavior: prefersReduced ? 'auto' : 'smooth'}));
scrollDown.addEventListener('click', ()=> window.scrollTo({top:document.body.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth'}));

window.addEventListener('load', ()=> {
  document.documentElement.style.overflowX = 'hidden';
});