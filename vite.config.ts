import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';
import { syncShortcodes } from './src/lib/server/shortcodes';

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
	server: {
		fs: {
			allow: ['site'], // Verzeichnis erlauben
		},
	},
	plugins: [
		shortcodeSyncPlugin(),
		tailwindcss(),
		sveltekit()
	]
});
