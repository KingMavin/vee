# For Vanny 💌

A progressive website built for one person: Vanessa — **Vanny** — to ask her
the question: *will you officially be my best friend?*

It is deliberately not a slideshow. It is a journey: a locked door, a sealed
envelope, an essay, photographs, a wall of reasons, and a certificate — each
screen revealing a little more than the last.

**Live at:** https://kingmavin.github.io/vee/

---

## The story it tells

We were enemies in SS1. We made up in SS2 — six years ago. Since then:
shared poetry (she loves essays; she is brilliantly intelligent; she hates
maths with her whole heart), dog and cat pictures at 2am, and six years of
the kind of friendship that deserves more than a text message.

The site weaves all of that in: the poem on page one, the essay on page two,
the "Exhibit C" about dogs and cats, the maths riddle at the gate, and a
certificate at the end.

---

## The journey — what each screen contains

### 0. `gate.html` — the locked door 🚪
The site does not open for just anyone. A rhyming riddle stands in the way:

> *"I am the subject she fears and detests, / the reason her calculator
> rests... what does Vanny never want to see again?"*

- The answer is **maths** (variants accepted: math, mathematics).
  Change it in `script.js` under `initGate` → `answers`.
- Wrong answers: the card shakes, a sad *womp* sound plays, and the hint
  escalates three times (the third gives the spelling away).
- Correct answer: a chime plays, the card swings open like a door, and she
  is let through to page one.
- Note: the gate is the front door, not a wall — someone who already knows
  the URL can type `index.html` directly. See *Undecided* below.

### 1. `index.html` — the sealed envelope 💌
- First thing on screen: a closed, bouncing envelope with a pulsing 🌸 wax
  seal. Nothing else is visible until she taps it.
- On tap: the flap folds back, the letter slides out and fades, and the
  page reveals itself.
- The page itself: a greeting card — *"Hey, Vanny."* — a note explaining
  why this site exists, and a four-line poem about the SS1 rivalry and the
  SS2 truce that **types itself out** letter by letter with a blinking
  caret. (The poem text lives in the `data-text` attribute of the `#poem`
  element, so it can be edited like ordinary text.)
- A "Next →" button leads onward.

### 2. `essay.html` — the essay 📝
Because she loves essays, page two *is* one: *"An Essay on Why Vanny Is
the Greatest"*, byline *"by your best friend · graded: A+ (obviously)"*.

- **Introduction** — framing the essay as an honour to write.
- **Chapter One: The Rivalry (SS1)** — the enemy era, played for laughs.
- **Chapter Two: The Treaty of SS2** — the truce, six years ago.
- **Chapter Three: The Evidence** — her intelligence, her essays, her
  words, *Exhibit C: her flawless taste in dogs and cats*, and the maths
  joke ("some subjects are simply beneath a poet").
- **Conclusion** — "Vanny is the greatest. Peer-reviewed. Unanimous."
- A red **A+ stamp** slams onto the corner shortly after load.
- Footnote: *"This essay contains zero mathematical equations, as
  requested."*
- Chapter headings fill with highlighter on hover.

### 3. `memories.html` — the slideshow 📸
"Us, In Pictures" — a polaroid slideshow of six placeholder slides.

- Each slide: a polaroid frame (tilted, tape shadows) with a handwritten
  caption beneath — favourite photo, the truce day, *pretending to do
  maths*, poetry night, *the dog & cat pics you send at 2am*, six years
  and counting.
- Autoplays every 4 seconds; ← → arrows and clickable dots for manual
  control; autoplay pauses while the tab is hidden.
- Photos are **placeholders on purpose** — real pictures get dropped in
  later (see *Editing* below).

### 4. `reasons.html` — the reasons wall 🏆
"Reasons Vanny Is the Best" — 24 reasons on two marquee rows scrolling in
opposite directions (one reasons list, staggered so the rows never
sync up). Chips lift when hovered; the wall pauses on hover.

Reasons live in the `REASONS` array at the top of `script.js` and are
meant to keep growing with real inside jokes.

