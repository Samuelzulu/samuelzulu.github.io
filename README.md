# Samuel Zulu — Portfolio

Personal portfolio for Samuel Zulu, computer science student at Concordia
University in Montréal. Built like a record sleeve: a tracklist of work, a
portrait in duotone, and a small drum machine because music is the constant.

Live: https://samuelzulu.github.io

---

## Stack

- **HTML5** — semantic, multi-page, no build step
- **CSS3** — custom design tokens, fluid type, grid/flex layout, dark art direction
- **JavaScript** — vanilla; no frameworks, no dependencies
- **Web Audio API** — the pocket sequencer (oscillators + noise, no samples)
- **Git & GitHub Pages** — version control and hosting

Type is Instrument Serif, Space Grotesk and JetBrains Mono, loaded from Google
Fonts. Everything else is hand-written.

---

## Structure

```
├── index.html        Home — hero, selected work tracklist, about, stack, studio, contact
├── projects.html     Full archive — nine projects as sleeve cards
├── about.html        Bio, education, skills, off the clock
├── contact.html      Contact links + FormSubmit form
├── css/styles.css    The whole design system
├── js/main.js        Menu, reveals, accordions, EQ, sequencer, skill popovers
└── assets/           Résumé PDF, portrait, favicons
```

---

## Run locally

No build step. Serve the folder, e.g.:

```sh
python3 -m http.server 4321 --bind 127.0.0.1
```

Then open http://127.0.0.1:4321.

---

## Notes

- **Pocket studio** (homepage): a 16-step kick/snare/hat/bass sequencer. Audio
  only starts on play — never autoplays — and stops when the tab is hidden.
- **Skill popovers** (about page): powered by the `SKILL_PROJECTS` object at the
  bottom of `js/main.js`; edit there to change what each skill shows.
- **Contact form**: FormSubmit, posting to the Gmail address in `contact.html`.
  The `_next` redirect points at the GitHub Pages URL.
- **Portrait**: `assets/images/profile-web.jpg` is a resized copy of the original
  `profile.jpg` (kept at full resolution).

---

## Contact

- GitHub: https://github.com/Samuelzulu
- LinkedIn: https://www.linkedin.com/in/samuel-zulu-51141b249/
- Email: samuel.zulu.dev@gmail.com

© 2026 Samuel Zulu
