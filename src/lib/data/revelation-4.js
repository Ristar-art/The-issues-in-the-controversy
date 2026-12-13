// Revelation 4 — the throne room, as the chapter itself lists it. Each element
// carries the verse it is built from and an anchor: the point in the scene the
// hotspot label is pinned to.
//
// The One seated on the throne is rendered as a figure of light — form and
// robe, and no face. The chapter gives an appearance, jasper and sardine
// stone, rather than features, so the scene stops where the text stops.

export const THRONE_ELEMENTS = [
	{
		id: 'throne',
		num: '01',
		label: 'The throne',
		refs: 'Revelation 4:2–3',
		note: 'A throne was set in heaven, and one sat on it - to look upon like a jasper and a sardine stone.',
		// Set beside the figure rather than over it, so the label never covers it.
		anchor: [3.8, 6.2, 1.2]
	},
	{
		id: 'rainbow',
		num: '02',
		label: 'The rainbow',
		refs: 'Revelation 4:3',
		note: 'And there was a rainbow round about the throne, in sight like unto an emerald.',
		anchor: [0, 17.6, -1.5]
	},
	{
		id: 'elders',
		num: '03',
		label: 'The four and twenty elders',
		refs: 'Revelation 4:4',
		note: 'Four and twenty seats, and upon the seats four and twenty elders sitting, clothed in white raiment, with crowns of gold on their heads.',
		anchor: [14.6, 4, 9.6]
	},
	{
		id: 'voices',
		num: '04',
		label: 'Lightnings and voices',
		refs: 'Revelation 4:5',
		note: 'And out of the throne proceeded lightnings and thunderings and voices.',
		anchor: [-5.5, 9, 1]
	},
	{
		id: 'lamps',
		num: '05',
		label: 'The seven lamps',
		refs: 'Revelation 4:5',
		note: 'Seven lamps of fire burning before the throne, which are the seven Spirits of God.',
		anchor: [0, 3.6, 8.6]
	},
	{
		id: 'sea',
		num: '06',
		label: 'The sea of glass',
		refs: 'Revelation 4:6',
		note: 'And before the throne there was a sea of glass, like unto crystal.',
		anchor: [9.5, 0.3, 13]
	},
	{
		id: 'creatures',
		num: '07',
		label: 'The four living creatures',
		refs: 'Revelation 4:6–8',
		note: 'Four beasts full of eyes before and behind - the first like a lion, the second like a calf, the third with the face of a man, the fourth like a flying eagle.',
		anchor: [-10.4, 5.6, 4.8]
	},
	{
		// The one element here that comes from the next chapter: the room is
		// set in Revelation 4, and the company round about it is numbered
		// in Revelation 5.
		id: 'company',
		num: '08',
		label: 'The innumerable company',
		refs: 'Revelation 5:11',
		note: 'The voice of many angels round about the throne and the beasts and the elders - the number of them ten thousand times ten thousand, and thousands of thousands.',
		anchor: [-27, 9, -27]
	}
];

/**
 * The four faces, set round about the throne — two to either side, so all
 * four stand in view from before it. `angle` is measured round the throne
 * from the front.
 */
export const LIVING_CREATURES = [
	{ id: 'man', label: 'The face of a man', angle: -0.78 },
	{ id: 'lion', label: 'Like a lion', angle: -1.65 },
	{ id: 'calf', label: 'Like a calf', angle: 0.78 },
	{ id: 'eagle', label: 'Like a flying eagle', angle: 1.65 }
];