### 5. `question.html` — the finale 🥺
"Vanny, will you officially be my best friend?"

- A big **YES! 💖** button and a **No** button that refuses to be clicked:
  it dodges the cursor (or the finger) five times, each dodge leaving a
  💨 poof, a *womp* sound, and a more desperate label — *"Are you
  sure?" → "Really though?" → "Think again 🥺" → "You can't catch me!" →
  "Okay, only yes exists 😌"* — while the YES button physically grows
  until No gives up and vanishes.
- On YES: a party horn, three waves of confetti (paper + emoji hearts,
  stars, party poppers, dogs and cats), and the question card is replaced
  by the **Certificate of Official Best Friendship** — seal spinning in,
  both names bouncing in, *"Effective from six years ago, renewable never
  — it's forever."*
- **Her reply, delivered by WhatsApp:** below the certificate is a reply
  box. She writes a poem (or anything), taps **Seal it 💌**, and two
  buttons appear: **Send via WhatsApp 💬** (opens WhatsApp with her
  message pre-written as `💌 A message from the best-friend website:` —
  she just picks the chat and sends) and **Copy text 📋** as a backup.
  The message is also kept in her browser (`localStorage`, key
  `vanny-reply`) so it is waiting for her if she returns.

### — `print.html` — the QR card 🖨️
Not part of the journey. A printable polaroid-style card with a QR code
(`qr.svg`) that opens the site — *"for Vanny, from Mavin 💌"* — for
handing over physically.

---

## Everything built (features)

**Ambience**
- Butterflies: seven CSS-built butterflies (not emoji) with independently
  flapping wings, bodies, and antennae, in four colour morphs (rosa,
  lila, soleil, menthe). They cross the whole screen on their own flight
  paths, bobbing and tilting, entering one edge and flying off the other,
  then re-entering later.
- Falling flowers: 🌸🌷🌼🌺 drifting slowly from top to bottom, swaying
  and tumbling.
- Sparkle cursor trail (✨💖⭐🌸💫🐾) on mouse devices.
- Soft vignette to focus the centre of the screen.

**The buddy** 🐶🐱
- A small mascot in the corner with googly eyes that follow the cursor,
  random blinking, and a squish-and-squeak when clicked. Every few seconds
  it morphs: pink blob → dog (floppy brown ears) → cat (pointed lavender
  ears and whiskers).

**Sound** — all synthesized in the browser by `audio.js` (Web Audio API),
zero audio files:
- 🎵 button (top-left): a gentle music-box melody loop, toggled on/off.
- Boing on button hover, deeper womp on wrong answers and No-dodges,
  party horn on YES, sparkle chime on unlocks and seals.

**Cartoon motion**
- Jelly squash-and-stretch on every button; deep press on tap.
- Page-flip transitions between screens (the page swings away like a
  scrapbook page).
- Cards breathe gently, wobble on hover; stickers spin when clicked;
  polaroids straighten on hover; the step pill wobbles; the essay's A+
  stamps in.

**Cross-cutting**
- Progressive step pills ("step 3 of 5") on every screen.
- Share previews (`og:` tags) on every page for WhatsApp link cards.
- Mobile optimizations: dynamic viewport height, edge-to-edge with
  `theme-color`, touch-action tuning, lighter ambience and smaller
  fixtures on small screens, and full layout reflow.
- `prefers-reduced-motion`: all optional motion, ambience, and the
  typewriter degrade gracefully or switch off.

**Tech notes**
- Pure static HTML/CSS/JS — no build step, no frameworks, no
  dependencies, no network calls except Google Fonts (with system-font
  fallbacks).
- All images are local files in `photos/`; the QR is a committed SVG.
- Hosted free on GitHub Pages from `main`.

---

## Decisions made

1. **Format** — a progressive multi-screen journey (not a single-page
   slideshow): originally 4 steps, expanded to 5 plus the gate.
