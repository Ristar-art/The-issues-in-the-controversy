// The order a newcomer reads the studies in. The Start Here page lists it and
// the Previous / Next bar at the foot of each study walks it, so moving a line
// here changes both.

/** @typedef {{ href: string, title: string }} PathStudy */
/** @typedef {{ title: string, body: string, studies: PathStudy[] }} PathStep */

export const START_HREF = '/start-here';

/** @type {PathStep[]} */
export const READING_PATH = [
	{
		title: 'What the fight is about',
		body: 'Satan has brought charges against God. Begin here, because every later study is part of the answer.',
		studies: [{ href: '/foundations', title: 'Foundations' }]
	},
	{
		title: 'The whole story at a glance',
		body: 'God’s people lost a kingdom. Daniel shows it being restored, and Revelation tells the same story in full.',
		studies: [
			{ href: '/the-bigger-picture', title: 'The Bigger Picture' },
			{ href: '/the-bigger-picture/daniel', title: 'Daniel’s Visions' },
			{ href: '/the-bigger-picture/revelation', title: 'The Plan of Revelation' }
		]
	},
	{
		title: 'What Christ’s kingdom is',
		body: 'It is Christ ruling inside people. Once that is clear, the symbols are easier to follow.',
		studies: [
			{ href: '/the-kingdom', title: 'The Kingdom' },
			{ href: '/the-kingdom/the-gospel-of-the-kingdom', title: 'The Gospel of the Kingdom' }
		]
	},
	{
		title: 'The church and the court',
		body: 'The court sits in heaven and the sealed book is opened.',
		studies: [{ href: '/seals', title: 'The Seven Seals' }]
	},
	{
		title: 'A people made ready',
		body: 'The trumpets sound, and Revelation goes back to show how God’s people were prepared for that time.',
		studies: [
			{ href: '/seventh-seal', title: 'The Seventh Seal' },
			{ href: '/flashbacks', title: 'Flashbacks' },
			{ href: '/the-144000', title: 'The 144,000' },
			{ href: '/the-little-book', title: 'The Little Book' },
			{ href: '/temple-measured', title: 'The Temple Measured' },
			{ href: '/the-two-witnesses', title: 'The Two Witnesses' }
		]
	},
	{
		title: 'The enemy behind it all',
		body: 'Revelation 12 opens the case against Satan’s kingdom, and shows that he has already lost.',
		studies: [{ href: '/the-dragon', title: 'The Dragon' }]
	},
	{
		title: 'The powers he works through',
		body: 'The two beasts of Revelation 13: who they are, what they do, and what they are not.',
		studies: [
			{ href: '/the-beast', title: 'The Beast' },
			{ href: '/the-false-prophet', title: 'The False Prophet' }
		]
	}
];

const FLAT = READING_PATH.flatMap((step, i) => step.studies.map((s) => ({ ...s, step: i + 1 })));

/**
 * Where a page sits in the path. Null for pages that are not on it, which
 * includes the parts inside a study: those have their own links.
 * @param {string} pathname
 */
export function pathPosition(pathname) {
	const i = FLAT.findIndex((s) => s.href === pathname.replace(/\/+$/, ''));
	if (i < 0) return null;
	return { step: FLAT[i].step, previous: FLAT[i - 1] ?? null, next: FLAT[i + 1] ?? null };
}
