# For Vanny 💌

A little progressive website: four pages, each revealing a bit more, ending
with the big question — *will you officially be my best friend?*

## The journey

1. `index.html` — a hello note with a poem about your story
2. `essay.html` — "An Essay on Why Vanny Is the Greatest" (zero maths, as requested)
3. `memories.html` — the photo slideshow
4. `question.html` — the big question, a runaway "No" button, confetti, and an
   official Best Friend certificate when she says yes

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

## Personalizing the text

- Names, the poem, and the essay live directly in `index.html`, `essay.html`,
  and `question.html` — just edit the words between the tags.
- The certificate signature on `question.html` says "Mavin" — change it if
  you'd like a different name there.

## Hosting it (free)

The easiest option is GitHub Pages: in the repo, go to
**Settings → Pages**, choose your main branch, and save. GitHub gives you a
link like `https://kingmavin.github.io/vee/` to send her.
