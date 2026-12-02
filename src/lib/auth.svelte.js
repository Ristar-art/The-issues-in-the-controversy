/**
 * Forum sign-in state, backed by the site's existing Firebase Auth project.
 * Firebase only runs in the browser here; during SSR `ready` stays false.
 */
import { browser } from '$app/environment';
import {
	onAuthStateChanged,
	signOut as fbSignOut,
	GoogleAuthProvider,
	signInWithPopup,
	signInWithEmailAndPassword,
	createUserWithEmailAndPassword,
	sendEmailVerification,
	sendPasswordResetEmail,
	updateProfile
} from 'firebase/auth';
import { auth } from '$lib/firebase/client';
import { api, setTokenProvider } from '$lib/api.js';

/**
 * @typedef {{ uid: string; display_name: string; is_admin: boolean; banned: boolean; email_verified: boolean }} Me
 */

export const session = $state({
	/** @type {import('firebase/auth').User | null} */
	user: null,
	/** Forum profile from the backend; null until loaded. @type {Me | null} */
	me: null,
	/** True once Firebase has reported the initial sign-in state. */
	ready: false,
	meError: ''
});

let started = false;

/** Starts listening to Firebase. Safe to call from every page. */
export function initAuth() {
	if (started || !browser) return;
	started = true;
	setTokenProvider(async (refresh) =>
		auth.currentUser ? auth.currentUser.getIdToken(refresh) : null
	);
	onAuthStateChanged(auth, async (user) => {
		session.user = user;
		session.me = null;
		session.ready = true;
		if (user) await refreshMe();
	});
}

export async function refreshMe() {
	session.meError = '';
	try {
		session.me = await api('/api/forum/me');
	} catch (e) {
		session.meError = e instanceof Error ? e.message : 'Could not load your profile.';
	}
}

/** Re-reads the user (e.g. after they click the verification link). */
export async function reloadUser() {
	if (!auth.currentUser) return;
	await auth.currentUser.reload();
	await auth.currentUser.getIdToken(true);
	session.user = auth.currentUser;
	await refreshMe();
}

export async function signInWithGoogle() {
	const provider = new GoogleAuthProvider();
	provider.setCustomParameters({ prompt: 'select_account' });
	await signInWithPopup(auth, provider);
}

/** @param {string} email @param {string} password */
export async function signInWithEmail(email, password) {
	await signInWithEmailAndPassword(auth, email, password);
}

/** @param {string} name @param {string} email @param {string} password */
export async function signUpWithEmail(name, email, password) {
	const { user } = await createUserWithEmailAndPassword(auth, email, password);
	if (name.trim()) await updateProfile(user, { displayName: name.trim() });
	await sendEmailVerification(user);
	// Profile was created before the display name was set; pick it up.
	await user.getIdToken(true);
	if (name.trim()) {
		await api('/api/forum/me', { method: 'PUT', json: { display_name: name.trim() } }).catch(() => {});
	}
	await refreshMe();
}

export async function resendVerification() {
	if (auth.currentUser) await sendEmailVerification(auth.currentUser);
}

/** @param {string} email */
export async function resetPassword(email) {
	await sendPasswordResetEmail(auth, email);
}

/** @param {string} name */
export async function setDisplayName(name) {
	await api('/api/forum/me', { method: 'PUT', json: { display_name: name } });
	await refreshMe();
}

export async function signOut() {
	await fbSignOut(auth);
}

/** Friendly text for Firebase auth error codes. @param {unknown} err */
export function authErrorMessage(err) {
	const code = /** @type {{ code?: string }} */ (err)?.code ?? '';
	switch (code) {
		case 'auth/popup-closed-by-user':
		case 'auth/cancelled-popup-request':
			return '';
		case 'auth/popup-blocked':
			return 'The sign-in popup was blocked. Please allow popups and try again.';
		case 'auth/invalid-credential':
		case 'auth/user-not-found':
		case 'auth/wrong-password':
			return 'Incorrect email or password.';
		case 'auth/email-already-in-use':
			return 'An account already exists with that email. Try signing in instead.';
		case 'auth/weak-password':
			return 'Please choose a password of at least 6 characters.';
		case 'auth/invalid-email':
			return 'Please enter a valid email address.';
		case 'auth/too-many-requests':
			return 'Too many attempts. Please wait a moment and try again.';
		case 'auth/account-exists-with-different-credential':
			return 'That email is already registered with a different sign-in method.';
		case 'auth/unauthorized-domain':
			return 'Sign-in is not enabled for this domain.';
		default:
			return err instanceof Error ? err.message : 'Sign-in failed. Please try again.';
	}
}
