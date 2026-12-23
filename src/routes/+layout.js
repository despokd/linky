import { browser } from '$app/env';
import '#lib/i18n/index.js';
import { locale, waitLocale } from 'svelte-i18n';

export const load = async () => {
	if (browser) {
		locale.set(window.navigator.language);
	}
	await waitLocale();
};

export const prerender = true;
