import { API_KEY, API_SERVER } from '$app/env/private';

export const prerender = true;

/**
 * Copies an image from Directus into the static site at build time,
 * so visitors load it from here and make no request to another server.
 * @type {import('./$types').RequestHandler}
 */
export async function GET({ params, fetch }) {
	const url = new URL(`/assets/${encodeURIComponent(params.id)}`, API_SERVER);
	url.search = 'width=800&format=jpg&quality=80';

	const response = await fetch(url, {
		headers: API_KEY ? { authorization: `Bearer ${API_KEY}` } : {}
	});

	if (!response.ok) {
		// Stops the build, so the published site stays as it is
		throw new Error(
			`Directus answered ${response.status} for file ${params.id}. ` +
				'The public role, or the user behind API_KEY, needs read access to it.'
		);
	}

	return new Response(await response.arrayBuffer(), {
		headers: { 'content-type': 'image/jpeg' }
	});
}
