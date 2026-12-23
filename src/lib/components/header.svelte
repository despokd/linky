<script>
	import { _ } from 'svelte-i18n';
	import { page } from '$app/state';
	import { DarkMode, Navbar, NavBrand } from 'flowbite-svelte';
</script>

<header>
	<Navbar>
		<div class="mx-auto flex items-center gap-1">
			<NavBrand href="/">
				{#if page.route.id === '/'}
					<h1 class="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
						{$_('common.title')}
					</h1>
				{:else}
					<span class="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
						{$_('common.title')}
					</span>
				{/if}
			</NavBrand>
			<DarkMode />
		</div>
	</Navbar>
</header>
