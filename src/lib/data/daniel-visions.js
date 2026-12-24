// The visions of Daniel, set side by side. Each vision covers the same march of
// empires; each one begins later than the last and goes further into detail.
// Read across a row and it is one empire seen four times over.
//
// PICTURES: `img` draws a picture inside the box itself; `picture` is the one
// shown beside the summary when a box, row or column is picked.

export const VISION_COLUMNS = [
	{ id: 'empire', label: 'The empire', sub: 'History', refs: null, picture: { src: '/plates/daniel-and-revelation.webp', alt: 'Two books, Daniel and Revelation' } },
	{ id: 'daniel-2', label: 'Daniel 2', sub: 'The great image', refs: 'Daniel 2:31–45', picture: { src: '/plates/great-image.webp', alt: 'The great image of Daniel 2' } },
	{ id: 'daniel-7', label: 'Daniel 7', sub: 'The four beasts', refs: 'Daniel 7:1–8, 17–25', picture: { src: '/Daniel’s Four Beasts Amidst the Storm.webp', alt: 'The four beasts of Daniel 7' } },
	{ id: 'daniel-8', label: 'Daniel 8', sub: 'Ram, goat & horn', refs: 'Daniel 8:1–14, 20–25', picture: { src: '/plates/ram-and-goat.webp', alt: 'The goat charging the ram' } },
	{ id: 'daniel-11', label: 'Daniel 11–12', sub: 'Kings of the north & south', refs: 'Daniel 11:1–45; 12:1', picture: { src: '/chart/kings-north-and-south.webp', alt: 'Two rulers facing each other with their armies behind them' } }
];

/** Column proportions, taken from the reference chart. */
export const VISION_WIDTHS = [118, 110, 98, 92, 92];

/**
 * @typedef {object} VisionCell
 * @property {string} caption  What the plate shows.
 * @property {string} refs
 * @property {string} note
 * @property {string | null} [img] Path to a picture inside the box.
 * @property {{ src: string, alt: string }} picture Shown beside the summary.
 */

/**
 * The rows. `statue` is the band of the great image belonging to that empire —
 * the one figure runs the height of the chart, divided as the image itself is
 * divided. The closing row is marked `apart`: the stone is no part of the
 * image but the thing that strikes it, so it stands clear of the figure.
 * @type {{
 *   id: string, empire: string, era: string, apart?: boolean,
 *   statue: { part: string, material: string, tone: string, refs: string, note: string, picture: { src: string, alt: string } },
 *   daniel7: VisionCell, daniel8: VisionCell | null, daniel11: VisionCell | null
 * }[]}
 */
