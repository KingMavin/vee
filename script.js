const PHOTOS = [
  { src: 'photos/photo-1.svg', caption: 'our favourite photo together 📸' },
  { src: 'photos/photo-2.svg', caption: 'the day we stopped being enemies 🕊️' },
  { src: 'photos/photo-3.svg', caption: 'you pretending to do maths 📐' },
  { src: 'photos/photo-4.svg', caption: 'poetry night 🖊️' },
  { src: 'photos/photo-5.svg', caption: 'the dog & cat pics you send at 2am 🐶🐱' },
  { src: 'photos/photo-6.svg', caption: 'six years and counting ⏳' },
];

const FLOATY_EMOJI = ['💌', '🌸', '✨', '💫', '📖', '💖', '🕊️', '⭐', '🐶', '🐱'];
const SPARKLE_EMOJI = ['✨', '💖', '⭐', '🌸', '💫', '🐾'];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function initFloaties() {
  if (prefersReducedMotion) return;
  const container = document.createElement('div');
  container.className = 'floaties';
  document.body.appendChild(container);

  for (let i = 0; i < 14; i += 1) {
    const floaty = document.createElement('span');
    floaty.className = 'floaty';
    floaty.textContent = randomFrom(FLOATY_EMOJI);
    floaty.style.left = `${Math.random() * 96}vw`;
    floaty.style.fontSize = `${14 + Math.random() * 22}px`;
    floaty.style.animationDuration = `${11 + Math.random() * 14}s`;
    floaty.style.animationDelay = `${-Math.random() * 20}s`;
    container.appendChild(floaty);
  }
}

let lastSparkle = 0;

