import { json } from '@sveltejs/kit';
import { getEntries } from '$lib/server/glossary.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	return json(getEntries());
};
