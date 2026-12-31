# phonicfactory.com

The Phonic Factory website: static [Astro](https://astro.build) on Cloudflare Workers.

```bash
npm install
npm run dev      # local preview
npm run verify   # type check, tests and build
npm run deploy   # verify, then deploy by hand
```

Merging to `main` deploys the site: Cloudflare Workers Builds runs `npm run verify`, then `npx wrangler deploy`.

To turn on voice messages, set `LAB_PROMPT` in `src/data.ts` to a live Vox Pop prompt.
