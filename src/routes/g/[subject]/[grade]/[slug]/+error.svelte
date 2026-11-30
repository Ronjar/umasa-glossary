<script lang="ts">
    import { page } from '$app/state';
	let data  = {
			content: "<span></span>",
            meta: {
                title: "Nicht gefunden",
                description: "Der Glossar-Eintrag " + page.error?.message + " konnte nicht gefunden werden.",
                date: new Date().toISOString(),
                tags: []
            },
			shortcode: page.status,
			details: {
				subject: 'Fach',
				grade: ''
			}
    }

	let copied = $state(false);
	let timeoutId: ReturnType<typeof setTimeout> | undefined;

	function copyShortlink(e: MouseEvent) {
		e.preventDefault();
		if (!data.shortcode) return;

		const origin =
			typeof window !== "undefined" ? window.location.origin : "";
		const fullUrl = `${origin}/s/${data.shortcode}`;

		if (navigator.clipboard) {
			navigator.clipboard.writeText(fullUrl).then(() => {
				copied = true;
				clearTimeout(timeoutId);
				timeoutId = setTimeout(() => {
					copied = false;
				}, 2000);
			});
		}
	}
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
		<h1
			class="group text-3xl font-bold inline-flex items-baseline gap-2 flex-wrap"
		>
			<span>{data.meta.title}</span>
			{#if data.shortcode}
				<a
					href="/s/{data.shortcode}"
					onclick={copyShortlink}
					class="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity font-mono font-bold text-base-content/40 hover:text-primary inline-flex items-baseline cursor-pointer text-2xl no-underline tooltip tooltip-bottom"
					data-tip={copied ? "Kopiert!" : "Kurzlink kopieren"}
					aria-label="Kurzlink kopieren"
				>
					<span
						class="opacity-50 select-none text-2xl font-bold"
						aria-hidden="true">#</span
					>
					<span>{data.shortcode}</span>
				</a>
			{/if}
		</h1>
		<p class="text-sm text-base-content/70">
			<span class="badge badge-primary">{data.details.subject}</span><span
				class="badge badge-accent ml-1">Klasse {data.details.grade}</span
			>{#if data.meta.tags && data.meta.tags.length > 0}
				{#each data.meta.tags as word}
					<span class="badge badge-neutral ml-1">{word.trim()}</span>
				{/each}
			{/if}
		</p>
		<div class="prose mt-8">
			<span>{data.meta.description}</span>
		</div>
	</main>
</div>
