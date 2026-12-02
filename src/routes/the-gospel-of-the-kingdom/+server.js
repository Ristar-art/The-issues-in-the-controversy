import { redirect } from '@sveltejs/kit';

// The study moved to /the-kingdom; keep the old address (and its links and
// search results) working.
export function GET() {
	throw redirect(308, '/the-kingdom');
}
