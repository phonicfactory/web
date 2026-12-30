# phonicfactory.com

Read the shared [engineering standard](https://github.com/phonicfactory/.github/blob/main/FACTORY.md) and [philosophy](https://github.com/phonicfactory/.github/blob/main/PHILOSOPHY.md) first.

A static Astro site served by Cloudflare Workers. No CMS, no client framework.

- `src/data.ts` holds the products, the parts and which product uses which part. **Only mark a part `used` if the product depends on it today.** Use `planned` otherwise.
- `src/samples/` holds the code shown on part pages. They are real files, so `verify` fails if one stops matching its package.
- `src/scripts/` holds the noise filter and the three voice takes.
- `npm run verify` runs the type check, tests and build. `npm run deploy` runs `verify`, then deploys.

## Design rules

- As few words as possible. If the picture says it, cut the sentence.
- Vermilion (`--live`) is only for live audio: the voice line, playheads, the record button and the logo's dot. It's too faint for small text.
- Nothing plays by itself. Motion stops under `prefers-reduced-motion`.
