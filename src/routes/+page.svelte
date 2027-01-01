<script>
	import { Avatar, LinkHub, Readout, Title } from '@despokd/kd-design-system-svelte';
	import { _, locale } from 'svelte-i18n';
	import { getTranslation } from '#lib/directus/index.js';

	const origin = 'https://linky.kdomaratius.de';

	let { data } = $props();

	const links = $derived(
		[...data.links]
			.sort((a, b) => a.sort - b.sort)
			.map(({ name, url }) => {
				const address = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
				return {
					label: name,
					href: url,
					rel: 'noopener noreferrer',
					// A link named after its address needs no second line
					description: address.toLowerCase() === name.toLowerCase() ? undefined : address
				};
			})
	);

	const image = $derived(
		data.me.image_file_portrait && `/images/${data.me.image_file_portrait}.jpg`
	);

	// An emoji at the start of the slogan becomes the sign in front of it
	const slogan = $derived.by(() => {
		const text = getTranslation(data.me.translations, $locale).description_short ?? '';
		const [, sign, rest] = text.match(/^(\p{Extended_Pictographic}\S*)\s+(.*)$/su) ?? [];
		return { sign, text: rest ?? text };
	});
</script>

<svelte:head>
	<title>{$_('common.title')}</title>
	<meta name="description" content={$_('common.description')} />
	<meta property="twitter:title" content={$_('common.title')} />
	<meta property="twitter:description" content={$_('common.description')} />
	<meta property="og:title" content={$_('common.title')} />
	<meta property="og:description" content={$_('common.description')} />
	<meta property="og:url" content={origin} />
	{#if image}
		<meta property="twitter:image" content="{origin}{image}" />
		<meta property="twitter:card" content="summary" />
		<meta property="og:image" content="{origin}{image}" />
	{/if}
</svelte:head>

{#snippet sign()}{slogan.sign}{/snippet}

<div class="start">
	<div class="intro">
		<Title level={1}>{data.me.name}</Title>
		{#if slogan.text}
			<Readout class="slogan" label={$_('slogan.label')} leading={slogan.sign ? sign : undefined}>
				{slogan.text}
			</Readout>
		{/if}
	</div>
	<LinkHub {links} prompt={$_('links.prompt')}>
		{#snippet media()}
			{#if image}<Avatar src={image} alt="" size="fill" />{/if}
		{/snippet}
	</LinkHub>
</div>

<style>
	/* The board of the LinkHub runs from edge to edge, so this takes back the padding below `main` */
	.start {
		--kd-link-hub-inset: clamp(var(--kd-space-3), 4vw, var(--kd-space-5));

		display: grid;
		gap: var(--kd-space-4);
		max-width: 100rem;
		margin: calc(-1 * var(--kd-space-2)) auto calc(-1 * var(--kd-space-4));
	}

	.intro {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: var(--kd-space-3) var(--kd-space-4);
		padding-inline: var(--kd-link-hub-inset);
	}

	.intro :global(.slogan) {
		max-width: 30rem;
	}
</style>
