# bethany.com

Bethany Finesse's portfolio + résumé site. One long scroll, one continuous velvet background:

**landing → about → what i do → designs → projects → let's talk**

Built with React + TypeScript + Vite. Design source: Figma file, page "SITE — one long scroll (final order)".

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Where things live

| What | Where |
| --- | --- |
| All copy (bio, roles, projects, links) | `src/content.ts` |
| Colors, fonts, spacing | top of `src/styles.css` (`:root`) |
| Each section | `src/sections/*.tsx` |
| Nav (pinned, selector follows the section on screen) | `src/components/Nav.tsx` |
| The olive selector | `src/components/Selector.tsx` |
| Chrome devices | `src/components/Device.tsx` |

## Images to drop in `/public`

Export these from Figma (PNG, transparent where it's a cutout):

- `images/texture.jpg`: the velvet background (tiles down the page)
- `images/hero.png`: landing photo
- `images/about.png`: about photo
- `images/phone.png`: hanging phone + cord
- `images/badge-lanyard.png`: badge lanyard + clasp
- `images/cafe-luna-before.png`, `images/cafe-luna-after.png`: before/after slider
- `images/designs/<slug>.png`: one per design (`tour-posters`, `cafe-luna`, `bloom-studio`, `budget-buddy-app`)
- `images/stickers/`: `zebra-star.png`, `leopard-star.png`, `burgundy-button.png`, `trophy.png`
- `resume.pdf`: your résumé

## To do

- [ ] Real email + social links in `src/content.ts`
- [ ] Reply time ("[ x days ]")
- [ ] Contact form: create a free Formspree (or similar) form, put its URL in a `.env` file as `VITE_FORM_ENDPOINT=...`
- [ ] Case study pages (`/case-study/cafe-luna`, Budget Buddy)
- [ ] Real logos in the skills row
