const PHOTOS = [
  { src: 'photos/photo-1.svg', caption: 'our favourite photo together 📸' },
  { src: 'photos/photo-2.svg', caption: 'the day we stopped being enemies 🕊️' },
  { src: 'photos/photo-3.svg', caption: 'you pretending to do maths 📐' },
  { src: 'photos/photo-4.svg', caption: 'poetry night 🖊️' },
  { src: 'photos/photo-5.svg', caption: 'the dog & cat pics you send at 2am 🐶🐱' },
  { src: 'photos/photo-6.svg', caption: 'six years and counting ⏳' },
];

const REASONS = [
  'she turned an enemy into a home',
  'her essays could make a stone cry',
  'six years of putting up with me',
  'she loves dogs AND cats — perfectly balanced',
  'her brain? massive. her maths? cancelled',
  'she quotes poems at exactly the right moment',
  'she survived SS1 with me as her enemy',
  'she never let the truce go cold',
  'her laugh should be indexed and annotated',
  'she reads long books and actually finishes them',
  'she sends dog pics at 2am like a true scholar',
  'she argues with logic AND feelings',
  'cats trust her instantly',
  'she makes peace look easy',
  'she calls me out with footnotes',
  'six years, zero boring days',
  'her comebacks are peer-reviewed',
  'she proofreads life itself',
  'dogs choose her. every time.',
  'she still uses full punctuation in texts (a legend)',
  'her playlist goes poetry to chaos in one skip',
  'she kept every promise since SS2',
  'she made rivalry retroactive denial an art form',
  'the maths thing. (it is endearing.)',
];

const FLOWERS = ['🌸', '🌷', '🌼', '🌺'];
const BUTTERFLY_SKINS = ['rosa', 'lila', 'soleil', 'menthe'];
const SPARKLE_EMOJI = ['✨', '💖', '⭐', '🌸', '💫', '🐾'];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function initAmbient() {
  if (prefersReducedMotion) return;
  const container = document.createElement('div');
  container.className = 'ambient';
  document.body.appendChild(container);

  const smallScreen = window.matchMedia('(max-width: 640px)').matches;
  const butterflyCount = smallScreen ? 4 : 7;
  const flowerCount = smallScreen ? 7 : 12;

  for (let i = 0; i < butterflyCount; i += 1) {
    const butterfly = document.createElement('div');
    butterfly.className = 'butterfly' + (Math.random() < 0.5 ? ' reverse' : '');
    butterfly.innerHTML = `
      <div class="bob" style="animation-delay: ${(-Math.random() * 3.6).toFixed(2)}s;">
        <div class="bfly ${randomFrom(BUTTERFLY_SKINS)}" style="scale: ${(0.7 + Math.random() * 0.6).toFixed(2)};">
          <span class="wing left"></span>
          <span class="wing right"></span>
          <span class="body"></span>
          <span class="antenna left"></span>
          <span class="antenna right"></span>
        </div>
      </div>`;
    butterfly.style.top = `${8 + Math.random() * 68}vh`;
    butterfly.style.animationDuration = `${17 + Math.random() * 14}s`;
    butterfly.style.animationDelay = `${-Math.random() * 28}s`;
    container.appendChild(butterfly);
  }

  for (let i = 0; i < flowerCount; i += 1) {
    const flower = document.createElement('span');
    flower.className = 'flower';
    flower.textContent = randomFrom(FLOWERS);
    flower.style.left = `${Math.random() * 96}vw`;
    flower.style.fontSize = `${13 + Math.random() * 12}px`;
    flower.style.animationDuration = `${15 + Math.random() * 13}s`;
    flower.style.animationDelay = `${-Math.random() * 24}s`;
    container.appendChild(flower);
  }
}

let boingCooldown = 0;

function playBoing() {
  const now = performance.now();
  if (now - boingCooldown < 350) return;
  boingCooldown = now;
  VibeAudio.boing();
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

function spawnEmojiBurst(x, y, text) {
  const burst = document.createElement('span');
  burst.className = 'sparkle';
  burst.textContent = text;
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 850);
}

const BUDDY_SKINS = ['blob', 'dog', 'cat'];

