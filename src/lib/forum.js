import { api } from '$lib/api.js';

/**
 * @typedef {'visible' | 'held' | 'removed'} Status
 * @typedef {{ id: number; author: string; title: string; body: string; created_at: string; status: Status; hold_reason?: string; locked: boolean; mine: boolean; reply_count: number; last_activity: string; author_uid?: string; open_reports?: number }} Thread
 * @typedef {{ id: number; thread_id: number; author: string; body: string; created_at: string; status: Status; hold_reason?: string; mine: boolean; author_uid?: string; open_reports?: number }} Reply
 * @typedef {{ kind: 'thread' | 'reply'; id: number; thread_id: number; thread_title: string; author: string; author_uid?: string; body: string; created_at: string; status: Status; hold_reason?: string; open_reports: number; report_reasons: string[] }} QueueItem
 * @typedef {{ items: QueueItem[]; banned_users: { uid: string; display_name: string }[] }} Queue
 */

/** @returns {Promise<Thread[]>} */
export const listThreads = () => api('/api/forum/threads');

/** @param {number|string} id @returns {Promise<{ thread: Thread; replies: Reply[] }>} */
export const getThread = (id) => api(`/api/forum/threads/${encodeURIComponent(id)}`);

/** @param {{ title: string; body: string; website?: string }} input @returns {Promise<Thread>} */
export const createThread = (input) => api('/api/forum/threads', { method: 'POST', json: input });

/** @param {number|string} id @param {{ body: string; website?: string }} input @returns {Promise<Reply>} */
export const createReply = (id, input) =>
	api(`/api/forum/threads/${encodeURIComponent(id)}/replies`, { method: 'POST', json: input });

/** @param {'thread'|'reply'} kind @param {number} id */
export const deletePost = (kind, id) =>
	api(`/api/forum/${kind === 'thread' ? 'threads' : 'replies'}/${id}`, { method: 'DELETE' });

/** @param {'thread'|'reply'} kind @param {number} id @param {string} reason @returns {Promise<{ hidden: boolean }>} */
export const reportPost = (kind, id, reason) =>
	api('/api/forum/reports', { method: 'POST', json: { target_type: kind, target_id: id, reason } });

// ----- moderators -----

/** @returns {Promise<Queue>} */
export const modQueue = () => api('/api/forum/mod/queue');

/** @param {'thread'|'reply'} kind @param {number} id @param {'approve'|'remove'|'restore'|'dismiss'} action */
export const moderate = (kind, id, action) =>
	api(`/api/forum/mod/${kind === 'thread' ? 'threads' : 'replies'}/${id}`, {
		method: 'POST',
		json: { action }
	});

/** @param {number} id @param {boolean} locked */
export const lockThread = (id, locked) =>
	api(`/api/forum/mod/threads/${id}/lock`, { method: 'POST', json: { locked } });

/** @param {string} uid @param {boolean} banned @param {boolean} [removeContent] */
export const banUser = (uid, banned, removeContent = false) =>
	api(`/api/forum/mod/users/${encodeURIComponent(uid)}/ban`, {
		method: 'POST',
		json: { banned, remove_content: removeContent }
	});

export const REPORT_REASONS = ['Spam or advertising', 'Abusive or hateful', 'Off-topic', 'Other'];

/** @param {string} iso */
export function formatDate(iso) {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	const secs = (Date.now() - d.getTime()) / 1000;
	if (secs < 60) return 'just now';
	if (secs < 3600) return `${Math.floor(secs / 60)} min ago`;
	if (secs < 86400) return `${Math.floor(secs / 3600)} h ago`;
	return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** @param {unknown} e @param {string} fallback */
export const errorText = (e, fallback) => (e instanceof Error && e.message ? e.message : fallback);
