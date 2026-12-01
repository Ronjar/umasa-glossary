<script lang="ts">
	import { Settings, Scroll, CodeXml, ExternalLink, Palette, Moon, Sun } from '@lucide/svelte';
	import { embedConsent } from '$lib/stores/consent.svelte';
	import { theme } from '$lib/stores/theme';

	let dialogEl = $state<HTMLDialogElement | null>(null);

	function toggleEmbeds(e: Event) {
		const checked = (e.currentTarget as HTMLInputElement).checked;
		if (checked) {
			embedConsent.allow();
		} else {
			embedConsent.revoke();
		}
	}

	function toggleTheme(e: Event) {
		const checked = (e.currentTarget as HTMLInputElement).checked;
		theme.setTheme(checked ? 'dark' : 'light');
	}
</script>

<button
	type="button"
	onclick={() => dialogEl?.showModal()}
	class="btn btn-ghost btn-circle"
	data-tip="Einstellungen & Info"
	aria-label="Einstellungen und Info öffnen"
>
	<Settings class="size-5" />
</button>

<dialog bind:this={dialogEl} class="modal">
	<div class="modal-box space-y-0.5">
		<h2 class="text-lg font-bold mb-4">Einstellungen</h2>

		<label
			class="flex items-center gap-3 p-3 rounded-b-sm rounded-t-xl bg-base-200 hover:bg-base-300/70 transition-colors cursor-pointer"
		>
			<Palette class="size-5 shrink-0 opacity-70" />
			<div class="flex-1 min-w-0 space-y-0.5">
				<div class="font-medium text-sm">Farbthema</div>
				<div class="text-xs opacity-70">
					Wechselt zwischen hellem und dunklem Design.
				</div>
			</div>
			<label
				class="toggle text-base-content">
			<input
				type="checkbox"
				class="theme-controller"
				value="fantasy"
				checked={$theme === 'dark'}
				onchange={toggleTheme}
				aria-label="Light / Dark theme toggle"
			/>
			<Moon size=16 aria-label="enabled" />
			<Sun size=16 aria-label="disabled" />
			</label>
		</label>

		<label
			class="flex items-center gap-3 p-3 rounded-b-sm rounded-t-sm bg-base-200 hover:bg-base-300/70 transition-colors cursor-pointer"
		>
			<CodeXml class="size-5 shrink-0 opacity-70" />
			<div class="flex-1 min-w-0 space-y-0.5">
				<div class="font-medium text-sm">Externe Inhalte laden</div>
				<div class="text-xs opacity-70">
					Erlaubt das Laden von YouTube- und Vimeo-Videos (speichert einen Cookie).
				</div>
			</div>
			<input
				type="checkbox"
				class="toggle toggle-primary shrink-0"
				checked={embedConsent.allowed}
				onchange={toggleEmbeds}
			/>
		</label>

		<a
			href="/licenses"
			onclick={() => dialogEl?.close()}
			class="flex items-center gap-3 p-3 rounded-t-sm rounded-b-xl bg-base-200 hover:bg-base-300/70 transition-colors cursor-pointer"
		>
			<Scroll class="size-5 shrink-0 opacity-70" />
			<div class="flex-1 min-w-0 space-y-0.5">
				<div class="font-medium text-sm">Open-Source-Lizenzen</div>
				<div class="text-xs opacity-70">
					Übersicht der verwendeten Bibliotheken und ihrer Lizenztexte.
				</div>
			</div>
			<ExternalLink class="mx-2 opacity-70" size=20 />
		</a>
	</div>

	<form method="dialog" class="modal-backdrop">
		<button>Schließen</button>
	</form>
</dialog>