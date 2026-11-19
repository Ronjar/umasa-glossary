import { error } from '@sveltejs/kit';
import { getAllEntryPaths, getShortcodeForPath } from '$lib/shortcode.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return getAllEntryPaths().map((entryPath) => {
		const parts = entryPath.split('/');
		return {
			subject: parts[0],
			grade: parts[1],
			slug: parts[2]
		};
	});
};

export const load: PageLoad = async ({ params }) => {
	try {
		const site = await import(`../../../../../glossary/${params.subject}/${params.grade}/${params.slug}.md`);
		const entryPath = `${params.subject}/${params.grade}/${params.slug}`;
		const shortcode = getShortcodeForPath(entryPath) ?? '';

		return {
			content: site.default,
			meta: site.metadata,
			shortcode,
			path: entryPath,
			details: {
				subject: params.subject,
				grade: params.grade
			}
		};
	} catch (e) {
		error(404, `Could not find ${params.slug}`);
	}
};
