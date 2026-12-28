// The book of Revelation in four divisions, chapters 1–22.
//
// The shape of the argument: divisions 2 and 3 are deliberate counterparts.
// Both are a kingdom put on trial, and their five steps answer one another
// point for point — the same moment told once from Christ's side and once from
// the beast's. `pair` carries that correspondence, and is what the chart lights
// when a step is hovered.

/**
 * @typedef {object} OutlineItem
 * @property {string} id
 * @property {string} label
 * @property {string} refs
 * @property {string} note
 * @property {string} [href] The study section that explains it, linked when pinned.
 * @property {{ src: string, alt: string }} [picture] Shown beside the summary, where one fits.
 * @property {number} [pair] Index of the answering step in the other kingdom's trial.
 */

/**
 * @type {{
 *   id: string, num: number, title: string | null, chapters: number[],
 *   range: string, vertical: boolean, blurb: string, items: OutlineItem[]
 * }[]}
 */
export const DIVISIONS = [
	{
		id: 'introduction',
		num: 1,
		title: null,
		chapters: [1, 2, 3],
		range: 'Revelation 1–3',
		// Narrow columns in the reference chart, set vertically as they are there.
		vertical: true,
		blurb: 'The book introduces itself, and Christ walks among the seven churches.',
		items: [
			{
				id: 'i-intro',
				label: 'Introduction',
				refs: 'Revelation 1',
				note: 'The revelation of Jesus Christ, given to show His servants things which must shortly come to pass.',
				href: '/the-bigger-picture/revelation#the-day-of-the-lord',
				picture: { src: '/plates/christ-among-the-lampstands.webp', alt: 'Christ in shining white among golden lampstands, with John at his feet' }
			},
			{
				id: 'i-letters',
				label: 'Letters to the seven churches',
				refs: 'Revelation 2–3',
				note: 'Seven letters to seven churches - commendation, rebuke and promise to him that overcometh.',
				href: '/churches'
			}
		]
	},
	{
		id: 'christ',
		num: 2,
		title: "Christ's kingdom judged",
		chapters: [4, 5, 6, 7, 8, 9, 10, 11],
		range: 'Revelation 4–11',
		vertical: false,
		blurb: "The court is seated and Christ's own kingdom - His church - is the first examined.",
		items: [
			{
				id: 'c-history',
				label: 'The history of the Church examined.',
				refs: 'Revelation 4–6',
				note: 'The throne, the sealed book, and the horsemen carrying the church from its purity to its corruption.',
				href: '/seals',
				picture: { src: '/plates/breaking-of-the-seals.webp', alt: 'A lamb’s hoof breaking red wax seals, with horsemen riding out of the torn scroll' },
				pair: 1
			},
			{
				id: 'c-gospel',
				label: 'The final preaching of the gospel.',
				refs: 'Revelation 10:8–11',
				note: 'The little book is eaten, and the command comes to prophesy again before many peoples and nations.',
				href: '/the-little-book#sweet-and-bitter',
				picture: { src: '/plates/sweet-then-bitter.webp', alt: 'John tasting the little book with joy, and then holding his stomach in pain' },
				pair: 2
			},
			{
				id: 'c-sealed',
				label: 'Followers of Christ examined and sealed.',
				refs: 'Revelation 7:1–8; 11:1–2',
				note: 'The servants of God are sealed in their foreheads, and the temple and its worshippers are measured.',
				href: '/the-144000#the-seal',
				picture: { src: '/The 144 000.jpg', alt: 'An angel sealing a man in the forehead before the banners of the tribes' },
				pair: 3
			},
			{
				id: 'c-grace',
				label: 'The end of grace.',
				refs: 'Revelation 8:5',
				note: '"Then the angel took the censer, filled it with fire from the altar, and hurled it on the earth; and there came peals of thunder, rumblings, flashes of lightning and an earthquake." - the offer of mercy closes.',
				href: '/seventh-seal#censer',
				picture: { src: '/plates/censer-cast-to-earth.webp', alt: 'An angel pouring fire from a golden censer down onto the earth' },
				pair: 4
			},
			{
				id: 'c-kingdom',
				label: 'Christ receives His kingdom.',
				refs: 'Revelation 11:15–18',
				note: 'The kingdoms of this world become the kingdoms of our Lord and of His Christ.',
				href: '/seventh-seal/seventh-trumpet#the-kingdom-received-and-the-kingdom-taken',
				pair: 5
			}
		]
	},
	{
		id: 'beast',
		num: 3,
		title: "The beast's kingdom judged",
		chapters: [12, 13, 14, 15, 16, 17, 18, 19],
		range: 'Revelation 12–19',
		vertical: false,
		blurb: 'The same trial, run again over the rival kingdom - its history, its followers, and its end.',
		items: [
			{
				id: 'b-history',
				label: 'The history of the beast revealed.',
				refs: 'Revelation 12–13',
				note: 'The dragon, the beast from the sea and the beast from the earth, and where each of them came from.',
				href: '/the-beast/seven-heads#the-seven-empires',
				picture: { src: '/plates/dragon-and-two-beasts.webp', alt: 'A red dragon above the beast from the sea and the beast from the earth' },
				pair: 1
			},
			{
				id: 'b-assault',
				label: 'The final assault against Christians.',
				refs: 'Revelation 13:5–7, 15',
				note: 'War made with the saints, and death decreed for those who will not worship the image.',
				href: '/the-beast/war-on-the-saints#the-patience-of-the-saints',
				picture: { src: '/plates/image-of-the-beast.webp', alt: 'A crowd bowing before a statue of the first beast, with the second beast beside it' },
				pair: 2
			},
			{
				id: 'b-marked',
				label: 'Followers of the beast are marked.',
				refs: 'Revelation 13:16–17',
				note: 'A mark in the right hand or forehead, without which no man may buy or sell - the counterfeit of the seal.',
				href: '/the-false-prophet/the-prophet#before-him',
				pair: 3
			},
			{
				id: 'b-probation',
				label: 'The close of probation.',
				refs: 'Revelation 15:5–8; 16:1',
				note: 'No man is able to enter the temple till the plagues are fulfilled, and the vials are poured out.',
				href: '/seventh-seal#silence',
				picture: { src: '/plates/temple-in-heaven.webp', alt: 'Golden temple doors standing open on the ark of the covenant' },
				pair: 4
			},
			{
				id: 'b-end',
				label: "The end of the beast's kingdom.",
				refs: 'Revelation 17:14; 19:19–21',
				note: 'The Lamb overcomes them, and the beast and the false prophet are taken.',
				href: '/the-beast#one-beast-four-places',
				pair: 5
			}
		]
	},
	{
		id: 'consummation',
		num: 4,
		title: null,
		chapters: [20, 21, 22],
		range: 'Revelation 20–22',
		vertical: true,
		blurb: 'After both kingdoms are judged: the thousand years, the last assize, and the earth made new.',
		items: [
			{
				id: 'e-millennium',
				label: 'The Millennium.',
				refs: 'Revelation 20:1–6',
				note: 'Satan bound a thousand years, and the saints reigning with Christ in judgement.',
				href: '/the-two-witnesses#the-bottomless-pit'
			},
			{
				id: 'e-judgment',
				label: 'The final judgment.',
				refs: 'Revelation 20:11–15',
				note: 'The great white throne, the books opened, and every man judged out of the things written.',
				href: '/foundations#progress'
			},
			{
				id: 'e-newearth',
				label: 'The new earth.',
				refs: 'Revelation 21:1–22:5',
				note: 'A new heaven and a new earth, and God Himself dwelling with His people.',
				href: '/foundations#progress',
				picture: { src: '/plates/new-jerusalem.webp', alt: 'A man with a staff looking up at a shining city coming down from the sky' }
			},
			{
				id: 'e-closing',
				label: 'Closing exhortations.',
				refs: 'Revelation 22:6–21',
				note: 'Behold, I come quickly - the book closes with invitation and warning.'
			}
		]
	}
];

/** Column proportions, taken from the widths in the reference chart. */
export const DIVISION_WIDTHS = [80, 188, 194, 80];

/** Every item, flattened with the division it belongs to. */
export const OUTLINE_ITEMS = DIVISIONS.flatMap((division) =>
	division.items.map((item) => ({
		...item,
		divisionId: division.id,
		divisionNum: division.num,
		divisionTitle: division.title,
		range: division.range
	}))
);
