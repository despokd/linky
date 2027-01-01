import themeInit from '@despokd/kd-design-system/theme-init.js?raw';

/**
 * Puts KD's theme script into the head of every page, including the 404 fallback,
 * so a stored theme applies before the first paint.
 * @type {import('@sveltejs/kit/hooks').Handle}
 */
export const handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%theme-init%', () => `<script>${themeInit}</script>`)
	});
