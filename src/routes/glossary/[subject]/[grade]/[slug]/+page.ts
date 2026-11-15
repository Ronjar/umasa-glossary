import { error } from '@sveltejs/kit';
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
		return { subject, grade, slug };
	});
};

export const load: PageLoad = async ({ params }) => {
	try {
		const site = await import(`../../../../../glossary/${params.subject}/${params.grade}/${params.slug}.md`);
		const entryPath = `${params.subject}/${params.grade}/${params.slug}`;

		return {
			content: site.default,
			meta: site.metadata,
			shortcode: generateShortcode(entryPath),
			path: entryPath
		};
	} catch (e) {
		error(404, `Could not find ${params.slug}`);
	}
};
