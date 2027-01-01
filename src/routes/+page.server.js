import { readItems, readSingleton } from '@directus/sdk';
import { directus } from '#lib/directus/client.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	let links = await directus.request(readItems('Links', { fields: ['name', 'url', 'sort'] }));
	let me = await directus.request(
		readSingleton('me', {
			fields: [
				'name',
				'image_file_portrait',
				{ translations: ['languages_code', 'description_short'] }
			]
		})
	);

	return {
		links,
		me
	};
}
