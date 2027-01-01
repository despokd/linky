<script>
	import { _, locale } from 'svelte-i18n';
	import { getTranslation } from '#lib/directus/index.js';
	import TextPage from '#lib/components/text-page.svelte';

	let { data } = $props();

	const privacy = $derived(getTranslation(data.global, $locale).privacy_policy);
</script>

<svelte:head>
	<title>{$_('pages.privacy.title')} | {$_('common.title')}</title>
	<meta name="description" content={$_('pages.privacy.description')} />
</svelte:head>

<TextPage title={$_('pages.privacy.title')} html={privacy} />
