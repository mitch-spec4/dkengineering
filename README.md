# DK Engineering website

Company website and spare-parts shop for DK Engineering Co Ltd, Nairobi.
Built with React, Vite, TypeScript and Tailwind CSS.

## Editing business details

Phone numbers, email, WhatsApp number, address, map link and social media links
all live in one file: `src/config/site.ts`. Change them there and the whole site updates.
Social links with an empty URL are hidden.

## Running locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploying

Any static host works (Vercel, Netlify, Cloudflare Pages).

- Build command: `npm run build`
- Output directory: `dist`
- `vercel.json` (Vercel) and `public/_redirects` (Netlify / Cloudflare Pages) make
  page links like `/shop` and `/privacy` work when opened directly or refreshed.

### Inquiry form

The contact form delivers to your inbox through [Web3Forms](https://web3forms.com) (free).
Sign up with the email that should receive inquiries, then add the access key as an
environment variable in your hosting provider's settings:

```
VITE_WEB3FORMS_KEY=your-access-key
```

Redeploy after adding it. Without the key, the form falls back to opening the visitor's
email app, and the "Send via WhatsApp" button always works.

### After the domain is live

- In `index.html`, change `og:image` and `twitter:image` to the full URL
  (e.g. `https://your-domain/og-image.jpg`) so link previews show on WhatsApp/Facebook.
- Add a `public/sitemap.xml` and register the site in Google Search Console.
- Claim the business on Google Business Profile.
