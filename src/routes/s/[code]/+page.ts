import { error, redirect } from '@sveltejs/kit';
import { generateShortcode } from '$lib/shortcode.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	const modules = import.meta.glob('/src/glossary/*/*/*.{md,mdx,svx}');
	return Object.keys(modules).map((file) => {
		const parts = file.split('/');
		const filename = parts[parts.length - 1];
		const slug = filename.replace(/\.(md|mdx|svx)$/, '');
		const grade = parts[parts.length - 2];
		const subject = parts[parts.length - 3];
		const entryPath = `${subject}/${grade}/${slug}`;
		return { code: generateShortcode(entryPath) };
	});
};

export const load: PageLoad = ({ params }) => {
	const modules = import.meta.glob('/src/glossary/*/*/*.{md,mdx,svx}');
	const code = params.code.trim().toLowerCase();

	for (const file of Object.keys(modules)) {
		const parts = file.split('/');
		const filename = parts[parts.length - 1];
		const slug = filename.replace(/\.(md|mdx|svx)$/, '');
		const grade = parts[parts.length - 2];
		const subject = parts[parts.length - 3];
		const entryPath = `${subject}/${grade}/${slug}`;
		if (generateShortcode(entryPath).toLowerCase() === code) {
			redirect(308, `/glossary/${subject}/${grade}/${slug}`);
		}
	}

	error(404, `Shortcode "${params.code}" wurde nicht gefunden.`);
};
