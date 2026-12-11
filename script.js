const PHOTOS = [
  { src: 'photos/photo-1.svg', caption: 'our favourite photo together 📸' },
  { src: 'photos/photo-2.svg', caption: 'the day we stopped being enemies 🕊️' },
  { src: 'photos/photo-3.svg', caption: 'you pretending to do maths 📐' },
  { src: 'photos/photo-4.svg', caption: 'poetry night 🖊️' },
  { src: 'photos/photo-5.svg', caption: 'the selfie you send at 2am 🌙' },
  { src: 'photos/photo-6.svg', caption: 'six years and counting ⏳' },
];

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

  const dodges = ['No', 'Are you sure?', 'Really though?', 'Think again 🥺', 'You can\'t catch me!', 'Okay, only yes exists 😌'];
  let count = 0;

  function runAway() {
    count += 1;
    if (count >= dodges.length) {
      noBtn.style.opacity = '0';
      noBtn.style.pointerEvents = 'none';
      yesBtn.style.transform = 'scale(1.25)';
      return;
    }
    noBtn.textContent = dodges[count];
    noBtn.classList.add('dodging');
    const pad = 24;
    const w = noBtn.offsetWidth;
    const h = noBtn.offsetHeight;
    const x = pad + Math.random() * Math.max(window.innerWidth - w - pad * 2, 1);
    const y = pad + Math.random() * Math.max(window.innerHeight - h - pad * 2, 1);
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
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
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 6 + Math.random() * 8,
    h: 8 + Math.random() * 10,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2.5 + Math.random() * 4,
    vx: -1.5 + Math.random() * 3,
    rot: Math.random() * Math.PI * 2,
    vr: -0.12 + Math.random() * 0.24,
  }));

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
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (now - started < 3500) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  requestAnimationFrame(frame);
}

initSlideshow();
initRunawayNo();
