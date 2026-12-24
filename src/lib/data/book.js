// David Clayton's illustrated study, and which of its chapters each page follows.
// Page numbers are pages of the PDF, not the numbers printed on the paper.

export const BOOK = {
	title: 'Daniel & Revelation: The Kingdom Lost and Restored',
	author: 'David Clayton',
	pdf: '/pdfs/Daniel_and_Revelation_The_Kingdom_Lost_and_Restored.pdf',
	href: '/book'
};

const CHAPTERS = [
	null,
	['The Last Revelation of Jesus Christ', 11],
	['The Book That Was Sealed and Opened', 23],
	['The Kingdom That Must Be Restored', 34],
	['The Judgment Begins in Heaven', 50],
	['The Seven Seals', 61],
	['The Seven Trumpets', 78],
	['The Little Book and the Two Witnesses', 93],
	['The Dragon and the Woman', 111],
	['The Beast From the Sea', 129],
	['Babylon and the Eighth King', 145]
];

/**
 * Longest matching route wins. [chapter, page where it differs from the start]
 * @type {Record<string, [number, number?]>}
 */
const ROUTES = {
	'/faoundations': [1],
	'/the-kingdom': [3],
	'/the-bigger-picture': [3],
	'/the-bigger-picture/revelation': [4],
	'/seals': [5],
	'/the-144000': [5, 69],
	'/seventh-seal': [6, 78],
	'/flashbacks': [6, 89],
	'/the-little-book': [7],
	'/temple-measured': [7, 97],
	'/the-two-witnesses': [7, 101],
	'/the-dragon': [8],
	'/the-dragon/the-persecution': [8, 121],
	'/the-dragon/the-fall-of-satan': [8, 117],
	'/the-beast': [9],
	'/the-beast/seven-heads': [9, 131],
	'/the-beast/horns-and-woman': [10],
	'/the-false-prophet': [9, 138]
};

/** @param {string} pathname */
export function chapterFor(pathname) {
	const route = Object.keys(ROUTES)
		.filter((r) => pathname === r || pathname.startsWith(r + '/'))
		.sort((a, b) => b.length - a.length)[0];
	if (!route) return null;
	const [number, page] = ROUTES[route];
	const [title, start] = /** @type {[string, number]} */ (CHAPTERS[number]);
	return { number, title, href: `${BOOK.href}?page=${page ?? start}` };
}
