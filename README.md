# 265Studios: Coming Soon page

A Next.js 16 · TypeScript · Tailwind CSS v4 site with a launch countdown, waitlist, investor call to action, services, founder credibility and an investor "why us" section.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Edit the content
- **`src/config/site.ts`:** launch date (countdown), contact and investor emails, LinkedIn and GitHub links.
- **`src/app/page.tsx`:** all page text (hero, services, stats, investor pillars).
- **`src/app/opengraph-image.png`:** the preview image shown when the link is shared on WhatsApp, LinkedIn or X.

## Deploy free on Vercel and connect 265studios.co.za
1. **Push this folder to a GitHub repository.**
2. **Import the repo** at [vercel.com](https://vercel.com) → **Add New → Project**. The framework is detected automatically. Click **Deploy**.
3. **Add your domain** in Vercel → **Project → Settings → Domains**: add `265studios.co.za` and `www.265studios.co.za`, then add the DNS records Vercel shows at your domain registrar. Vercel issues HTTPS automatically.

## Receive waitlist sign-ups by email (optional, free)
1. **Create a free account** at [resend.com](https://resend.com) and **verify `265studios.co.za`** by adding the DNS records it shows.
2. In **Vercel → Settings → Environment Variables**, add:
   - `RESEND_API_KEY`: your Resend API key
   - `WAITLIST_TO_EMAIL`: where sign-ups go, e.g. `evans.m@265studios.co.za`
   - `WAITLIST_FROM_EMAIL` *(optional)*: e.g. `265Studios <waitlist@265studios.co.za>`
3. **Redeploy.**

Until this is set up, the form opens the visitor's email app with a pre-filled message to `evans.m@265studios.co.za`, so you won't lose any sign-ups.