export const VISION_ROWS = [
	{
		id: 'babylon',
		empire: 'Babylon',
		era: '605 – 539 BC',
		statue: {
			part: 'Head',
			material: 'Gold',
			picture: { src: '/chart/head.webp', alt: 'The golden head of the image' },
			tone: '#d4a53c',
			refs: 'Daniel 2:32, 37–38',
			note: 'Thou art this head of gold - the kingdom named to its own king by the prophet.'
		},
		daniel7: {
			caption: "Lion with eagle's wings",
			refs: 'Daniel 7:4',
			note: 'The wings are plucked and a man’s heart given to it - the beast that was humbled.',
			img: null,
			picture: { src: '/chart/lion.webp', alt: 'A lion with eagle’s wings' }
		},
		daniel8: null,
		daniel11: null
	},
	{
		id: 'medo-persia',
		empire: 'Medo-Persia',
		era: '539 – 331 BC',
		statue: {
			part: 'Breast & arms',
			material: 'Silver',
			picture: { src: '/chart/breast.webp', alt: 'The silver breast and arms of the image' },
			tone: '#b9bec4',
			refs: 'Daniel 2:32, 39',
			note: 'An inferior kingdom rises after Babylon - two arms for the two peoples in it.'
		},
		daniel7: {
			caption: 'Bear raised on one side',
			refs: 'Daniel 7:5',
			note: 'Three ribs in its mouth, and the word: arise, devour much flesh.',
			img: null,
			picture: { src: '/chart/bear.webp', alt: 'A bear with three ribs in its mouth' }
		},
		daniel8: {
			caption: 'Ram with two horns',
			refs: 'Daniel 8:3–4, 20',
			note: 'The higher horn came up last - Persia rising above Media, and named outright by Gabriel.',
			img: null,
			picture: { src: '/chart/ram.webp', alt: 'A ram with two horns' }
		},
		daniel11: {
			caption: 'The kings of Persia',
			refs: 'Daniel 11:2',
			note: 'Three kings yet in Persia, and a fourth far richer, who stirs all up against Greece.',
			img: null,
			picture: { src: '/chart/persians.webp', alt: 'Armed horsemen charging into battle' }
		}
	},
	{
		id: 'greece',
		empire: 'Greece',
		era: '331 – 168 BC',
		statue: {
			part: 'Belly & thighs',
			material: 'Brass',
			picture: { src: '/chart/belly.webp', alt: 'The brass belly and thighs of the image' },
			tone: '#a8762f',
			refs: 'Daniel 2:32, 39',
			note: 'A third kingdom of brass, which shall bear rule over all the earth.'
		},
		daniel7: {
			caption: 'Leopard, four wings, four heads',
			refs: 'Daniel 7:6',
			note: 'Speed doubled and dominion given - and after its head, four.',
			img: null,
			picture: { src: '/chart/leopard.webp', alt: 'A leopard with four wings and four heads' }
		},
		daniel8: {
			caption: 'He-goat with a notable horn',
			refs: 'Daniel 8:5–8, 21',
			note: 'It crossed the earth without touching the ground; the great horn broke, and four came up.',
			img: null,
			picture: { src: '/chart/goat.webp', alt: 'A he-goat with one great horn, leaping' }
		},
		daniel11: {
			caption: 'The mighty king, then north and south',
			refs: 'Daniel 11:3–13',
			note: 'A mighty king rules and his kingdom is broken toward the four winds. Two of the four parts become the king of the north and the king of the south.',
			img: null,
			picture: { src: '/chart/kings-north-and-south.webp', alt: 'Two rulers facing each other with their armies behind them' }
		}
	},
	{
		id: 'rome',
		empire: 'Rome',
		era: '168 BC – AD 476',
		statue: {
			part: 'Legs',
			material: 'Iron',
			picture: { src: '/chart/legs.webp', alt: 'The iron legs of the image' },
			tone: '#7c8188',
			refs: 'Daniel 2:33, 40',
			note: 'The fourth kingdom, strong as iron, breaking in pieces and bruising all before it.'
		},
		daniel7: {
			caption: 'Dreadful beast, iron teeth',
			refs: 'Daniel 7:7',
			note: 'Diverse from all before it, devouring and stamping the residue with its feet.',
			img: null,
			picture: { src: '/chart/dreadful-beast.webp', alt: 'A dreadful beast with iron teeth and ten horns' }
		},
		daniel8: {
			caption: 'The little horn',
			refs: 'Daniel 8:9–12, 23–25',
			note: 'Waxing great toward the south, the east and the pleasant land, and against the host of heaven.',
			img: null,
			picture: { src: '/chart/little-horn.webp', alt: 'A goat’s head with a little horn growing long toward the south and east over a map' }
		},
		daniel11: {
			caption: 'Rome and the Caesars',
			refs: 'Daniel 11:14–28',
			note: 'The titles pass to Rome: it stands in the glorious land, and under the Caesars the prince of the covenant is broken.',
			img: null,
			picture: { src: '/chart/rome-and-caesars.webp', alt: 'Roman soldiers storming the walls of a burning city' }
		}
	},
	{
		id: 'divided-rome',
		empire: 'Divided Rome',
		era: 'AD 476 onward',
		statue: {
			part: 'Feet & toes',
			material: 'Iron & clay',
			picture: { src: '/chart/feet.webp', alt: 'The feet of iron mixed with clay' },
			tone: '#8a6a5a',
			refs: 'Daniel 2:33, 41–43',
			note: 'Partly strong, partly broken; they mingle themselves but do not cleave one to another.'
		},
		daniel7: {
			caption: 'Ten horns',
			refs: 'Daniel 7:7, 24',
			note: 'Ten kings out of this kingdom, and after them another, diverse from the first.',
			img: null,
			picture: { src: '/chart/ten-horns.webp', alt: 'The ten horns of the dreadful beast' }
		},
		daniel8: null,
		daniel11: {
			caption: 'The last king of the north',
			refs: 'Daniel 11:29–45',
			note: 'From verse 29 a religious power does the work of the little horn, and from verse 36 a king exalts himself above every god. The last king of the north comes to his end, and none shall help him.',
			img: null,
			picture: { src: '/Beast arising from pit.webp', alt: 'A beast rising out of the bottomless pit' }
		}
	},
	{
		id: 'kingdom-of-heaven',
		empire: 'The kingdom of Heaven',
		era: 'Everlasting',
		apart: true,
		statue: {
			part: 'The stone',
			material: 'Cut without hands',
			picture: { src: '/plates/stone-and-mountain.webp', alt: 'The stone striking the image and becoming a mountain' },
			tone: '#dfe3e8',
			refs: 'Daniel 2:34–35, 44–45',
			note: 'It smites the image on its feet, and becomes a great mountain filling the whole earth - a kingdom that shall never be destroyed.'
		},
		daniel7: {
			caption: 'The Son of Man',
			refs: 'Daniel 7:13–14, 27',
			note: 'He comes with the clouds of heaven to the Ancient of days, and there is given him dominion that shall not pass away.',
			img: null,
			picture: { src: '/chart/son-of-man.webp', alt: 'One like the Son of man coming with the clouds of heaven' }
		},
		daniel8: {
			caption: 'The sanctuary is cleansed',
			refs: 'Daniel 8:14',
			note: 'Unto two thousand and three hundred days; then shall the sanctuary be cleansed - the answer to the horn that cast down the place of it.',
			img: null,
			picture: { src: '/plates/day-of-atonement.webp', alt: 'The high priest before the ark on the Day of Atonement' }
		},
		daniel11: {
			caption: 'Thy people shall be delivered',
			refs: 'Daniel 12:1',
			note: 'The great prince that standeth for the children of thy people - the line of kings runs out, he stands up, and thy people are delivered.',
			img: null,
			picture: { src: '/plates/michael-stands-up.webp', alt: 'Christ in the clouds above a burning city, with people looking up in hope' }
		}
	}
];

