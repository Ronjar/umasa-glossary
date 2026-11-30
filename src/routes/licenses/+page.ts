// src/routes/licenses/+page.ts
import type { PageLoad } from './$types';

export const prerender = true;

export interface LicenseEntry {
	name: string;
	version: string;
	licenses: string;
	repository?: string;
	publisher?: string;
	licenseText?: string;
}

export const load: PageLoad = async ({ fetch }) => {
	const res = await fetch('/licenses.json');
	const raw: Record<string, Partial<LicenseEntry>> = await res.json();

	const licenses: LicenseEntry[] = Object.entries(raw)
		.map(([key, entry]) => {
			// Letztes '@' suchen, damit Scoped Packages wie "@sveltejs/kit@2.5.0" korrekt getrennt werden
			const lastAt = key.lastIndexOf('@');
			const fallbackName = lastAt > 0 ? key.slice(0, lastAt) : key;
			const fallbackVersion = lastAt > 0 ? key.slice(lastAt + 1) : '';

			return {
				...entry,
				name: entry.name || fallbackName,
				version: entry.version || fallbackVersion,
				licenses: entry.licenses || 'Unbekannt'
			};
		})
		.sort((a, b) => a.name.localeCompare(b.name));

	return { licenses };
};