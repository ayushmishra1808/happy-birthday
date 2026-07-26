/* =========================================================
   GLOBAL HELPERS
========================================================= */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const rand = (min, max) => Math.random() * (max - min) + min;

/* =========================================================
   LOADING SCREEN
========================================================= */
window.addEventListener('load', () => {
  setTimeout(() => $('#loading-screen').classList.add('hide'), 900);
});

/* =========================================================
   CURSOR GLOW
========================================================= */
const cursorGlow = $('#cursor-glow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

/* =========================================================
   SCROLL PROGRESS + BACK TO TOP
========================================================= */
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  $('#scroll-progress').style.width = pct + '%';
  $('#back-to-top').classList.toggle('show', scrollTop > 500);
});
$('#back-to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =========================================================
   THEME TOGGLE (day / night)
========================================================= */
const themeBtn = $('#theme-toggle');
themeBtn.addEventListener('click', () => {
  const isNight = document.documentElement.getAttribute('data-theme') !== 'day';
  document.documentElement.setAttribute('data-theme', isNight ? 'day' : 'night');
  themeBtn.innerHTML = isNight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
});

/* =========================================================
   MUSIC TOGGLE
========================================================= */
const music = $('#bg-music');
const musicBtn = $('#music-toggle');
let musicPlaying = false;
musicBtn.addEventListener('click', () => {
  if (musicPlaying) { music.pause(); }
  else { music.play().catch(() => {}); }
  musicPlaying = !musicPlaying;
  musicBtn.innerHTML = musicPlaying ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-music"></i>';
});

/* =========================================================
   BACKGROUND FLOATING HEARTS & SPARKLES
========================================================= */
function spawnBgFloaters() {
  const heartsWrap = $('#floating-hearts-bg');
  const sparklesWrap = $('#floating-sparkles-bg');
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('span');
    h.className = 'bg-heart';
    h.innerHTML = '<i class="fa-solid fa-heart"></i>';
    h.style.left = rand(0, 100) + 'vw';
    h.style.fontSize = rand(0.8, 1.8) + 'rem';
    h.style.animationDuration = rand(10, 22) + 's';
    h.style.animationDelay = rand(0, 20) + 's';
    heartsWrap.appendChild(h);
  }
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span');
    s.className = 'bg-sparkle';
    s.innerHTML = '<i class="fa-solid fa-star"></i>';
    s.style.left = rand(0, 100) + 'vw';
    s.style.fontSize = rand(0.5, 1.2) + 'rem';
    s.style.animationDuration = rand(8, 18) + 's';
    s.style.animationDelay = rand(0, 20) + 's';
    sparklesWrap.appendChild(s);
  }
}
spawnBgFloaters();

/* =========================================================
   SECTION 1 -> REVEAL MAIN CONTENT
========================================================= */
$('#open-surprise-btn').addEventListener('click', () => {
  $('#welcome-screen').classList.add('hide');
  const main = $('#main-content');
  main.hidden = false;
  setTimeout(() => window.scrollTo({ top: main.offsetTop, behavior: 'smooth' }), 300);
  if (!musicPlaying) { music.play().catch(() => {}); musicPlaying = true; musicBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>'; }
  startTyping();
  startConfetti();
  startCountdown();
});

/* =========================================================
   SECTION 2 -> TYPING EFFECT
========================================================= */
function startTyping() {
  const text = "You are the most beautiful part My life.";
  const el = $('#typing-text');
  if (el.dataset.done) return;
  el.dataset.done = 'true';
  let i = 0;
  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 55);
    }
  }
  type();
}

/* =========================================================
   SECTION 2 -> CONFETTI (canvas)
========================================================= */
function startConfetti() {
  const canvas = $('#confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#ff6fb0', '#c8a8f0', '#ffd77a', '#ffffff', '#7d4fc9'];
  let pieces = Array.from({ length: 120 }, () => ({
    x: rand(0, canvas.width), y: rand(-canvas.height, 0),
    size: rand(4, 9), color: colors[Math.floor(rand(0, colors.length))],
    speedY: rand(1, 3.5), speedX: rand(-1, 1), rotation: rand(0, 360), rotSpeed: rand(-4, 4)
  }));
  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speedY; p.x += p.speedX; p.rotation += p.rotSpeed;
      if (p.y > canvas.height) { p.y = -10; p.x = rand(0, canvas.width); }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });
    frames++;
    if (frames < 260) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* =========================================================
   SECTION 2 -> COUNTDOWN TIMER (next Jan 1 as placeholder bday)
