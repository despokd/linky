<script>
	import { Article, Title } from '@despokd/kd-design-system-svelte';

	/** @type {{ title: string, html?: string }} */
	let { title, html = '' } = $props();

	// The texts in Directus start with their own h1, which would repeat the title
	const text = $derived(html.replace(/^\s*<h1[^>]*>.*?<\/h1>/s, ''));
</script>

<div>
	<Title level={1}>{title}</Title>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from our own Directus -->
	<Article>{@html text}</Article>
</div>

<style>
	div {
		display: grid;
		gap: var(--kd-space-4);
		max-width: 68ch;
		margin-inline: auto;
		padding-inline: var(--kd-space-3);
	}
</style>
