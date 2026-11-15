/**
 * Generates a stable, deterministic shortcode from a canonical path identifier.
 * Uses 32-bit FNV-1a hashing encoded in Base36 (alphanumeric lowercase).
 *
 * It is completely independent of file contents, frontmatter, and timestamps,
 * meaning editing an entry will never change its shortcode.
 */
export function generateShortcode(entryPath: string, length = 5): string {
	const normalized = entryPath.trim().toLowerCase().replace(/\\/g, '/');
	let hash = 2166136261;
	for (let i = 0; i < normalized.length; i++) {
		hash ^= normalized.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	const unsigned = hash >>> 0;
	return unsigned.toString(36).padStart(length, '0').slice(-length);
}

/**
 * Validates a list of entries for shortcode uniqueness and returns a map.
 * Throws an error if two different paths produce the same shortcode.
 */
export function validateAndMapShortcodes<T extends { shortcode: string; path: string }>(
	entries: T[]
): Map<string, T> {
	const map = new Map<string, T>();
	for (const entry of entries) {
		const existing = map.get(entry.shortcode);
		if (existing && existing.path.toLowerCase() !== entry.path.toLowerCase()) {
			throw new Error(
				`Shortcode collision detected: "${entry.shortcode}" is shared by "${existing.path}" and "${entry.path}".`
			);
		}
		map.set(entry.shortcode, entry);
	}
	return map;
}
