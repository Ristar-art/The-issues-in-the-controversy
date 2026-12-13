// Turns a scripture citation as the studies write it ("John 12:31–32",
// "Daniel 12:4, 8–10", "Genesis 3") into its page on biblehub.com. A verse
// range or list links to its first verse; a bare chapter links to the KJV
// chapter, the translation the studies quote.

/**
 * @param {string} reference
 * @returns {string | null} the URL, or null when the citation can't be read
 */
export function biblehubUrl(reference) {
	const match = reference.trim().match(/^((?:[1-3]\s)?[A-Za-z ]+?)\s+(\d+)(?::(\d+))?/);
	if (!match) return null;
	const [, rawBook, chapter, verse] = match;
	const book = rawBook === 'Rev' ? 'Revelation' : rawBook;
	const slug = book.toLowerCase().replace(/\s+/g, '_');
	return verse
		? `https://biblehub.com/${slug}/${chapter}-${verse}.htm`
		: `https://biblehub.com/kjv/${slug}/${chapter}.htm`;
}

/**
 * Splits a compound citation ("Revelation 1:11, 19 · 1:10") into its parts,
 * each with its own link. A part with no book of its own ("1:10") takes the
 * book of the one before it.
 * @param {string} refs
 * @returns {{ text: string, href: string | null }[]}
 */
export function biblehubParts(refs) {
	let book = '';
	return refs.split(/\s*[·;]\s*/).filter(Boolean).map((text) => {
		const bare = /^\d+(?::\d+)?\s*([,–-]|$)/.test(text);
		const full = bare && book ? `${book} ${text}` : text;
		const m = full.match(/^((?:[1-3]\s)?[A-Za-z ]+?)\s+\d/);
		if (m) book = m[1];
		return { text, href: biblehubUrl(full) };
	});
}

const BOOKS =
	'Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|(?:1|2) Samuel|(?:1|2) Kings|(?:1|2) Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|(?:1|2) Corinthians|Galatians|Ephesians|Philippians|Colossians|(?:1|2) Thessalonians|(?:1|2) Timothy|Titus|Philemon|Hebrews|James|(?:1|2) Peter|(?:1|2|3) John|Jude|Revelation|Rev';
const REF = new RegExp(`\\b(?:${BOOKS}) \\d+(?::\\d+(?:[–-]\\d+)?(?:, ?\\d+(?:[–-]\\d+)?)*)?`, 'g');

/**
 * Splits running prose into text and scripture citations so each citation can
 * be linked. Only real book names match, so "Chapters 10" or "The 144" don't.
 * @param {string} text
 * @returns {{ text: string, href: string | null }[]}
 */
export function linkScripture(text) {
	/** @type {{ text: string, href: string | null }[]} */
	const out = [];
	let last = 0;
	for (const m of text.matchAll(REF)) {
		if (m.index < last) continue;
		if (m.index > last) out.push({ text: text.slice(last, m.index), href: null });
		out.push({ text: m[0], href: biblehubUrl(m[0]) });
		last = m.index + m[0].length;
		// "Daniel 11:1–22; 12:1" - a bare chapter:verse after a ; or · keeps the book.
		const book = m[0].replace(/\s+\d.*$/, '');
		const more = /^(\s*[·;]\s*)(\d+:\d+(?:[–-]\d+)?(?:, ?\d+(?:[–-]\d+)?)*)/;
		let tail;
		while ((tail = more.exec(text.slice(last)))) {
			out.push({ text: tail[1], href: null });
			out.push({ text: tail[2], href: biblehubUrl(`${book} ${tail[2]}`) });
			last += tail[0].length;
		}
	}
	if (last < text.length) out.push({ text: text.slice(last), href: null });
	return out;
}
