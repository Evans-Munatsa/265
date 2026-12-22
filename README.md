# 265Studios website

Next.js 16 · TypeScript · Tailwind CSS v4. Sections: hero, client logos, case studies (Nurova, Muve), services for growing businesses and enterprise, process, about, FAQ, contact form, plus a POPIA privacy page.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Where to edit
| What | File |
|---|---|
| Email, LinkedIn, GitHub, location | `src/config/site.ts` |
| All page text: clients, case studies, services, process, FAQ, experience | `src/data/content.ts` |
| Layout and design | `src/app/page.tsx` |
| Client logos | `public/clients/` (add a file, then list it in `clientLogos` in `content.ts`) |
| Case-study screenshots | `public/work/` |
| Privacy policy | `src/app/privacy/page.tsx` |

**Before going live, confirm every client listed is happy to appear on the site.**

## Contact form → your inbox (free)
1. **Verify your domain:** create a free account at [resend.com](https://resend.com) and verify **265studios.co.za** (add the DNS records it shows in xneelo, and **don't** change your Zoho MX records).
2. **Add the keys:** in **Vercel → Settings → Environment Variables**, add:
   - `RESEND_API_KEY`: your Resend key
   - `CONTACT_TO_EMAIL`: `evans.m@265studios.co.za`
   - `CONTACT_FROM_EMAIL` *(optional)*: `265Studios <hello@265studios.co.za>`
3. **Redeploy.**

Until then, the form opens the visitor's email app with their message pre-filled to `evans.m@265studios.co.za`, so no enquiry is lost.

## Deploy
Push to the GitHub repo connected to Vercel, and Vercel redeploys automatically to **265studios.co.za**.
