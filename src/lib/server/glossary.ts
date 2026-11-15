import fs from 'node:fs';
import path from 'node:path';
import type { Entry, GlossaryMeta } from '$lib/types.js';
import { generateShortcode, validateAndMapShortcodes } from '$lib/shortcode.js';

const GLOSSARY_DIR = path.join(process.cwd(), 'src', 'glossary');
const EXTENSIONS = ['.md', '.mdx', '.svx'];

// ── Frontmatter parser ──────────────────────────────────────────────────────

function parseFrontmatter(raw: string): Record<string, unknown> {
	const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return {};

	const block = match[1];
	const meta: Record<string, unknown> = {};
	let currentKey = '';

	for (const line of block.split('\n')) {
		// YAML list item (e.g. "  - value")
		if (/^\s+-\s/.test(line) && currentKey) {
			const val = line.replace(/^\s+-\s+/, '').trim().replace(/^['"]|['"]$/g, '');
			if (!Array.isArray(meta[currentKey])) meta[currentKey] = [];
			(meta[currentKey] as string[]).push(val);
			continue;
		}

		const idx = line.indexOf(':');
		if (idx === -1) continue;

		currentKey = line.slice(0, idx).trim();
		const rawVal = line.slice(idx + 1).trim();

		if (!rawVal) continue; // value follows as list items

		// Inline array: [a, b, c]
		if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
			meta[currentKey] = rawVal
				.slice(1, -1)
				.split(',')
				.map((s) => s.trim().replace(/^['"]|['"]$/g, ''));
		} else {
			meta[currentKey] = rawVal.replace(/^['"]|['"]$/g, '');
		}
	}

	return meta;
}

// ── Directory scanning ──────────────────────────────────────────────────────

function scanGradeDir(dir: string, subject: string, grade: string): Entry[] {
	if (!fs.existsSync(dir)) return [];

	return fs
		.readdirSync(dir)
		.filter((f) => EXTENSIONS.some((ext) => f.endsWith(ext)))
		.map((file) => {
			const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
			const meta = parseFrontmatter(raw);
			const slug = file.replace(/\.(md|mdx|svx)$/, '');
			const entryPath = `${subject}/${grade}/${slug}`;

			return {
				slug,
				title: (meta.title as string) ?? slug,
				subject,
				grade,
				description: meta.description as string | undefined,
				tags: meta.tags as string[] | undefined,
				path: entryPath,
				shortcode: generateShortcode(entryPath)
			};
		});
}

// ── Public API ──────────────────────────────────────────────────────────────

let _cache: Entry[] | null = null;

/** Return every glossary entry. Result is cached after the first call. */
export function getEntries(): Entry[] {
	if (_cache) return _cache;

	const entries: Entry[] = [];

	if (!fs.existsSync(GLOSSARY_DIR)) {
		_cache = entries;
		return entries;
	}

	const subjects = fs
		.readdirSync(GLOSSARY_DIR, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => d.name);

	for (const subject of subjects) {
		const subjectDir = path.join(GLOSSARY_DIR, subject);
		const grades = fs
			.readdirSync(subjectDir, { withFileTypes: true })
			.filter((d) => d.isDirectory())
			.map((d) => d.name);

		for (const grade of grades) {
			entries.push(...scanGradeDir(path.join(subjectDir, grade), subject, grade));
		}
	}

	validateAndMapShortcodes(entries);
	_cache = entries;
	return entries;
}

/** Return entry matching the given shortcode (case-insensitive). */
export function getEntryByShortcode(code: string): Entry | undefined {
	const entries = getEntries();
	const normalized = code.trim().toLowerCase();
	return entries.find((e) => e.shortcode.toLowerCase() === normalized);
}

/** Return deduplicated, sorted lists of available subjects and grades. */
export function getMeta(): GlossaryMeta {
	const entries = getEntries();
	return {
		subjects: [...new Set(entries.map((e) => e.subject))].sort(),
		grades: [...new Set(entries.map((e) => e.grade))].sort((a, b) => Number(a) - Number(b))
	};
}
