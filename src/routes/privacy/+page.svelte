<script>
	import { _ } from 'svelte-i18n';
	import { getTranslation } from '#lib/directus/index.js';

	let { data } = $props();

	const privacy = $derived(getTranslation(data.global).privacy_policy);
</script>

<svelte:head>
	<title>{$_('pages.privacy.title')} | {$_('common.title')}</title>
	<meta name="description" content={$_('pages.privacy.description')} />
</svelte:head>

<article class="prose lg:prose-lg dark:prose-invert mx-auto max-w-none">
	<h1 class="text-center">{$_('pages.privacy.title')}</h1>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from our own Directus -->
	{@html privacy}
</article>
