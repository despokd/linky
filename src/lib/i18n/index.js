import { init, locale, register } from 'svelte-i18n';

export const defaultLocale = 'en-GB';

/** The languages of the site, as offered by the language switch */
export const languages = [
	{ value: 'en-GB', label: 'EN', description: 'English', lang: 'en' },
	{ value: 'de-DE', label: 'DE', description: 'Deutsch', lang: 'de' }
];

const storageKey = 'linky-language';

register('en-GB', () => import('./locales/en-GB.json'));
register('de-DE', () => import('./locales/de-DE.json'));

// Also in the browser: the first render has to match the prerendered page.
// The layout then switches to the visitor's language.
init({ fallbackLocale: defaultLocale, initialLocale: defaultLocale });

/**
 * The stored choice, otherwise the browser's first language the site has
 * @returns {string}
 */
export function preferredLocale() {
	const stored = readStored();
	if (languages.some(({ value }) => value === stored)) return /** @type {string} */ (stored);

	for (const wanted of navigator.languages) {
		const match = languages.find(({ lang }) => lang === wanted.slice(0, 2).toLowerCase());
		if (match) return match.value;
	}
	return defaultLocale;
}

/**
 * Switches the language and remembers it for the next visit
 * @param {string | undefined} value
 */
export function chooseLocale(value) {
	if (!value) return;
	locale.set(value);
	try {
		localStorage.setItem(storageKey, value);
	} catch {
		// Blocked storage: the choice lasts until the page is closed
	}
}

function readStored() {
	try {
		return localStorage.getItem(storageKey);
	} catch {
		return null;
	}
}
