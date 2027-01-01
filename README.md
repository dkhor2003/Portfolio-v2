# Portfolio v2

My portfolio, built around one 3D globe that follows you down the page.

**Live site:** https://dylan-khor-portfolio-v2.vercel.app

![The home page: my name in large type, with the globe between the two words](src/assets/projects/portfolio_v2.webp)

## Run it

You need Node 20 or newer.

```sh
npm install
npm run dev
```

`npm run build` type-checks and builds the site into `dist/`, and `npm run preview` serves that build.

The contact form sends through [EmailJS](https://www.emailjs.com). Copy `.env.example` to `.env`, fill in the three keys and restart the dev server. Without them everything else works, but sending a message fails.

## How the globe works

There is a single canvas behind the page, drawn with React Three Fiber.

- **Position:** a section asks for the globe with an empty `<div data-globe="name">`. CSS sizes and places that box, and the globe moves to it as you scroll. `src/globe/stages.ts` sets which way it faces in each section.
- **Day and night:** the lit side matches where the sun is right now, and cities light up on the dark side.
- **Land:** the dots and coastlines come from Natural Earth data, packed into `src/globe/land.bin` by `node scripts/build-land.mjs`.
- **Loading:** Three.js loads after the text. Without WebGL, or if the globe fails to load, the page works without it. Visitors who prefer reduced motion get a still globe.

## Where things are

| Path | What's there |
| --- | --- |
| `src/data/` | The text: journey, projects and skills |
| `src/components/` | The sections of the home page |
| `src/pages/` | Home, latte art and the 404 page |
| `src/globe/` | Everything 3D |
| `src/assets/latte_art/` | Latte photos. Drop one in and it appears in the gallery |

Built with TypeScript, React, Three.js, Tailwind CSS and Vite. Hosted on Vercel.
