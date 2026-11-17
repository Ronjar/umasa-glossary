import type { Entry } from '$lib/types.js';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const res = await fetch('/api/entries');
	const entries: Entry[] = await res.json();

	return { entries };
};
