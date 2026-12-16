import { redirect } from '@sveltejs/kit';

// The Revelation 17 page that lived here has been folded into the beast study:
// the heads into /the-beast/seven-heads, the horns and the woman into
// /the-beast/horns-and-woman. Old links land on the study's front page.
export function load() {
	redirect(301, '/the-beast');
}
