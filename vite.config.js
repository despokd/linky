import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// Static build: Directus is read at build time (see +layout.js `prerender`),
			// the locale is picked in the browser. 404.html is the fallback for unknown paths.
			adapter: adapter({ fallback: '404.html' })
		})
	]
});