2. **Style** — cozy scrapbook (polaroids, tape, handwritten fonts, warm
   pastels) blended with playful & loud (confetti, bouncy motion, jokes).
3. **The finale** — big YES plus a runaway No that shrinks away, ending
   in confetti and a certificate.
4. **Photos** — styled placeholders for now, by choice; real pictures
   come later.
5. **Dogs and cats** — woven into the slideshow, the essay (Exhibit C),
   the stickers, the confetti, and the buddy's skin cycle.
6. **The gate** — a riddle only Vanny can answer, answer = maths.
7. **Her reply** — delivered through WhatsApp via a pre-filled message
   (no phone number stored anywhere), with copy-to-clipboard as backup.
8. **Audio** — synthesized in the browser rather than shipping music
   files.
9. **Names** — the certificate signs "Mavin" (taken from the GitHub
   handle) and "Vanny".
10. **Ambience** — the user asked for butterflies flying off-screen and
    slowly falling flowers; the earlier drifting-emoji background was
    removed in their favour.
11. **Delivery** — changes are pushed straight to `main`; GitHub Pages
    serves it.
12. **QR card** — generated and committed (`qr.svg`, `print.html`),
    pointing at the GitHub Pages URL.

## Undecided / open

1. **Real photos** — which pictures, and the captions for each. The
   placeholder slides and their captions are ready to be replaced.
2. **Gate enforcement** — the riddle is the front door, but anyone with
   the URL can bypass it by opening `index.html` directly. Decide whether
   it should be mandatory (a session flag could enforce it).
3. **Music choice** — keep the synthesized music box, or swap in a real
   song that means something to you both (would require an audio file you
   have the right to use).
4. **The friendship counter** — a live "best friends for 6 years, X days,
   Y hours" ticker on the certificate was proposed; it needs the exact
   make-up date from SS2.
5. **More personal text** — the poem, essay, and 24 reasons are written
   from what is known so far; more inside jokes, nicknames, and memories
   would sharpen every line.
6. **Share-preview image** — WhatsApp link cards currently show no
   picture; a generated preview image could be added.
7. **A voice note** — recording a message and embedding it at the finale.
8. **Custom domain** — `kingmavin.github.io/vee` today; a personal domain
   is an option.
9. **The QR card** — whether to actually print it and hand it over, and
   whether the card text should change.
10. **Certificate signature** — confirm "Mavin" is the name to keep, or
    swap in something else.

---

## Editing

- **Photos:** drop pictures into `photos/`, then edit the `PHOTOS` array
  at the top of `script.js` — one entry per slide: `{ src, caption }`.
  Add or remove entries freely; the slideshow adapts.
- **The poem:** `index.html`, the `data-text` attribute on the `#poem`
  element.
- **The essay:** plain text inside `essay.html`.
- **The riddle and its answer:** `initGate` in `script.js` (`answers` and
  `hints`).
- **The reasons:** the `REASONS` array in `script.js`.
- **The certificate and the question:** `question.html`.
- **Butterflies, flowers, sounds, timings:** the constants at the top of
  `script.js` (counts, emoji, colours) and the corresponding animation
  blocks in `styles.css`.

## Running it locally

Download the repo (green **Code** button → **Download ZIP**), unzip, and
open `index.html` — it runs straight in the browser. For the full
experience, serve it: `python3 -m http.server 8000` in the folder, then
visit `http://localhost:8000`. Only the Google Fonts need internet;
everything else works offline.

## File map

```
index.html      step 1 — envelope + typed poem
essay.html      step 2 — the A+ essay
memories.html   step 3 — the photo slideshow
reasons.html    step 4 — the scrolling reasons wall
question.html   step 5 — the question, certificate, WhatsApp reply
gate.html       the door — riddle to enter
print.html      printable QR card
styles.css      all design, animation, and ambience
script.js       all behaviour (slides, gate, sounds, buddy, ambient life)
audio.js        the Web Audio synthesizer (music box + effects)
qr.svg          the QR code
photos/         slideshow images (placeholders for now)
```
