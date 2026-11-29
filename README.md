# alexanderlehnbom.com

Portfolio site of Alexander Lehnbom, support & automation manager. It sits on the screen of an old TV: a press-start title screen, a pixel trail runner on an endless mountain trail, a console-style main menu, and each section of the portfolio in its own window.

![The home screen: a pixel runner on a mountain trail inside a retro TV](docs/redesign/2-home.jpg)

Live at [alexanderlehnbom.com](https://alexanderlehnbom.com).

## Editing the content

Every word a visitor reads is in [`src/profile.js`](src/profile.js): the headline, high scores, about, builds, side quest, experience, skills, education, projects and contact links. Builds, experience, skills, projects and the high scores hide themselves when their list is empty. The résumé is `public/resume.pdf`, and `RESUME_URL = null` hides the résumé buttons.

## How it's built

A Create React App project, with plain CSS and no UI framework.

| File | What it does |
|---|---|
| `src/components/Tube.js` | The TV: bezel, curved glass and scanlines. The page scrolls inside the screen. Number keys 1–8 change channel with a burst of static, and an on-screen display follows your scroll. |
| `src/components/Boot.js` | The press-start title screen. Any key, click or tap starts it, and it starts by itself after 6 s. It shows once per browser session and never for reduced-motion users. |
| `src/components/Scene.js` | The home screen side-scroller: three-layer parallax ridges and a two-frame pixel runner that jumps on click, tap or ↑ / W. |
| `src/components/Work.js` | Everything below the home screen: main menu, high scores and the section windows. |
| `src/components/PixelIcon.js` | Menu sprites, drawn as text grids (one character per pixel) and rendered to SVG. |
| `src/components/PixelText.js` | Sets `&` and `%` in the text font, because the pixel font draws them as € and Z. |
| `src/channels.js` | Which section is on which channel, and the order of the menu tiles. |
| `src/index.css` | All styles. The fonts are Silkscreen for pixel headings and IBM Plex Mono for body text, both from Google Fonts. |

Every animation stops when the visitor's system asks for reduced motion.

## Running it

```sh
npm ci
npm start        # dev server on http://localhost:3000
npm run build    # production build in build/
```

## Deploying

GitHub Actions deploys to Firebase Hosting:

- Every pull request builds to a temporary preview channel, and a bot comments the preview link on the PR.
- Merging to `master` deploys to the live site.

There's nothing to deploy by hand.
