<script>
	import { GradientButton } from 'flowbite-svelte';
	import '@fortawesome/fontawesome-free/css/all.min.css';

	/** @type {{ name: string, url: string, icon?: import('svelte').Snippet }} */
	let { name, url, icon } = $props();

	const iconClass = $derived.by(() => {
		switch (name.toLowerCase()) {
			case 'tequilian.de':
				return 'fa-regular fa-lemon';
			case 'kdomaratius.de':
				return 'fa-regular fa-user';
			case 'donations':
			case 'buymeacoffee':
				return 'fa-regular fa-heart';
			default:
				return 'fa-brands fa-' + name.toLowerCase();
		}
	});
</script>

<GradientButton
	outline
	shadow
	size="xl"
	href={url}
	rel="noopener noreferrer"
	class="my-3 flex p-0.5"
	btnClass="w-full dark:hover:bg-transparent"
>
	<div class="flex justify-between w-full gap-1">
		<div class="w-5 h-5">
			{#if icon}
				{@render icon()}
			{:else}
				<i class={iconClass}></i>
			{/if}
		</div>
		<div>{name}</div>
		<div class="w-5 h-5"></div>
	</div>
</GradientButton>

<style>
	i {
		font-size: 1.25rem;
	}
</style>
