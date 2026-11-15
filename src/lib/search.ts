import type { Entry, SearchOptions } from './types.js';

/**
 * Filter and search glossary entries.
 *
 * - `query`   — case-insensitive substring match on the entry title
 * - `subject` — exact match on Fach
 * - `grade`   — exact match on Klassenstufe
 * - `tags`    — entry must contain at least one of the given tags
 *
 * All filters are optional and combined with AND logic.
 */
export function searchEntries(entries: Entry[], options: SearchOptions = {}): Entry[] {
	const { query, subject, grade, tags } = options;
	const normalizedQuery = query?.toLowerCase().trim();

	return entries.filter((entry) => {
		if (normalizedQuery && !entry.title.toLowerCase().includes(normalizedQuery)) {
			return false;
		}
		if (subject && entry.subject !== subject) {
			return false;
		}
		if (grade && entry.grade !== grade) {
			return false;
		}
		if (tags && tags.length > 0) {
			if (!entry.tags || !tags.some((t) => entry.tags!.includes(t))) {
				return false;
			}
		}
		return true;
	});
}
