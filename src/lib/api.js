/**
 * Resolves where the Rust (Actix) backend lives and wraps fetch for it.
 *
 *  - Production build (`vite build`): always VITE_API_URL_PROD.
 *  - Development (`vite dev`): pings the local server's /api/health. If it
 *    answers, the local server is used; if it is not running, requests fall
 *    back to production so the site still works without the backend started.
 *
 * Env (in .env):
 *   VITE_API_URL_LOCAL=http://localhost:8080
 *   VITE_API_URL_PROD=https://api.your-domain.com
 */

const LOCAL_URL = trimSlash(import.meta.env.VITE_API_URL_LOCAL || 'http://localhost:8080');
const PROD_URL = trimSlash(import.meta.env.VITE_API_URL_PROD || '');
const PROBE_TIMEOUT_MS = 1200;

/** @param {string} url */
function trimSlash(url) {
	return url.replace(/\/+$/, '');
}

/** @type {Promise<string> | null} */
let basePromise = null;

/** @param {typeof fetch} fetchFn */
async function localIsUp(fetchFn) {
	const ctrl = new AbortController();
	const timer = setTimeout(() => ctrl.abort(), PROBE_TIMEOUT_MS);
	try {
		const res = await fetchFn(`${LOCAL_URL}/api/health`, { signal: ctrl.signal });
		return res.ok;
	} catch {
		return false;
	} finally {
		clearTimeout(timer);
	}
}

/**
 * The backend base URL, resolved once per page load.
 * @param {typeof fetch} [fetchFn]
 * @returns {Promise<string>}
 */
export function apiBase(fetchFn = fetch) {
	if (!basePromise) {
		basePromise = (async () => {
			if (!import.meta.env.DEV) return PROD_URL;
			if (await localIsUp(fetchFn)) {
				console.info(`[api] using local backend ${LOCAL_URL}`);
				return LOCAL_URL;
			}
			console.info(`[api] local backend not running; using ${PROD_URL || '(VITE_API_URL_PROD unset)'}`);
			return PROD_URL;
		})();
	}
	return basePromise;
}

/**
 * Supplies the signed-in user's Firebase ID token (or null). Set by
 * $lib/auth.svelte.js so this module doesn't import Firebase itself.
 * @type {(forceRefresh?: boolean) => Promise<string | null>}
 */
let tokenProvider = async () => null;

/** @param {typeof tokenProvider} fn */
export function setTokenProvider(fn) {
	tokenProvider = fn;
}

export class ApiError extends Error {
	/** @param {number} status @param {string} message */
	constructor(status, message) {
		super(message);
		this.status = status;
	}
}

/**
 * JSON request against the backend. Throws ApiError with the server's message.
 * @param {string} path e.g. '/api/forum/threads'
 * @param {RequestInit & { json?: unknown }} [opts]
 * @param {typeof fetch} [fetchFn]
 */
export async function api(path, opts = {}, fetchFn = fetch) {
	const base = await apiBase(fetchFn);
	if (!base) throw new ApiError(0, 'The community server is not configured.');

	const { json, headers, ...rest } = opts;

	/** @param {boolean} refresh */
	const send = async (refresh) => {
		const token = await tokenProvider(refresh);
		/** @type {Record<string, string>} */
		const h = { Accept: 'application/json', ...(/** @type {Record<string, string>} */ (headers)) };
		if (token) h.Authorization = `Bearer ${token}`;
		/** @type {RequestInit} */
		const init = { ...rest, headers: h };
		if (json !== undefined) {
			init.body = JSON.stringify(json);
			h['Content-Type'] = 'application/json';
		}
		try {
			return { res: await fetchFn(`${base}${path}`, init), hadToken: !!token };
		} catch {
			throw new ApiError(0, 'Could not reach the community server.');
		}
	};

	let { res, hadToken } = await send(false);
	// A rejected token is usually just expired: refresh it once and retry.
	if (res.status === 401 && hadToken) ({ res } = await send(true));

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		throw new ApiError(res.status, text || res.statusText || 'Request failed');
	}
	return res.status === 204 ? null : res.json();
}
