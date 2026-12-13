# Motif Explorer

A searchable gallery for 18 songket motifs: ten GAN outputs and eight dataset photos. Filters, keyboard dialog, and empty states are included.

Live demo: https://irfandroid.github.io/demos/motif-explorer/

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Phosphor icons.

## Run

```bash
npm install
npm run dev
npm run build
```

## Notes

- Images live in `public/motif`, copied from the thesis dataset.
- The dialog closes on Escape and returns focus to the card that opened it.
- Motif metadata lives in `src/data/motifs.ts`.
