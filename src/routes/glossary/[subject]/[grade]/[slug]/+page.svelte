<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.meta.title + " - Glossar"}</title>
	<meta property="og:type" content="article" />
	{#if data.meta.title}
		<meta property="og:title" content={data.meta.title + " - Glossar"} />
	{/if}
	{#if data.meta.description}
		<meta property="og:description" content={data.meta.description} />
	{/if}
	{#if data.meta.date}
		<meta
			property="og:article:modified_time"
			content={new Date(data.meta.date).toISOString()}
		/>
	{/if}
</svelte:head>
<div class="p-4">
	<main
		class="p-6 2xl:mt-12 mt-4 max-w-4xl mx-auto bg-base-200 rounded-xl shadow-md space-y-4"
	>
		<h1 class="text-3xl font-bold">{data.meta.title}</h1>
		{#if data.meta.tags && data.meta.tags.length > 0}
			<p class="text-sm text-base-content/70">
				{#each data.meta.tags as word}
					<span class="badge badge-secondary ml-1">{word.trim()}</span
					>
				{/each}
			</p>
		{/if}
		<div class="prose mt-8">
			<data.content />
		</div>
	</main>
</div>
