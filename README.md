# Kannan C — Developer Portfolio

A portfolio built with React, Vite and Framer Motion. The build output is static files, so GitHub Pages can host it with no server.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

`dist/index.html` cannot be opened by double-clicking. Use `npm run preview`.

## Project structure

```
index.html              SEO metadata and page shell
vite.config.js          GitHub Pages base path
scripts/prerender.js    Writes the page text into the built HTML
public/                 Images, icons, social preview, 404 page, robots.txt
src/App.jsx             Page composition
src/components/         One component per section, plus shared pieces
src/data/site.js        Your links, photo and education details
src/data/content.js     Text and skills
src/hooks/              Media query and active-section hooks
src/styles.css          Design tokens, layout and responsive rules
.github/workflows/      Automatic deployment
```

## Fill in your details

Edit `src/data/site.js`:

| Setting | Example |
| --- | --- |
| `email` | `you@example.com` |
| `github` | `https://github.com/your-username` |
| `linkedin` | `https://www.linkedin.com/in/your-profile` |
| `photo` | `assets/profile.jpg`, with the file in `public/assets/` (square, under 150 KB) |
| `institution`, `graduation` | shown under your degree when set |
| `resume` | `assets/resume.pdf`, with the file in `public/assets/`; adds a Download Resume button |

Empty values show as "Not added yet", so fill them in before sharing the link. Everything in the site is public.

In `src/data/content.js`, each skill has a level: `used` (used in your work or projects), `kit` (also in your toolkit) or `learn` (still learning). Check each one against your real experience.

## Deploy to GitHub Pages

Live address: <https://kannanofficial179.github.io/Portfolio/>

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (needed once).
2. Open the **Actions** tab. If a run failed because Pages was not yet enabled, choose **Re-run all jobs**.

Every push to `main` rebuilds and redeploys. The workflow sets the base path and fills in the SEO and social preview URLs, so renaming the repository or adding a custom domain also works. To serve from `https://kannanofficial179.github.io/` instead, rename the repository to `kannanofficial179.github.io`.

Do not use "Deploy from a branch": the repository holds source code, not the built site.

## Before you publish

The site names your employer and describes internal projects in general terms, with illustrations rather than screenshots. Confirm your employer is comfortable with that, and never commit company code, data, screenshots or internal addresses to this repository.

## Accessibility and performance

- Semantic landmarks, skip link, visible keyboard focus, labelled controls.
- With "reduce motion" enabled, movement and the loading screen are turned off.
- The hero canvas pauses when off screen or in a background tab.
- The page is pre-rendered, so text is readable without JavaScript.

## Credits

Fonts: Bricolage Grotesque and Instrument Sans, SIL Open Font License (`src/assets/fonts/`). Technology logos: Devicon, MIT licence (`public/assets/tech/`); the logos remain trademarks of their owners.
