import { readItems, readSingleton } from '@directus/sdk';
import { directus } from '#lib/directus/client.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	let links = await directus.request(readItems('Links'));
	let me = await directus.request(
		readSingleton('me', {
			fields: ['*', { translations: ['*'] }]
		})
	);

	return {
		links,
		me
	};
}
