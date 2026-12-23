import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	// Directus instance the content is read from at build time
	API_SERVER: {}
});
