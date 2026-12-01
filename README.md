# Cultre Boat rebuild (Next.js + Tailwind)
Pages: /about and /contact (/ redirects to /about).
```
npm install
npm run dev      # http://localhost:3000
```
Before going live: set `NEXT_PUBLIC_FORMSPREE_URL`, replace `EMAIL` in `lib/site.js`, replace sample reviews in `app/components/Testimonials.js`.
Deploy: push to GitHub, import the repo in Vercel (no settings needed).
