// The four prophetic visions of Daniel, each as its own study page under
// /overview/daniel. The overview page states what each vision restores in a
// sentence; these are the long-form studies behind those sentences, drawn from
// the Bible-class transcripts kept beside each route.
//
// Kept apart from daniel-study.js and daniel-visions.js so the overview and
// its chart stay light: only the vision page itself imports the long study.

import theGreatImage from './daniel-chapters/the-great-image.js';
import theFourBeasts from './daniel-chapters/the-four-beasts.js';
import ramGoatAndHorn from './daniel-chapters/ram-goat-and-horn.js';
import kingsOfNorthAndSouth from './daniel-chapters/kings-of-north-and-south.js';

/**
 * @typedef {object} VisionStudy
 * @property {string} slug
 * @property {string} href
 * @property {string} chapter    Which chapter or chapters the vision covers.
 * @property {string} aspect     Which aspect of the kingdom it restores.
 * @property {string} title      Page title, in two halves so the second can be set in italic.
 * @property {string} titleEm
 * @property {string} eyebrow
 * @property {string} blurb      One line, used in the vision switcher.
 * @property {string} reference  The passage, for the aside and the verse links.
 * @property {string} ends       How the vision ends.
 * @property {string} intro
 * @property {string} pullQuote
 * @property {{ heading: string, plate?: string, paragraphs: string[], verses?: { ref: string, text?: string }[] }[]} sections
 * @property {{ ref: string, text?: string }[]} keyVerses
 * @property {string[]} takeaways
 */

/** @type {VisionStudy[]} */
export const VISION_STUDIES = [theGreatImage, theFourBeasts, ramGoatAndHorn, kingsOfNorthAndSouth];

/** @param {string} slug */
export const getVisionStudy = (slug) => VISION_STUDIES.find((study) => study.slug === slug) ?? null;

/**
 * Where a study sits in the set, and which studies sit either side of it — the
 * four visions are read in order, so each page ends by pointing at the next.
 * @param {string} slug
 */
export function visionPosition(slug) {
	const index = VISION_STUDIES.findIndex((study) => study.slug === slug);
	if (index < 0) return null;
	return {
		number: index + 1,
		total: VISION_STUDIES.length,
		previous: VISION_STUDIES[index - 1] ?? null,
		next: VISION_STUDIES[index + 1] ?? null
	};
}
