import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';
import { syncShortcodes } from './src/lib/server/shortcodes';
import { mdsvex } from "mdsvex";
import mdsvexConfig from './mdsvex.config.mjs';

function shortcodeSyncPlugin(): Plugin {
	return {
		name: 'shortcode-sync',
		buildStart() {
			syncShortcodes();
		},
		configureServer() {
			syncShortcodes();
		}
	};
}

export default defineConfig({
	plugins: [
		mdsvex(mdsvexConfig),
		shortcodeSyncPlugin(),
		tailwindcss(),
		sveltekit()
	]
});
