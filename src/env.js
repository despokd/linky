import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	// Directus instance the content is read from at build time
	API_SERVER: {},
	// Static token for reading images; not needed when their files are public
	API_KEY: {
		/** @param {string | undefined} value */
		schema: (value) => value
	}
});