function initSparkleTrail() {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  document.addEventListener('pointermove', (event) => {
    const now = performance.now();
    if (now - lastSparkle < 90) return;
    lastSparkle = now;

    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = randomFrom(SPARKLE_EMOJI);
    sparkle.style.left = `${event.clientX + (Math.random() * 20 - 10)}px`;
    sparkle.style.top = `${event.clientY + (Math.random() * 14 - 7)}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 850);
  });
}

function initBuddy() {
  const buddy = document.createElement('div');
  buddy.className = 'buddy';
  buddy.setAttribute('aria-hidden', 'true');
  buddy.innerHTML = `
    <span class="eye left"><span class="pupil"></span></span>
    <span class="eye right"><span class="pupil"></span></span>
    <span class="mouth"></span>
    <span class="blush left"></span>
    <span class="blush right"></span>`;
  document.body.appendChild(buddy);

  const pupils = buddy.querySelectorAll('.pupil');

  document.addEventListener('pointermove', (event) => {
    const rect = buddy.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const angle = Math.atan2(event.clientY - centerY, event.clientX - centerX);
    const distance = Math.min(4, Math.hypot(event.clientX - centerX, event.clientY - centerY) / 60);
    pupils.forEach((pupil) => {
      pupil.style.translate = `${Math.cos(angle) * distance}px ${Math.sin(angle) * distance}px`;
    });
  });

  setInterval(() => {
    buddy.classList.add('blink');
    setTimeout(() => buddy.classList.remove('blink'), 160);
  }, 3200 + Math.random() * 1800);

  buddy.addEventListener('click', () => {
    const squeak = document.createElement('span');
    squeak.className = 'sparkle';
    squeak.textContent = '💕';
    const buddyRect = buddy.getBoundingClientRect();
    squeak.style.left = `${buddyRect.left + buddyRect.width / 2}px`;
    squeak.style.top = `${buddyRect.top}px`;
    document.body.appendChild(squeak);
    setTimeout(() => squeak.remove(), 850);
    buddy.animate(
      [
        { transform: 'scale(1) rotate(0deg)' },
        { transform: 'scale(1.3) rotate(-10deg)' },
        { transform: 'scale(0.9) rotate(8deg)' },
        { transform: 'scale(1) rotate(0deg)' },
      ],
      { duration: 500, easing: 'ease-out' }
    );
  });
}

function initEnvelope() {
  const overlay = document.getElementById('envelope-overlay');
  const envelope = document.getElementById('envelope');
  const page = document.querySelector('.page');
  if (!overlay || !envelope || !page) return;

  page.classList.add('locked');

  envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    setTimeout(() => {
      overlay.classList.add('open');
      page.classList.remove('locked');
      page.style.animation = 'none';
      void page.offsetWidth;
      page.style.animation = '';
    }, 1250);
  });
}

function initSlideshow() {
  const slideshow = document.getElementById('slideshow');
  if (!slideshow) return;

  const dots = document.getElementById('dots');
  let index = 0;
  let timer = null;

  PHOTOS.forEach((photo, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (i === 0 ? ' active' : '');
    slide.innerHTML = `
      <figure class="polaroid">
        <img src="${photo.src}" alt="${photo.caption}">
        <figcaption class="caption">${photo.caption}</figcaption>
      </figure>`;
    slideshow.appendChild(slide);

    const dot = document.createElement('span');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => { goTo(i); restartAutoplay(); });
    dots.appendChild(dot);
  });

  const slides = slideshow.querySelectorAll('.slide');
  const dotEls = dots.querySelectorAll('.dot');

  function goTo(i) {
    index = (i + PHOTOS.length) % PHOTOS.length;
    slides.forEach((s, j) => s.classList.toggle('active', j === index));
    dotEls.forEach((d, j) => d.classList.toggle('active', j === index));
  }

  function restartAutoplay() {
    clearInterval(timer);
    timer = setInterval(() => goTo(index + 1), 4000);
  }

  document.getElementById('prev').addEventListener('click', () => { goTo(index - 1); restartAutoplay(); });
  document.getElementById('next').addEventListener('click', () => { goTo(index + 1); restartAutoplay(); });

  restartAutoplay();
}

function initRunawayNo() {
  const noBtn = document.getElementById('no-btn');
  const yesBtn = document.getElementById('yes-btn');
  if (!noBtn || !yesBtn) return;

  const dodges = ['No', 'Are you sure?', 'Really though?', 'Think again 🥺', "You can't catch me!", 'Okay, only yes exists 😌'];
  let count = 0;

  function spawnPoof() {
    const rect = noBtn.getBoundingClientRect();
    const poof = document.createElement('span');
    poof.className = 'poof';
    poof.textContent = randomFrom(['💨', '😵', '💤']);
    poof.style.left = `${rect.left + rect.width / 2}px`;
    poof.style.top = `${rect.top}px`;
    document.body.appendChild(poof);
    setTimeout(() => poof.remove(), 700);
  }

  function runAway() {
    count += 1;
    spawnPoof();

    const growFactor = Math.min(1 + count * 0.14, 1.9);
    yesBtn.style.transform = `scale(${growFactor})`;
    yesBtn.classList.remove('grow');
    void yesBtn.offsetWidth;
    yesBtn.classList.add('grow');

    if (count >= dodges.length) {
      noBtn.style.opacity = '0';
      noBtn.style.pointerEvents = 'none';
      return;
    }

    noBtn.textContent = dodges[count];
    noBtn.classList.add('dodging');
    const pad = 24;
    const w = noBtn.offsetWidth;
    const h = noBtn.offsetHeight;
    const x = pad + Math.random() * Math.max(window.innerWidth - w - pad * 2, 1);
    const y = pad + Math.random() * Math.max(window.innerHeight - h - pad * 2, 1);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.transform = `rotate(${(Math.random() * 20 - 10).toFixed(1)}deg)`;
  }

  noBtn.addEventListener('pointerenter', runAway);
  noBtn.addEventListener('click', runAway);
  noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); runAway(); }, { passive: false });

  yesBtn.addEventListener('click', celebrate);
}

function celebrate() {
  const questionCard = document.getElementById('question-card');
  const certificate = document.getElementById('certificate');
  if (!questionCard || !certificate) return;

  questionCard.style.display = 'none';
  certificate.classList.add('show');
  launchConfetti();
  setTimeout(launchConfetti, 700);
  setTimeout(launchConfetti, 1400);
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ffb7c9', '#ffd6b0', '#d9ccff', '#c9ecd8', '#ff8fab', '#ffe9a8'];
  const confettiEmoji = ['💖', '✨', '🎉', '💕', '🌸', '⭐'];
  const pieces = Array.from({ length: 150 }, () => {
    const isEmoji = Math.random() < 0.3;
    return {
      x: Math.random() * canvas.width,
      y: -30 - Math.random() * canvas.height * 0.4,
      w: 6 + Math.random() * 8,
      h: 8 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: isEmoji ? randomFrom(confettiEmoji) : null,
      size: 16 + Math.random() * 14,
      vy: 2.5 + Math.random() * 4,
      vx: -1.5 + Math.random() * 3,
      rot: Math.random() * Math.PI * 2,
      vr: -0.12 + Math.random() * 0.24,
    };
  });

  const started = performance.now();

  function frame(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.emoji) {
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    });
    if (now - started < 3500) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  requestAnimationFrame(frame);
}

initFloaties();
initSparkleTrail();
initBuddy();
initEnvelope();
initSlideshow();
initRunawayNo();
