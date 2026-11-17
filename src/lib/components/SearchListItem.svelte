<script lang="ts">
	import type { Entry } from '$lib/types.js';

	let { entry }: { entry: Entry } = $props();
</script>

<a
	href={`/g/${entry.path}`}
	class="block bg-base-100 border border-base-300 rounded-xl p-5 hover:border-primary hover:shadow-lg transition-all duration-200 no-underline focus:outline-none"
>
	<article class="space-y-2">
		<div class="flex items-start justify-between gap-4">
			<h2 class="text-xl font-bold text-base-content hover:text-primary transition-colors">
				{entry.title}
			</h2>
			{#if entry.shortcode}
				<span class="badge badge-outline font-mono text-xs text-base-content/60 shrink-0">
					#{entry.shortcode}
				</span>
			{/if}
		</div>

		{#if entry.description}
			<p class="text-base-content/70 text-sm leading-relaxed">
				{entry.description}
			</p>
		{/if}

		<div class="flex flex-wrap items-center gap-2 pt-2">
			<span class="badge badge-secondary badge-sm font-medium">{entry.subject}</span>
			<span class="badge badge-accent badge-sm font-medium">Klasse {entry.grade}</span>
			{#if entry.tags && entry.tags.length > 0}
				{#each entry.tags as tag}
					<span class="badge badge-ghost badge-sm text-xs">{tag}</span>
				{/each}
			{/if}
		</div>
	</article>
</a>