/** Every picture cell, flattened — used for plate numbering and lookups. */
export const VISION_CELLS = VISION_ROWS.flatMap((row) =>
	/** @type {const} */ (['daniel7', 'daniel8', 'daniel11'])
		.map((key) => ({ key, cell: row[key] }))
		.filter(({ cell }) => cell)
		.map(({ key, cell }) => ({
			id: `${row.id}-${key}`,
			columnId: key === 'daniel7' ? 'daniel-7' : key === 'daniel8' ? 'daniel-8' : 'daniel-11',
			rowId: row.id,
			empire: row.empire,
			...(/** @type {VisionCell} */ (cell))
		}))
);

/**
 * Where each plate (by cell id) and each band of the image (by row id) is
 * explained: the vision study, and the heading of the section within it.
 * The headings must match the ones in daniel-chapters/.
 * @type {Record<string, [string, string]>}
 */
const EXPLAINED = {
	babylon: ['the-great-image', '“Thou art this head of gold” — a man standing for his kingdom'],
	'medo-persia': ['the-great-image', 'An image built to be read in both directions'],
	greece: ['the-great-image', 'What “all the earth” actually covers'],
	rome: ['the-great-image', 'An image built to be read in both directions'],
	'divided-rome': ['the-great-image', 'Divided, not overthrown'],
	'kingdom-of-heaven': ['the-great-image', 'The stone, the mountain, and the hands that had no part in it'],
	'babylon-daniel7': ['the-four-beasts', 'The lion with eagle’s wings'],
	'medo-persia-daniel7': ['the-four-beasts', 'The bear raised up on one side'],
	'greece-daniel7': ['the-four-beasts', 'The leopard with four wings and four heads'],
	'rome-daniel7': ['the-four-beasts', 'A beast with no name'],
	'divided-rome-daniel7': ['the-four-beasts', 'Ten horns, and a horn with the eyes of a man'],
	'kingdom-of-heaven-daniel7': ['the-four-beasts', 'The clouds in verse 13 go the wrong way for the second coming'],
	'medo-persia-daniel8': ['ram-goat-and-horn', 'The ram with two uneven horns'],
	'greece-daniel8': ['ram-goat-and-horn', 'The goat from the west that touched not the ground'],
	'rome-daniel8': ['ram-goat-and-horn', 'The horn’s work, point by point'],
	'kingdom-of-heaven-daniel8': ['ram-goat-and-horn', '2,300 days, and a sanctuary restored rather than cleansed'],
	'medo-persia-daniel11': ['kings-of-north-and-south', 'Persia and Greece, named without symbols'],
	'greece-daniel11': ['kings-of-north-and-south', 'The marriage, the murder and the revenge'],
	'rome-daniel11': ['kings-of-north-and-south', 'Rome enters, and the titles change hands'],
	'divided-rome-daniel11': ['kings-of-north-and-south', '“But it shall not be as the former, or as the latter”'],
	'kingdom-of-heaven-daniel11': ['kings-of-north-and-south', 'What the end actually is']
};

/**
 * The link to the section explaining a plate or a band, if there is one.
 * The anchor is built the way VisionStudy.svelte builds its section ids.
 * @param {string} id
 */
export function explainedAt(id) {
	const entry = EXPLAINED[id];
	if (!entry) return null;
	const [slug, heading] = entry;
	const anchor = heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
	return `/the-bigger-picture/daniel/${slug}#${anchor}`;
}
