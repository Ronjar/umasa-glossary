import shortcodeRegistry from '../glossary/shortcodes.json';

const registry = shortcodeRegistry as Record<string, string>;

/** Returns the shortcode for a given canonical entry path (e.g. "Informatik/7/test"). */
export function getShortcodeForPath(entryPath: string): string | undefined {
	return registry[entryPath];
}

/** Returns the canonical entry path for a given shortcode. */
export function getPathForShortcode(code: string): string | undefined {
	const normalized = code.trim().toLowerCase();
	for (const [entryPath, c] of Object.entries(registry)) {
		if (c.toLowerCase() === normalized) return entryPath;
	}
	return undefined;
}

/** Returns all currently registered shortcodes. */
export function getAllShortcodes(): string[] {
	return Object.values(registry);
}

/** Returns all canonical entry paths currently registered with a shortcode. */
export function getAllEntryPaths(): string[] {
	return Object.keys(registry);
}
