import { error, redirect } from '@sveltejs/kit';

export function load({ locals }) {
  if (!locals.user) {
    throw redirect(302, '/login');
  }
  if (!locals.user.isAdmin) {
    throw error(403, 'This account does not have admin access.');
  }

  return {
    user: locals.user
  };
}
