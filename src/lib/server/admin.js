import { env } from '$env/dynamic/private';

/**
 * Who may use the CMS (/admin and the write APIs). Signing in with Firebase
 * only proves who someone is; with forum sign-ups open to the public that is
 * no longer enough, so admin access needs a verified email on ADMIN_EMAILS
 * (comma-separated) or a Firebase custom claim `admin: true`.
 *
 * @param {{ email?: string; email_verified?: boolean; admin?: unknown }} token decoded ID token
 */
export function isAdminToken(token) {
	if (token.admin === true) return true;
	if (!token.email || token.email_verified !== true) return false;
	const allowed = (env.ADMIN_EMAILS ?? '')
		.split(',')
		.map((e) => e.trim().toLowerCase())
		.filter(Boolean);
	return allowed.includes(token.email.toLowerCase());
}