function initBuddy() {
  const buddy = document.createElement('div');
  buddy.className = 'buddy';
  buddy.setAttribute('aria-hidden', 'true');
  buddy.innerHTML = `
    <span class="ear left"></span>
    <span class="ear right"></span>
    <span class="whisker left"></span>
    <span class="whisker right"></span>
    <span class="eye left"><span class="pupil"></span></span>
    <span class="eye right"><span class="pupil"></span></span>
    <span class="mouth"></span>
    <span class="blush left"></span>
    <span class="blush right"></span>`;
  document.body.appendChild(buddy);

  const pupils = buddy.querySelectorAll('.pupil');

  function blink() {
    buddy.classList.add('blink');
    setTimeout(() => {
      buddy.classList.remove('blink');
      if (Math.random() < 0.25) {
        setTimeout(() => {
          buddy.classList.add('blink');
          setTimeout(() => buddy.classList.remove('blink'), 100);
        }, 170);
      }
    }, 110);
  }

  if (prefersReducedMotion) {
    setInterval(blink, 4200);
    return;
  }

  let pointerX = null;
  let pointerY = null;
  let lastPointerAt = 0;

  document.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    lastPointerAt = performance.now();
  }, { passive: true });

  let buddyRect = buddy.getBoundingClientRect();
  window.addEventListener('resize', () => {
    buddyRect = buddy.getBoundingClientRect();
  }, { passive: true });

  const MAX_OFFSET = 3.4;
  let pupilX = 0;
  let pupilY = 0;

  function frame(now) {
    let targetX = 0;
    let targetY = 0;

    if (pointerX !== null && now - lastPointerAt < 2600) {
      const centerX = buddyRect.left + buddyRect.width / 2;
      const centerY = buddyRect.top + buddyRect.height / 2;
      const dx = pointerX - centerX;
      const dy = pointerY - centerY;
      const distance = Math.hypot(dx, dy) || 1;
      const reach = MAX_OFFSET * Math.min(1, distance / 70);
      targetX = (dx / distance) * reach;
      targetY = (dy / distance) * reach;
    } else {
      targetX = Math.sin(now * 0.0007) * 2.1;
      targetY = Math.cos(now * 0.00053) * 1.6;
    }

    pupilX += (targetX - pupilX) * 0.13;
    pupilY += (targetY - pupilY) * 0.13;

    pupils.forEach((pupil) => {
      pupil.style.transform = `translate3d(${pupilX.toFixed(2)}px, ${pupilY.toFixed(2)}px, 0)`;
    });

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  function scheduleBlink() {
    setTimeout(() => {
      blink();
      scheduleBlink();
    }, 2600 + Math.random() * 3000);
  }
  scheduleBlink();

  let skinIndex = 0;
  setInterval(() => {
    skinIndex = (skinIndex + 1) % BUDDY_SKINS.length;
    buddy.classList.remove('blob', 'dog', 'cat');
    buddy.classList.add(BUDDY_SKINS[skinIndex]);
  }, 7000);

  buddy.addEventListener('click', () => {
    const buddyRectNow = buddy.getBoundingClientRect();
    spawnEmojiBurst(buddyRectNow.left + buddyRectNow.width / 2, buddyRectNow.top, '💕');
    VibeAudio.sparkle();
    blink();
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

function initMusicButton() {
  const btn = document.createElement('button');
  btn.className = 'music-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Toggle music');
  btn.textContent = '🎵';
  btn.addEventListener('click', () => {
    const playing = VibeAudio.toggleMusic();
    btn.textContent = playing ? '🔊' : '🎵';
    btn.classList.toggle('playing', playing);
  });
  document.body.appendChild(btn);
}

function initTypewriter() {
  const poem = document.getElementById('poem');
  if (!poem) return;
  const text = poem.dataset.text || '';
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.textContent = '|';
  poem.textContent = '';
  poem.appendChild(caret);

  if (prefersReducedMotion) {
    poem.textContent = text;
    poem.appendChild(caret);
    return;
  }

  let index = 0;
  const typer = setInterval(() => {
    if (index >= text.length) {
      clearInterval(typer);
      return;
    }
    caret.insertAdjacentText('beforebegin', text[index]);
    index += 1;
  }, 42);
}

function initEnvelope() {
  const overlay = document.getElementById('envelope-overlay');
  const envelope = document.getElementById('envelope');
  const page = document.querySelector('.page');
  if (!overlay || !envelope || !page) {
    initTypewriter();
    return;
  }

  page.classList.add('locked');

  envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) return;
    VibeAudio.boing();
    envelope.classList.add('open');
    setTimeout(() => {
      overlay.classList.add('open');
      page.classList.remove('locked');
      page.style.animation = 'none';
      void page.offsetWidth;
      page.style.animation = '';
      setTimeout(initTypewriter, 500);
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

  document.getElementById('prev').addEventListener('click', () => { playBoing(); goTo(index - 1); restartAutoplay(); });
  document.getElementById('next').addEventListener('click', () => { playBoing(); goTo(index + 1); restartAutoplay(); });

  restartAutoplay();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(timer);
    else restartAutoplay();
  });
}

function initReasonsWall() {
  const trackA = document.getElementById('reasons-track-a');
  const trackB = document.getElementById('reasons-track-b');
  if (!trackA || !trackB) return;

  const buildTrack = (track, offset) => {
    const items = [...REASONS.slice(offset), ...REASONS.slice(0, offset)];
    [...items, ...items].forEach((reason, i) => {
      const chip = document.createElement('span');
      chip.className = 'reason-chip';
      chip.textContent = `${i % items.length + 1}. ${reason}`;
      track.appendChild(chip);
    });
  };

  buildTrack(trackA, 0);
  buildTrack(trackB, 12);
}

function initGate() {
  const input = document.getElementById('gate-answer');
  const button = document.getElementById('gate-btn');
  const hint = document.getElementById('gate-hint');
  const card = document.getElementById('gate-card');
  if (!input || !button || !hint || !card) return;

  const answers = ['maths', 'math', 'mathematics'];
  const hints = [
    'nope 😏 she would LOVE that one. think worse.',
    'cold. it is the reason her calculator collects dust.',
    'hint: m-a-t-h-s. yes, we speak its name only here.',
  ];
  let misses = 0;

  function attempt() {
    const value = input.value.trim().toLowerCase();
    if (answers.includes(value)) {
      VibeAudio.sparkle();
      hint.textContent = 'correct. the door knows you now. ✨';
      card.classList.add('door-open');
      setTimeout(() => { window.location.href = 'index.html'; }, 1100);
      return;
    }
    VibeAudio.womp();
    misses += 1;
    hint.textContent = hints[Math.min(misses - 1, hints.length - 1)];
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    input.select();
  }

  button.addEventListener('click', attempt);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') attempt();
  });
}