========================================================= */
function startCountdown() {
  const el = $('#countdown');
  if (el.dataset.started) return;
  el.dataset.started = 'true';
  function getNextBirthday() {
    const now = new Date();
    // Birthday: August 13th
    let target = new Date(now.getFullYear(), 7, 13);
    if (target < now) target = new Date(now.getFullYear() + 1, 7, 13);
    return target;
  }
  const target = getNextBirthday();
  function update() {
    const now = new Date();
    let diff = target - now;
    if (diff < 0) diff = 0;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    $('#cd-days').textContent = String(d).padStart(2, '0');
    $('#cd-hours').textContent = String(h).padStart(2, '0');
    $('#cd-mins').textContent = String(m).padStart(2, '0');
    $('#cd-secs').textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

/* =========================================================
   SECTION 3 -> GALLERY LIGHTBOX
========================================================= */
$$('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img').getAttribute('src');
    const cap = item.dataset.caption;
    $('#lightbox-img').src = img;
    $('#lightbox-caption').textContent = cap;
    $('#lightbox').classList.add('open');
  });
});
$('#lightbox-close').addEventListener('click', () => $('#lightbox').classList.remove('open'));
$('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') $('#lightbox').classList.remove('open'); });

/* =========================================================
   SECTION 5 -> LOVE NOTES / ENVELOPES (15 wishes)
========================================================= */
const wishes = [
  "May every sunrise remind you how loved you are.",
  "You deserve a lifetime of birthdays this happy.",
  "Here's to another year of you being effortlessly wonderful.",
  "May your year be as beautiful and kind as you are.",
  "You make my world softer, brighter, and so much better.",
  "Wishing you all the joy your heart can hold.",
  "May your dreams find their way to you this year.",
  "You are my favorite person, today and always.",
  "May this year bring you everything you quietly hope for.",
  "You're the best surprise life ever gave me.",
  "Here's to your smile lighting up every room, always.",
  "May you feel as cherished as you truly are.",
  "Another year older, and somehow even more amazing.",
  "May happiness follow you the way you deserve.",
  "Thank you for being the best part of my story."
];
let wishIndex = 0;
function shuffle(arr) { return arr.map(v => [Math.random(), v]).sort((a,b) => a[0]-b[0]).map(v => v[1]); }
let shuffledWishes = shuffle(wishes);

const envelopesGrid = $('#envelopes-grid');
for (let i = 0; i < 6; i++) {
  const env = document.createElement('div');
  env.className = 'envelope';
  env.innerHTML = '💌';
  env.addEventListener('click', () => {
    const wish = shuffledWishes[wishIndex % shuffledWishes.length];
    wishIndex++;
    $('#note-text').textContent = wish;
    $('#note-popup').classList.add('open');
  });
  envelopesGrid.appendChild(env);
}
$('#note-close').addEventListener('click', () => $('#note-popup').classList.remove('open'));
$('#note-popup').addEventListener('click', (e) => { if (e.target.id === 'note-popup') $('#note-popup').classList.remove('open'); });

/* =========================================================
   SECTION 6 -> GIFT BOXES
========================================================= */
$$('.gift-box').forEach(box => {
  box.addEventListener('click', () => box.classList.toggle('opened'));
});

/* =========================================================
   SECTION 7 -> INTERACTIVE BUTTONS
========================================================= */
$$('.cute-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $('#popup-msg').textContent = btn.dataset.msg;
    $('#popup-modal').classList.add('open');
  });
});
$('#popup-close').addEventListener('click', () => $('#popup-modal').classList.remove('open'));
$('#popup-modal').addEventListener('click', (e) => { if (e.target.id === 'popup-modal') $('#popup-modal').classList.remove('open'); });

/* =========================================================
   SECTION 8 -> MINI QUIZ
========================================================= */
$$('.quiz-opt').forEach(opt => {
  opt.addEventListener('click', () => { $('#quiz-result').textContent = 'Correct ❤️'; });
});

