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
- `overrides` in `package.json` patches an audit finding in svelte-i18n's CLI. Drop it once svelte-i18n ships the fix.
- Keep `@despokd/kd-design-system` and `@despokd/kd-design-system-svelte` on the same version.
- svelte-check checks Svelte files under TypeScript 7 only through `@sveltejs/ts-content-mapper` (`contentMappers` in `jsconfig.json`).

## Styling

- Everything visible comes from the [KD design system](https://components.kdomaratius.de), through its Svelte package. Routes and components here add layout only, in scoped `<style>` blocks with KD's `--kd-space-*` tokens. When a look is missing, extend the component in KD.
- `src/hooks.server.js` inlines KD's `theme-init.js` at `%theme-init%` in `src/app.html`, so the stored theme (`localStorage`, key `kd-theme`) applies before the first paint.
- Texts KD shows or announces, such as the theme names, are translated in `src/lib/i18n/locales`.
