# Happy Birthday, Grandma 🌸

A small, warm, one-page birthday website made by Chisomo for her grandmother.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and a couple of
shadcn/ui-style components. No login, no database — just a page.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing the message

Everything lives in `app/page.tsx` — the hero title, the birthday message,
the three appreciation cards, and the closing wish are all plain text in
that file, so it's easy to personalize further.

The photo is at `public/chisomo.jpg`. Swap in a different image with the
same filename to change the picture in the hero.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default settings (Framework Preset: Next.js) and click Deploy.

That's it — Vercel will build and host the site automatically.
