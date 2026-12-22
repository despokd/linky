<script>
	import { _ } from 'svelte-i18n';
	import { FooterLinkGroup, FooterLink } from 'flowbite-svelte';
</script>

<footer class="flex items-center justify-center px-4 text-center my-4">
	<FooterLinkGroup
		class="flex flex-wrap items-center mt-3 text-sm text-gray-500 dark:text-gray-400 sm:mt-0"
	>
		<FooterLink href="/imprint">{$_('pages.imprint.title')}</FooterLink>
		<FooterLink href="/privacy">{$_('pages.privacy.title')}</FooterLink>
		<FooterLink href="https://github.com/despokd/linky" target="_blank" rel="noopener noreferrer">
			{$_('common.repository')}
		</FooterLink>
	</FooterLinkGroup>
</footer>
