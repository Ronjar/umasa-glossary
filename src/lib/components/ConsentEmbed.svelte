<script lang="ts">
	import { ShieldAlert, ExternalLink } from '@lucide/svelte';
	import { embedConsent } from '$lib/stores/consent.svelte';

	let {
		src,
		title = 'Externer Inhalt',
		provider = 'einen externen Anbieter'
	}: {
		src: string;
		title?: string;
		provider?: string;
	} = $props();
</script>

<div class="my-4 me-20 aspect-video overflow-hidden rounded-box bg-base-300 shadow-sm">
	{#if embedConsent.allowed}
		<iframe
			{src}
			{title}
			class="h-full w-full border-0"
			loading="lazy"
			allowfullscreen
		></iframe>
	{:else}
		<div class="flex h-full w-full flex-col items-center justify-center p-6 text-center gap-3">
			<ShieldAlert size=40 />
			<div class="flex flex-col max-w-md">
				<span class="font-semibold text-lg m-0 pb-0">Externer Inhalt blockiert</span>
				<p class="text-m opacity-70 m-0">
					Beim Laden dieses Inhalts werden Daten (z. B. deine IP-Adresse) an
					{provider} übertragen.
				</p>
			</div>
            <div class="join mt-1">
			<button
				type="button"
				onclick={() => embedConsent.allow()}
				class="btn btn-primary btn-lg mr-1 join-item"
			>
				Zustimmen &amp; Inhalt laden
			</button>
            <a
				type="button"
				href={src}
                target="_blank"
				class="btn btn-error btn-lg text-xs px-4 join-item"
			>
            <div class="flex h-full w-full flex-row items-center justify-center text-center gap-3">
				In neuem <br /> Tab öffnen
                <ExternalLink size=20 />
            </div>
        </a>
            </div>
		</div>
	{/if}
</div>