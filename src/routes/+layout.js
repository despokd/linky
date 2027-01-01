import '#lib/i18n/index.js';
import { waitLocale } from 'svelte-i18n';

export const load = async () => {
	await waitLocale();
};

export const prerender = true;