/* =========================================================
   SECTION 9 -> WISH TREE LEAVES
========================================================= */
const treeWishes = [
  "Wishing you endless laughter this year.",
  "May every day feel like a celebration of you.",
  "Sending you warmth, love, and light always.",
  "May this year be your most magical yet.",
  "You are so deeply loved — never forget that.",
  "Here's to more memories, made together.",
  "May your heart stay as gentle as it is now.",
  "Wishing you a year full of soft, happy days."
];
const leavesWrap = $('#leaves');
const leafPositions = [
  {top:'10%', left:'20%'}, {top:'5%', left:'55%'}, {top:'18%', left:'70%'},
  {top:'30%', left:'12%'}, {top:'25%', left:'40%'}, {top:'35%', left:'62%'},
  {top:'15%', left:'85%'}, {top:'40%', left:'30%'}
];
leafPositions.forEach((pos, idx) => {
  const leaf = document.createElement('span');
  leaf.className = 'leaf';
  leaf.textContent = '🍃';
  leaf.style.top = pos.top;
  leaf.style.left = pos.left;
  leaf.style.animationDelay = (idx * 0.3) + 's';
  leaf.addEventListener('click', () => {
    $('#tree-wish').textContent = treeWishes[idx % treeWishes.length];
  });
  leavesWrap.appendChild(leaf);
});

/* =========================================================
   SECTION 10 -> TIMELINE SCROLL REVEAL
========================================================= */
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.3 });
$$('.timeline-item').forEach(item => timelineObserver.observe(item));

/* =========================================================
   SECTION 11 -> FLOATING HEARTS GAME
========================================================= */
let heartsCaught = 0;
let gameActive = false;
const gameArea = $('#game-area');
const gameObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !gameActive) { gameActive = true; runHeartsGame(); }
  });
}, { threshold: 0.4 });
gameObserver.observe($('#hearts-game'));

function runHeartsGame() {
  const interval = setInterval(() => {
    if (heartsCaught >= 20) { clearInterval(interval); return; }
    const heart = document.createElement('span');
    heart.className = 'floating-target';
    heart.textContent = '❤️';
    heart.style.left = rand(5, 90) + '%';
    heart.style.bottom = '-30px';
    heart.addEventListener('click', () => {
      if (heart.dataset.caught) return;
      heart.dataset.caught = 'true';
      heartsCaught++;
      $('#hearts-score').textContent = heartsCaught;
      heart.remove();
      if (heartsCaught >= 20) {
        $('#game-unlock').textContent = "You've unlocked another surprise ❤️";
        clearInterval(interval);
      }
    });
    gameArea.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 700);
}

/* =========================================================
   SECTION 12 -> FINAL SURPRISE
========================================================= */
$('#final-gift').addEventListener('click', () => {
  $('#final-gift').style.display = 'none';
  $('#final-message').hidden = false;
  launchFireworks();
  launchFinalHearts();
});

function launchFireworks() {
  const canvas = $('#fireworks-canvas');
  const wrap = $('#final-surprise');
  canvas.width = wrap.clientWidth;
  canvas.height = wrap.clientHeight;
  const ctx = canvas.getContext('2d');
  const colors = ['#ff6fb0', '#ffd77a', '#c8a8f0', '#ffffff'];
  let particles = [];
  function explode(x, y) {
    for (let i = 0; i < 40; i++) {
      const angle = (Math.PI * 2 * i) / 40;
      particles.push({
        x, y, vx: Math.cos(angle) * rand(1, 5), vy: Math.sin(angle) * rand(1, 5),
        life: 60, color: colors[Math.floor(rand(0, colors.length))]
      });
    }
  }
  let bursts = 0;
  const burstInterval = setInterval(() => {
    explode(rand(canvas.width * 0.2, canvas.width * 0.8), rand(canvas.height * 0.2, canvas.height * 0.6));
    bursts++;
    if (bursts > 6) clearInterval(burstInterval);
  }, 500);

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life--;
      ctx.globalAlpha = Math.max(p.life / 60, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);
    frame++;
    if (frame < 500) requestAnimationFrame(animate);
  }
  animate();
}

