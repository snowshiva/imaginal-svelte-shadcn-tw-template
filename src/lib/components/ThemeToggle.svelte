<script lang="ts">
	import { theme } from '$lib/stores/theme';
	import { Button } from '$lib/components/ui/button';
	import { Sun, Moon } from 'lucide-svelte';
	import { onMount } from 'svelte';

	onMount(() => {
		theme.init();
	});
</script>

<Button
	variant="outline"
	size="icon"
	onclick={theme.toggle}
	class="relative"
	aria-label="Toggle theme"
>
	{#if $theme === 'light'}
		<Sun class="h-4 w-4" />
	{:else}
		<Moon class="h-4 w-4" />
	{/if}
</Button>
