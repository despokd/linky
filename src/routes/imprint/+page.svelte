<script>
	import { _, locale } from 'svelte-i18n';
	import { getTranslation } from '#lib/directus/index.js';
	import TextPage from '#lib/components/text-page.svelte';

	let { data } = $props();

	const imprint = $derived(getTranslation(data.global, $locale).imprint);
</script>

<svelte:head>
	<title>{$_('pages.imprint.title')} | {$_('common.title')}</title>
	<meta name="description" content={$_('pages.imprint.description')} />
</svelte:head>

<TextPage title={$_('pages.imprint.title')} html={imprint} />
