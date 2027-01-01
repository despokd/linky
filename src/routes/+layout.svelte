<script>
	import '@despokd/kd-design-system/base.css';
	import '@despokd/kd-design-system/fonts.css';
	import { AppHeader, Footer, ThemeSwitch } from '@despokd/kd-design-system-svelte';
	import { _ } from 'svelte-i18n';

	let { children } = $props();

	const themes = $derived({
		system: $_('theme.system'),
		dark: $_('theme.dark'),
		light: $_('theme.light')
	});

	const links = $derived([
		{ label: $_('pages.imprint.title'), href: '/imprint' },
		{ label: $_('pages.privacy.title'), href: '/privacy' },
		{
			label: $_('common.repository'),
			href: 'https://github.com/despokd/linky',
			target: '_blank'
		}
	]);
</script>

<svelte:head>
	<title>{$_('common.title')}</title>
	<meta name="description" content={$_('common.description')} />
	<meta property="twitter:title" content={$_('common.title')} />
	<meta property="twitter:description" content={$_('common.description')} />
	<meta property="og:title" content={$_('common.title')} />
	<meta property="og:description" content={$_('common.description')} />
</svelte:head>

<div class="page">
	<AppHeader skipLabel={$_('common.skip')} minimal>
		{$_('common.title')}
		{#snippet actions()}
			<ThemeSwitch label={$_('theme.label')} labels={themes} minimal />
		{/snippet}
	</AppHeader>

	<main id="main" tabindex="-1">
		{@render children()}
	</main>

	<Footer {links} newTabLabel={$_('common.newTab')} minimal />
</div>

<style>
	:global(body) {
		margin: 0;
	}

	.page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	main {
		box-sizing: border-box;
		flex: 1;
		width: 100%;
		padding: var(--kd-space-4) var(--kd-space-3);
	}
</style>
