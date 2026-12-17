# Namfua

NGO website for empowering women, youth and children through education and health.

Stack: React 18 + TypeScript + Vite.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build

prod
npm run build 
 npx wrangler deploy
 npx wrangler tail namfua-frontend
```

## What is built so far

- Static navbar (logo, links, black pill button)
- Floating frosted navbar that drops in after you scroll down
- Hero with crossfading, slowly zooming background images, big two-line headline
  (white + gold), small text, glass CTA button and animated notification cards
- All links are non-clickable placeholders for now

## Add your photos

Drop four images in `public/images/` named `slide-1.jpg` ... `slide-4.jpg`
(landscape, at least 1920px wide). Until then a coloured gradient shows instead.
Edit headlines, text and cards in `src/data/slides.ts`.
