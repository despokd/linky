import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-static';
import preprocess from 'svelte-preprocess';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Static build: Directus is read at build time (see +layout.js `prerender`),
		// the locale is picked in the browser. 404.html is the fallback for unknown paths.
		adapter: adapter({ fallback: '404.html' })
	},
	preprocess: [preprocess({}), vitePreprocess({})]
};

export default config;
