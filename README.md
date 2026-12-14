# bethanyfinesse.com

Bethany Finesse's portfolio + résumé site. One long scroll:
**landing → about → what i do → designs → projects → let's talk**, plus two case-study pages
(`/work/cafe-luna`, `/projects/budget-buddy`).

React + TypeScript + Vite. Fonts are self-hosted (Bagel Fat One + Space Mono), so there's nothing external to load.

## run it
```bash
npm install      # once
npm run dev      # → http://localhost:5173
```

## the only things left to do
1. **Add pictures**: see [`public/images/IMAGES.md`](public/images/IMAGES.md) for every filename.
2. **Check your links**: in `src/content.ts`, replace the guessed email, LinkedIn and Instagram.
3. **Add `public/resume.pdf`.**

## put it online (Netlify — recommended, the contact form works with zero setup)
1. Push to GitHub: `git add -A && git commit -m "production site" && git push`
2. Go to app.netlify.com → **Add new site → Import from Git** → pick `bethany-finesse.com`.
   The build settings are already in `netlify.toml` (build `npm run build`, publish `dist`).
3. Messages from the contact form show up under **Site → Forms**. Turn on email notifications there.
4. **Domain management** → add `bethanyfinesse.com`.

Vercel also works (`vercel.json` is included). The form would then need a service like Formspree:
set `VITE_FORM_ENDPOINT` to its URL in the Vercel environment variables.

## where things live
- `src/content.ts`: every word, link, job, project
- `src/sections/`: one file per section
- `src/pages/Pages.tsx`: case-study pages + 404
- `src/styles.css`: all styling + animations (respects "reduce motion")
