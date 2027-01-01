<script>
	import { Button } from '@despokd/kd-design-system-svelte';
	import '@fortawesome/fontawesome-free/css/all.min.css';

	/** @type {{ name: string, url: string }} */
	let { name, url } = $props();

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

<Button href={url} rel="noopener noreferrer" variant="secondary" size="large" fullWidth>
	{#snippet leading()}<i class={iconClass} aria-hidden="true"></i>{/snippet}
	{name}
</Button>
