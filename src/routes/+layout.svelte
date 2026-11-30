<script lang="ts">
	import "./layout.css";
	import ThemeToggle from "$lib/components/ThemeToggle.svelte";
	import favicon from "$lib/assets/favicon.svg";
  import { Scroll } from '@lucide/svelte';
    import Info from "$lib/components/Info.svelte";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen text-base-content transition-colors duration-300">
	<div
		class="navbar bg-base-100 flex justify-between sticky top-0 z-20 shadow-none"
	>
		<div class="menu menu-horizontal gap-2 align-center justify-center">
			<a class="btn btn-ghost text-xl" href="/">Startseite</a>
		</div>
		<div class="menu menu-horizontal gap-2 align-center justify-center">
			<Info />
			<ThemeToggle />
		</div>
	</div>
	{@render children()}
</div>
