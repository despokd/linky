import { defaultLocale } from '#lib/i18n/index.js';

/**
 * Find the translation for a language: the same code, a similar one ('en' or 'de'),
 * the default language, then the first one
 * @param {any[] | undefined} translations
 * @param {string | null | undefined} language the current `$locale`
 * @returns {any}
 */
export function getTranslation(translations, language) {
	if (!translations || translations.length === 0) return {};

	for (const wanted of [language || defaultLocale, defaultLocale]) {
		const found =
			translations.find(({ languages_code: code }) => code === wanted) ??
			translations.find(({ languages_code: code }) => code?.slice(0, 2) === wanted.slice(0, 2));
		if (found) return found;
	}

	return translations[0];
}
