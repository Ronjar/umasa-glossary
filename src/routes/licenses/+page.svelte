<script lang="ts">
	import { ExternalLink, FileText, X, Package} from '@lucide/svelte';

	let { data } = $props();

	let selectedPkg = $state<(typeof data.licenses)[number] | null>(null);
	let dialogEl = $state<HTMLDialogElement | null>(null);

	function openLicense(pkg: (typeof data.licenses)[number]) {
		selectedPkg = pkg;
		dialogEl?.showModal();
	}
</script>

<svelte:head>
	<title>Open-Source-Lizenzen - Glossar</title>
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Open-Source-Lizenzen - Glossar" />
	<meta
		property="og:description"
		content="Übersicht der verwendeten Open-Source-Bibliotheken und ihrer Lizenzen."
	/>
</svelte:head>

<div class="p-4">
	<main
		class="p-6 2xl:mt-12 mt-4 max-w-4xl mx-auto bg-base-200 rounded-xl shadow-md space-y-4"
	>
		<h1 class="text-3xl font-bold">Open-Source-Lizenzen</h1>
		<p class="text-sm text-base-content/70 flex items-center gap-2 flex-wrap">
			<span class="badge badge-primary"><Package size=18 />{data.licenses.length} Pakete</span>
		</p>
        <span>Dieses Projekt war nur dank der folgenden Projekte möglich</span>

		<ul class="list bg-base-100 rounded-box shadow-md mt-2">

			{#each data.licenses as pkg (`${pkg.name}@${pkg.version}`)}
				<li class="list-row items-center">
					<div class="list-col-grow min-w-0">
						<div class="flex items-center gap-2 flex-wrap">
							<span class="font-semibold break-all">{pkg.name}</span>
							{#if pkg.version}
								<span class="font-mono text-xs opacity-60">v{pkg.version}</span>
							{/if}
							<span class="badge badge-neutral badge-sm">{pkg.licenses}</span>
						</div>

						{#if pkg.publisher}
							<div class="text-xs uppercase font-semibold opacity-60 mt-0.5">
								{pkg.publisher}
							</div>
						{/if}
					</div>

					{#if pkg.licenseText}
						<button
							type="button"
							onclick={() => openLicense(pkg)}
							class="btn btn-circle btn-ghost tooltip tooltip-top"
							data-tip="Lizenztext anzeigen"
							aria-label="Lizenztext von {pkg.name} anzeigen"
						>
							<FileText class="size-[1.2em]" />
						</button>
					{/if}

					{#if pkg.repository}
						<a
							href={pkg.repository}
							target="_blank"
							rel="noopener noreferrer"
							class="btn btn-circle btn-ghost tooltip tooltip-top"
							data-tip="Repository öffnen"
							aria-label="Repository von {pkg.name} öffnen"
						>
							<ExternalLink class="size-[1.2em]" />
						</a>
					{/if}
				</li>
			{/each}
		</ul>
	</main>
</div>

<dialog bind:this={dialogEl} class="modal">
	<div class="modal-box max-w-3xl">
		<form method="dialog">
			<button
				class="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
				aria-label="Schließen"
			>
				<X class="size-4" />
			</button>
		</form>

		{#if selectedPkg}
			<h2 class="text-lg font-bold pr-8 break-all">{selectedPkg.name}</h2>
			<div class="flex items-center gap-2 mt-1 mb-4">
				{#if selectedPkg.version}
					<span class="font-mono text-xs opacity-60">v{selectedPkg.version}</span>
				{/if}
				<span class="badge badge-neutral badge-sm">{selectedPkg.licenses}</span>
			</div>

			<pre
				class="p-4 bg-base-200 rounded-box text-xs font-mono whitespace-pre-wrap overflow-x-auto max-h-[60vh] overflow-y-auto">{selectedPkg.licenseText}</pre>
		{/if}

		<div class="modal-action">
			<form method="dialog">
				<button class="btn">Schließen</button>
			</form>
		</div>
	</div>
	<form method="dialog" class="modal-backdrop">
		<button>Schließen</button>
	</form>
</dialog>