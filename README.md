# portfolio

Sarwesh Maharjan's portfolio: [sarweshmaharjan.dev](https://sarweshmaharjan.dev) (once the domain is live).

Astro static site, hosted on Cloudflare Workers (static assets). Same pixel style as Study Quest and Coin Quest.

## Edit content

Everything on the page lives in **`src/data/profile.ts`**: about, case studies, side projects, skills, "now", links.
A link left as `""` is hidden. Fill in the `TODO` links (LinkedIn, email, CV, notes).

Public site rule: no client names, internal system names or patient data. Describe work generically.

## Run locally

```
npm install
npm run dev        # http://localhost:4321
```

## Deploy (Cloudflare Workers)

One time: `npx wrangler login`. Then:

```
npm run deploy
```

Or connect the repo in the Cloudflare dashboard (Workers & Pages → Create → Import a repository):
build command `npm run build`, output `dist`. Every push to `main` then deploys.

When the domain is bought: Workers → portfolio → Settings → Domains & Routes → add `sarweshmaharjan.dev`,
and redirect `sarweshmaharjan.com` and the `.com.np` to it.
