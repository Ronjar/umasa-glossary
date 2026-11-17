import fs from 'node:fs';
import path from 'node:path';

const SHORTCODES_FILE = path.join(process.cwd(), 'src', 'glossary', 'shortcodes.json');
const GLOSSARY_DIR = path.join(process.cwd(), 'src', 'glossary');
const EXTENSIONS = ['.md', '.mdx', '.svx'];
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';

/**
 * Generates an unassigned random 3-character alphanumeric code.
 */
function generateRandomCode(existingCodes: Set<string>, length = 3): string {
	const maxCombinations = Math.pow(ALPHABET.length, length);
	if (existingCodes.size >= maxCombinations) {
		throw new Error(`Alle ${maxCombinations} 3-stelligen Shortcodes sind bereits belegt!`);
	}

	while (true) {
		let code = '';
		for (let i = 0; i < length; i++) {
			code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
		}
		if (!existingCodes.has(code)) {
			return code;
		}
	}
}

/**
 * Scans all markdown files in src/glossary, ensures each has a unique 3-char shortcode,
 * and updates src/glossary/shortcodes.json if new files were added.
 */
export function syncShortcodes(): Record<string, string> {
	let map: Record<string, string> = {};

	if (fs.existsSync(SHORTCODES_FILE)) {
		try {
			map = JSON.parse(fs.readFileSync(SHORTCODES_FILE, 'utf-8'));
		} catch {
			map = {};
		}
	}

	const existingCodes = new Set(Object.values(map).map((c) => c.toLowerCase()));
	let modified = false;

	if (fs.existsSync(GLOSSARY_DIR)) {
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
				const gradeDir = path.join(subjectDir, grade);
				const files = fs
					.readdirSync(gradeDir)
					.filter((f) => EXTENSIONS.some((ext) => f.endsWith(ext)));

				for (const file of files) {
					const slug = file.replace(/\.(md|mdx|svx)$/, '');
					const entryPath = `${subject}/${grade}/${slug}`;

					if (!map[entryPath]) {
						const newCode = generateRandomCode(existingCodes, 3);
						map[entryPath] = newCode;
						existingCodes.add(newCode.toLowerCase());
						modified = true;
					}
				}
			}
		}
	}

	if (modified || !fs.existsSync(SHORTCODES_FILE)) {
		const sortedMap: Record<string, string> = {};
		for (const key of Object.keys(map).sort()) {
			sortedMap[key] = map[key];
		}
		fs.writeFileSync(SHORTCODES_FILE, JSON.stringify(sortedMap, null, 2) + '\n', 'utf-8');
		return sortedMap;
	}

	return map;
}
