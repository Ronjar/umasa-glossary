import { steps } from '@mdsvex/plugin-steps';
import { tabs } from '@mdsvex/plugin-tabs';
import { callouts } from '@mdsvex/plugin-callouts';
import { embeds } from '@mdsvex/plugin-embeds';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { diagram } from '@mdsvex/plugin-diagram';
import { emoji } from '@mdsvex/plugin-emoji';
import { java, processing } from './src/lib/scripts/twinkleplop-processing.mjs';

/** @type {import('mdsvex').MdsvexOptions} */
const config = {
	extensions: ['.svx', '.md', '.mdx'],
	highlight: {
		languages: {
			java,
			processing,
			pde: 'processing',
		},
	},
	plugins: [
		steps(),
		tabs(),
		callouts(),
		{
			...embeds({ css: false }),
			module: '$lib/embeds/directives.js',
		},
		code_blocks(),
		diagram(),
		emoji(),
	],
};

export default config;