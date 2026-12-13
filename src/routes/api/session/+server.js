import { json } from '@sveltejs/kit';
import { adminAuth } from '$lib/firebase/admin';
import { isAdminToken } from '$lib/server/admin';

export async function POST({ request, cookies }) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return json({ error: 'ID token is required' }, { status: 400 });
    }

    // Verify the token is valid (works with both emulator and production)
    const decoded = await adminAuth.verifyIdToken(idToken);

    // The session cookie is only for the CMS. Forum members sign in with the
    // same Firebase project but must not get an admin session.
    if (!isAdminToken(decoded)) {
      return json({ error: 'This account does not have admin access.' }, { status: 403 });
    }

    cookies.set('session', idToken, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 5 // 5 days
    });

    return json({ success: true });
  } catch (err) {
    console.error('Failed to create session:', err);
    return json({ error: 'Invalid credentials' }, { status: 401 });
  }
}

export async function DELETE({ cookies }) {
  cookies.delete('session', { path: '/' });
  return json({ success: true });
}
