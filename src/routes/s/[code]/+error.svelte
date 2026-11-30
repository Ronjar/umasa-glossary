<script lang="ts">
    import { page } from '$app/state';
</script>

<svelte:head>
	<title>Error 404 - Glossar</title>
	<meta property="og:type" content="article" />
		<meta property="og:title" content="Error 404 - Glossar" />
</svelte:head>
<div class="p-4">
	<main
		class="p-6 2xl:mt-12 mt-4 max-w-4xl mx-auto bg-base-200 rounded-xl shadow-md space-y-4"
	>
		<h1
			class="group text-3xl font-bold inline-flex items-baseline gap-2 flex-wrap"
		>
			Nicht gefunden
		</h1>
		<div class="prose mt-8">
			Der Weiterleitungscode <h3>#{page.error?.message}</h3> konnte nicht gefunden werden
		</div>
	</main>
</div>
