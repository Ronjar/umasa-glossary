import { browser } from '$app/environment';

const COOKIE_NAME = 'embed_consent';

function hasConsentCookie(): boolean {
	if (!browser) return false;
	return document.cookie
		.split('; ')
		.some((row) => row.startsWith(`${COOKIE_NAME}=true`));
}

class EmbedConsent {
	allowed = $state(hasConsentCookie());

	allow() {
		if (browser) {
			document.cookie = `${COOKIE_NAME}=true; path=/; max-age=31536000; SameSite=Lax`;
		}
		this.allowed = true;
	}

	revoke() {
		if (browser) {
			document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
		}
		this.allowed = false;
	}
}

export const embedConsent = new EmbedConsent();