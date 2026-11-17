import { error, redirect } from '@sveltejs/kit';
import { getAllShortcodes, getPathForShortcode } from '$lib/shortcode.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return getAllShortcodes().map((code) => ({ code }));
};

export const load: PageLoad = ({ params }) => {
	const targetPath = getPathForShortcode(params.code);

	if (targetPath) {
		redirect(308, `/glossary/${targetPath}`);
	}

	error(404, `Shortcode "${params.code}" wurde nicht gefunden.`);
};
