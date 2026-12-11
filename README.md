# For Vanny 💌

A progressive website for asking your best friend the big question.
She has to *earn* it: a riddle, an essay, a slideshow, a wall of reasons,
and a certificate at the end.

## The journey

0. `gate.html` — a locked door with a riddle only Vanny can answer
   (the answer is **maths** — change it in `script.js` under `initGate`)
1. `index.html` — a sealed envelope to open, then a note with a poem that
   types itself out
2. `essay.html` — "An Essay on Why Vanny Is the Greatest", stamped A+
3. `memories.html` — the polaroid photo slideshow
4. `reasons.html` — an auto-scrolling wall of reasons she's the best
5. `question.html` — the big question, a runaway "No" button that loses to
   the growing YES button, confetti, an official certificate, and a reply
   box where she can leave a message

Plus `print.html` — a printable QR-code card that links to the site.

## The soundtrack & sounds

All audio is synthesized in the browser by `audio.js` — no files needed.
The 🎵 button (top-left) toggles a music-box loop. Buttons boing, the
runaway "No" womps, and YES gets a party horn.

## Adding your real photos

1. Drop your pictures into the `photos/` folder (e.g. `photo-1.jpg`).
2. Open `script.js` and edit the `PHOTOS` list at the top:

```js
const PHOTOS = [
  { src: 'photos/photo-1.jpg', caption: 'our favourite photo together 📸' },
  ...
];
```

Each entry is one slide: change `src` to your file name and `caption` to
whatever you want written under the polaroid. Add or remove entries freely —
the slideshow adapts automatically.

## Personalizing

- Names, the poem (`data-text` on the poem in `index.html`), the essay, the
  riddle, the reasons list (`REASONS` in `script.js`), and the certificate
  all live in plain HTML/JS — edit the words between the tags.
- Her reply on the last page is saved in her browser's localStorage under
  the key `vanny-reply` — ask her to show you the screen, or have her send
  a screenshot.

## Hosting

GitHub Pages: **Settings → Pages** → deploy from `main`. The site lives at
`https://kingmavin.github.io/vee/` — that same URL is what the QR code
(`qr.svg` / `print.html`) points to.
