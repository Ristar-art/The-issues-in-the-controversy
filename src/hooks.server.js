import { json, redirect } from '@sveltejs/kit';
import { adminAuth } from '$lib/firebase/admin';
import { isAdminToken } from '$lib/server/admin';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  const session = event.cookies.get('session');

  if (session) {
    try {
      const decoded = await adminAuth.verifyIdToken(session);
      event.locals.user = {
        uid: decoded.uid,
        email: decoded.email,
        isAdmin: isAdminToken(decoded)
      };
    } catch {
      // Invalid or expired token — clear the cookie
      event.cookies.delete('session', { path: '/' });
    }
  }

  // Every write to the CMS API is admin-only. /api/session is how an admin
  // signs in, so it does its own check.
  const { pathname } = event.url;
  if (
    pathname.startsWith('/api/') &&
    pathname !== '/api/session' &&
    !SAFE_METHODS.has(event.request.method) &&
    !event.locals.user?.isAdmin
  ) {
    return json({ error: 'Admin access required' }, { status: event.locals.user ? 403 : 401 });
  }

  // /overview became /the-bigger-picture; old links and bookmarks follow.
  if (pathname === '/overview' || pathname.startsWith('/overview/')) {
    redirect(301, pathname.replace('/overview', '/the-bigger-picture') + event.url.search);
  }

  // The Foundations page was first published under a misspelt address.
  if (pathname === '/faoundations') {
    redirect(301, '/foundations' + event.url.search);
  }

  return resolve(event);
}
