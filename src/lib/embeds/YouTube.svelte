<script lang="ts">
	import type { Snippet } from 'svelte';
	import ConsentEmbed from '$lib/components/ConsentEmbed.svelte';

	let {
		label,
		id,
		title,
		start
	}: {
		label?: Snippet;
		id?: string;
		title?: string;
		start?: string;
	} = $props();

	const src = $derived(
		'https://www.youtube-nocookie.com/embed/' +
			encodeURIComponent(id ?? '') +
			(start ? '?start=' + encodeURIComponent(start) : '')
	);
</script>

{#if id}
	<ConsentEmbed {src} title={title || 'YouTube-Video'} provider="YouTube" />
{:else if label}
	<p>{@render label()}</p>
{/if}