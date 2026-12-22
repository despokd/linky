import { locale } from 'svelte-i18n';
import { get } from 'svelte/store';
import { defaultLocale } from '#lib/i18n/index.js';

/**
 * Find fields in a collection with correct or similar language code
 * @param {any} translations
 * @returns {any}
 */
export function getTranslation(translations) {
	if (!translations || translations.length === 0) return {};

	// code from svelte-i18n or browser language, then the default; no duplicates or empty values
	/** @type {string[]} */
	const languagesToCheck = [...new Set([get(locale), defaultLocale])].filter(
		/** @returns {language is string} */ (language) =>
			typeof language === 'string' && language !== ''
	);

	/** @param {(code: string, language: string) => boolean} matches */
	const findBy = (matches) => {
		for (const language of languagesToCheck) {
			const found = translations.find(
				(/** @type {{ languages_code: string }} */ translation) =>
					typeof translation.languages_code === 'string' &&
					matches(translation.languages_code, language)
			);
			if (found) return found;
		}
	};

	const foundTranslation =
		// exact match ('en-GB' or 'de-DE')
		findBy((code, language) => code === language) ??
		// similar match ('en' or 'de')
		findBy((code, language) => code.slice(0, 2) === language.slice(0, 2)) ??
		// first translation
		translations[0];

	// debug info
	return { ...foundTranslation, _checkedLanguages: languagesToCheck };
}
