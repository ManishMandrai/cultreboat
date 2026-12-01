# Cultre Boat: Website Rebuild

Rebuild of two pages from [cultreboat.com](https://www.cultreboat.com/) (About and Contact) for the Web Developer Assignment.

**Live site:** 
https://cultreboat-theta.vercel.app/

## Tech stack

- Next.js 14 (App Router, JavaScript)
- Tailwind CSS
- react-icons
- Formspree (contact form)

## Pages

| Route | Description |
|---|---|
| `/about` | About page (`/` redirects here) |
| `/contact` | Contact page with form |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment variables

Create `.env.local`:

```
NEXT_PUBLIC_FORMSPREE_URL=https://formspree.io/f/YOUR_FORM_ID
```

## What I changed and why

- **Readability:** Replaced the condensed all-caps display font with Bricolage Grotesque (headings) and Figtree (body).
- **Mobile menu:** Full-screen overlay menu with a hamburger button, Esc to close, and no page scroll behind it.
- **About page:** Added a testimonials section, a "See the work" section and a clear call to action. Kept the wave dividers and the photo layout from the original.
- **Contact page:** Added a validated form with clear success and error messages, an office location, social icons and a "What happens next" list.
- **Accessibility and SEO:** Semantic HTML, alt text, keyboard focus styles, per-page titles and meta descriptions, and a favicon.
- **Responsive:** Built mobile-first and checked on phone, tablet and desktop.

## Notes

- Testimonials are sample content. Replace them in `app/components/Testimonials.js` with real client reviews.
- Contact email is set in `lib/site.js`.

## Deploy

Push to GitHub, then import the repo in Vercel. No extra settings are needed. Add `NEXT_PUBLIC_FORMSPREE_URL` under Project Settings, then Environment Variables.

## Links

- Live site: https://cultreboat-theta.vercel.app/
- GitHub: https://github.com/ManishMandrai/cultreboat/
- Portfolio : https://devmanishhh.vercel.app/
