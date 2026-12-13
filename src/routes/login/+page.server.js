import { redirect } from '@sveltejs/kit';

export function load({ locals }) {
  // If already logged in as an admin, go straight to the dashboard
  if (locals.user?.isAdmin) {
    throw redirect(302, '/admin');
  }
}
