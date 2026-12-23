# AGENTS.md

Linky is a link landing page: SvelteKit 3 + Svelte 5, prerendered to a static site. Content comes from Directus **at build time**; the locale is chosen in the browser. Pushing to `main` builds and rsyncs the site (`.github/workflows/deploy.yml`).

## Done means

`npm run check` and `npm run lint` pass with zero errors and warnings, and `npm run build` prerenders every route. For UI changes, also look at the built site in a browser.

## Building without the real Directus

`npm run build` and `vite preview` both stop unless `API_SERVER` is set, and prerendering fetches `/items/Links`, `/items/me` (a singleton) and `/items/global_translations`. Without access to the real instance, point `API_SERVER` at a tiny local HTTP server that answers those paths with `{ "data": ... }`. `vite preview` serves the build it started with, so restart it after rebuilding.

## SvelteKit 3 conventions

- Project config lives in the `sveltekit({...})` call in `vite.config.js`; the project has no `svelte.config.js`.
- Import library code as `#lib/<path>` with the file extension (`#lib/directus/index.js`), resolved by `imports` in `package.json`.
- Environment variables are declared in `src/env.js` and imported from `$app/env/private` or `$app/env/public`. Build flags such as `browser` come from `$app/env`, page state from `$app/state`.
- Components use runes: `$props()`, `$derived`, snippets and `{@render}`.

## Dependencies

- Use npm; `package-lock.json` is the only lockfile and CI runs `npm ci`.
- Keep `flowbite` on the major that `flowbite-svelte` depends on, so only one copy is installed.
- `overrides` in `package.json` patch audit findings in svelte-i18n's CLI and the typography plugin. Drop each one once its parent package ships the fix.
- svelte-check checks Svelte files under TypeScript 7 only through `@sveltejs/ts-content-mapper` (`contentMappers` in `jsconfig.json`).

## Styling

Tailwind 4 is configured in CSS (`src/app.css`): plugins, the class-based `dark` variant, the `primary` palette and the flowbite-svelte `@source`. flowbite-svelte 1.x components bring their own default styling (for example `Footer` renders a card, and `GradientButton` size padding replaces the outline padding), so after touching one, compare the result with the intended look and override with `class` or use a plain element.