function initRunawayNo() {
  const noBtn = document.getElementById('no-btn');
  const yesBtn = document.getElementById('yes-btn');
  if (!noBtn || !yesBtn) return;

  const dodges = ['No', 'Are you sure?', 'Really though?', 'Think again 🥺', "You can't catch me!", 'Okay, only yes exists 😌'];
  let count = 0;

  function spawnPoof() {
    const rect = noBtn.getBoundingClientRect();
    spawnEmojiBurst(rect.left + rect.width / 2, rect.top, randomFrom(['💨', '😵', '💤']));
  }

  function runAway() {
    count += 1;
    spawnPoof();
    VibeAudio.womp();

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

  yesBtn.addEventListener('click', () => {
    VibeAudio.horn();
    celebrate();
  });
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

function initReplyBox() {
  const box = document.getElementById('reply-box');
  const save = document.getElementById('reply-save');
  const show = document.getElementById('reply-show');
  const actions = document.getElementById('reply-actions');
  const waLink = document.getElementById('reply-whatsapp');
  const copyBtn = document.getElementById('reply-copy');
  if (!box || !save || !show || !actions || !waLink || !copyBtn) return;

  const shareText = (msg) => `💌 A message from the best-friend website:\n\n${msg}`;

  function revealActions(msg) {
    waLink.href = `https://wa.me/?text=${encodeURIComponent(shareText(msg))}`;
    actions.classList.remove('hidden');
  }

  const saved = localStorage.getItem('vanny-reply');
  if (saved) {
    box.value = saved;
    revealActions(saved);
    show.textContent = 'your message is sealed and kept — send it whenever you like. 💌';
  }

  save.addEventListener('click', () => {
    const value = box.value.trim();
    if (!value) {
      show.textContent = 'write something first, poet 🖊️';
      return;
    }
    localStorage.setItem('vanny-reply', value);
    VibeAudio.sparkle();
    revealActions(value);
    show.textContent = 'sealed! now send it to me on WhatsApp 👇';
    spawnEmojiBurst(window.innerWidth / 2, window.innerHeight / 2, '💌');
  });

  copyBtn.addEventListener('click', async () => {
    const value = box.value.trim();
    try {
      await navigator.clipboard.writeText(shareText(value));
      copyBtn.textContent = 'copied! ✅';
    } catch {
      copyBtn.textContent = 'copy failed 😅';
    }
    setTimeout(() => { copyBtn.textContent = 'Copy text 📋'; }, 2000);
  });
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ffb7c9', '#ffd6b0', '#d9ccff', '#c9ecd8', '#ff8fab', '#ffe9a8'];
  const confettiEmoji = ['💖', '✨', '🎉', '💕', '🌸', '⭐', '🐶', '🐱'];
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

function initPageFlips() {
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || !href.endsWith('.html')) return;
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      playBoing();
      const page = document.querySelector('.page');
      if (page && !prefersReducedMotion) {
        page.classList.add('flip-out');
        setTimeout(() => { window.location.href = href; }, 480);
      } else {
        window.location.href = href;
      }
    });
  });
}

function initButtonSounds() {
  document.addEventListener('pointerenter', (event) => {
    if (event.target.closest && event.target.closest('.btn')) playBoing();
  }, true);
}

initAmbient();
initSparkleTrail();
initBuddy();
initMusicButton();
initEnvelope();
initSlideshow();
initReasonsWall();
initGate();
initRunawayNo();
initReplyBox();
initPageFlips();
initButtonSounds();
