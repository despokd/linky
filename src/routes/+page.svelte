<script>
	import { Avatar, Title } from '@despokd/kd-design-system-svelte';
	import { _ } from 'svelte-i18n';
	import { getTranslation } from '#lib/directus/index.js';
	import Link from '#lib/components/link.svelte';

	let { data } = $props();

	const links = $derived([...data.links].sort((a, b) => a.sort - b.sort));
</script>

<svelte:head>
	<title>{$_('common.title')}</title>
	<meta name="description" content={$_('common.description')} />
	<meta property="twitter:title" content={$_('common.title')} />
	<meta property="twitter:description" content={$_('common.description')} />
	<meta property="og:title" content={$_('common.title')} />
	<meta property="og:description" content={$_('common.description')} />
	<meta property="og:url" content="https://linky.kdomaratius.de" />
	{#if data.me.image}
		<meta property="twitter:image" content="{data.me.image}?s=800&d=identicon" />
		<meta property="twitter:card" content="summary" />
		<meta property="og:image" content="{data.me.image}?s=800&d=identicon" />
	{/if}
</svelte:head>

<section>
	{#if data.me.image}
		<Avatar src={data.me.image + '?s=400&d=identicon'} alt="" size="large" />
	{/if}
	<Title level={1}>{data.me.name}</Title>
	<p>{getTranslation(data.me.translations).description_short}</p>
	<ul>
		{#each links as link (link.url)}
			<li><Link name={link.name} url={link.url} /></li>
		{/each}
	</ul>
</section>

<style>
	section {
		display: grid;
		gap: var(--kd-space-3);
		justify-items: center;
		max-width: 48rem;
		margin-inline: auto;
		text-align: center;
	}

	p {
		margin: 0;
	}

	ul {
		display: grid;
		gap: var(--kd-space-2);
		width: min(100%, 24rem);
		margin: 0;
		padding: 0;
		/* With `none`, Safari would no longer announce a list */
		list-style: '';
	}
</style>