function launchFinalHearts() {
  const wrap = $('#final-surprise');
  for (let i = 0; i < 24; i++) {
    const h = document.createElement('span');
    h.textContent = '❤️';
    h.style.position = 'absolute';
    h.style.left = rand(0, 100) + '%';
    h.style.bottom = '0px';
    h.style.fontSize = rand(1, 2) + 'rem';
    h.style.opacity = '0.9';
    h.style.transition = `transform ${rand(3,6)}s linear, opacity 3s ease`;
    h.style.pointerEvents = 'none';
    wrap.appendChild(h);
    requestAnimationFrame(() => {
      h.style.transform = `translateY(-${rand(300, 600)}px)`;
      h.style.opacity = '0';
    });
    setTimeout(() => h.remove(), 6500);
  }
}

/* =========================================================
   SECTION 13 -> ENDING STARS + REPLAY
========================================================= */
const starsWrap = $('#stars');
for (let i = 0; i < 40; i++) {
  const s = document.createElement('span');
  s.className = 'star';
  s.innerHTML = '<i class="fa-solid fa-star"></i>';
  s.style.left = rand(0, 100) + '%';
  s.style.top = rand(0, 100) + '%';
  s.style.fontSize = rand(0.5, 1.2) + 'rem';
  s.style.animationDelay = rand(0, 3) + 's';
  starsWrap.appendChild(s);
}

$('#replay-btn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.documentElement.setAttribute('data-theme', 'night');
  themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  $('#welcome-screen').classList.remove('hide');
  $('#main-content').hidden = true;
  $('#final-gift').style.display = '';
  $('#final-message').hidden = true;
  heartsCaught = 0;
  $('#hearts-score').textContent = '0';
  $('#game-unlock').textContent = '';
  gameActive = false;
  $$('.gift-box').forEach(b => b.classList.remove('opened'));
  $('#quiz-result').textContent = '';
});

/* =========================================================
   EASTER EGG — type B I R T H D A Y
========================================================= */
const secretWord = 'BIRTHDAY';
let typedBuffer = '';
document.addEventListener('keydown', (e) => {
  if (!/^[a-zA-Z]$/.test(e.key)) return;
  typedBuffer += e.key.toUpperCase();
  if (typedBuffer.length > secretWord.length) {
    typedBuffer = typedBuffer.slice(-secretWord.length);
  }
  if (typedBuffer === secretWord) {
    const toast = $('#easter-egg-toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
    typedBuffer = '';
  }
});

/* Resize confetti/fireworks canvases responsively */
window.addEventListener('resize', () => {
  const confettiCanvas = $('#confetti-canvas');
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

/* =========================================================
   SCROLL REVEAL — every section fades + rises into view
========================================================= */
$$('.section').forEach(sec => sec.classList.add('reveal-up'));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
$$('.reveal-up').forEach(el => revealObserver.observe(el));

/* =========================================================
   3D TILT — gallery photos & flip cards react to the cursor
========================================================= */
$$('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--rx', (px * 14).toFixed(2) + 'deg');
    card.style.setProperty('--ry', (-py * 14).toFixed(2) + 'deg');
  });
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
});

/* =========================================================
   BUTTON RIPPLE EFFECT
========================================================= */
function attachRipple(el) {
  el.addEventListener('click', (e) => {
    const rect = el.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}
$$('.cute-btn, .glow-button, .quiz-opt, .envelope').forEach(attachRipple);

/* =========================================================
   CURSOR SPARKLE TRAIL — subtle gold flecks trailing the mouse
========================================================= */
let lastSparkTime = 0;
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSparkTime < 45) return;
  lastSparkTime = now;
  const spark = document.createElement('span');
  spark.className = 'cursor-spark';
  spark.style.left = e.clientX + 'px';
  spark.style.top = e.clientY + 'px';
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 800);
});

/* =========================================================
   HERO PARALLAX — subtle depth on mouse move
========================================================= */
const heroSection = $('#hero');
const heroContent = $('.hero-content');
if (heroSection && heroContent) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    heroContent.style.transform = `translate(${px * 12}px, ${py * 12}px)`;
    $$('.balloon').forEach((b, i) => {
      const depth = (i + 1) * 4;
      b.style.marginLeft = `${px * depth}px`;
    });
  });
  heroSection.addEventListener('mouseleave', () => {
    heroContent.style.transform = 'translate(0,0)';
  });
}