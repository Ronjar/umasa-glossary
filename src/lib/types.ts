/** A single glossary entry (metadata only, no rendered content). */
export interface Entry {
	/** Filename without extension */
	slug: string;
	/** Display title (from frontmatter — falls back to slug) */
	title: string;
	/** Subject / Fach — derived from directory name */
	subject: string;
	/** Grade level / Klassenstufe — derived from directory name */
	grade: string;
	/** Short description (optional frontmatter field) */
	description?: string;
	/** Tags for filtering (optional frontmatter field) */
	tags?: string[];
	/** URL path segment: "subject/grade/slug" */
	path: string;
	/** Unique deterministic shortcode for quick access (e.g. "7cz9k") */
	shortcode: string;
}

/** Available filter values extracted from all entries. */
export interface GlossaryMeta {
	/** All subjects (Fächer) that contain at least one entry */
	subjects: string[];
	/** All grade levels (Klassenstufen) that contain at least one entry */
	grades: string[];
}

/** Options accepted by `searchEntries()`. All fields are optional and combined with AND logic. */
export interface SearchOptions {
	/** Free-text query — case-insensitive substring match on entry title */
	query?: string;
	/** Filter by subject (exact match) */
	subject?: string;
	/** Filter by grade (exact match) */
	grade?: string;
	/** Filter by tags — entry must include at least one of these */
	tags?: string[];
}
