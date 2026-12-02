// The parables Jesus told to describe the kingdom, grouped by the aspect of
// the kingdom each one opens up. Each parable gets its own page at
// /the-kingdom/<slug>, laid out like the article pages (KingdomArticle).
//
// A parable's page is "written" once it has sections; until then it shows the
// passage and summary with a note that the study is still being prepared.
// Fill a parable in by adding `sections` (and optionally `keyPoints`,
// `questions`) in the same shape as KINGDOM_STUDY in the-kingdom.js.

/** @typedef {{ heading?: string, paragraphs?: string[], quote?: { text: string, cite?: string } }} Section */

/**
 * @typedef {object} Parable
 * @property {string} slug
 * @property {string} name        Short name, used on cards and in the walk-through.
 * @property {string} aspect      Id of the aspect it belongs to.
 * @property {string} reference   Every place the parable is told.
 * @property {string} passageCite The verses quoted on the page.
 * @property {string} passage     KJV.
 * @property {string} summary     One or two sentences: what it shows of the kingdom.
 * @property {Section[]} [sections]
 * @property {string[]} [keyPoints]
 * @property {string[]} [questions]
 */

/** The aspects of the kingdom, in the order the hub lists them. */
export const ASPECTS = [
	{
		id: 'how-it-enters',
		title: 'How the kingdom enters',
		lede: 'It is sown, not imposed. The kingdom begins as a word received into a heart.'
	},
	{
		id: 'how-it-grows',
		title: 'How the kingdom grows',
		lede: 'From something too small to notice, working from the inside out, until the whole is changed.'
	},
	{
		id: 'what-it-is-worth',
		title: 'What the kingdom is worth',
		lede: 'Found, it is worth everything a person has.'
	},
	{
		id: 'who-is-in-it',
		title: 'Who is in the kingdom',
		lede: 'Good and bad grow side by side until the harvest; the separating is not ours to do.'
	},
	{
		id: 'how-it-rules',
		title: 'How the King rules',
		lede: 'The law of the kingdom is the character of its King: mercy received becomes mercy given.'
	},
	{
		id: 'the-invitation',
		title: 'The invitation and the readiness',
		lede: 'Everyone is called. What matters is being ready, and using what the King has entrusted.'
	}
];

/** @type {Parable[]} */
export const PARABLES = [
	{
		slug: 'the-sower',
		name: 'The Sower',
		aspect: 'how-it-enters',
		reference: 'Matthew 13:3–23 · Mark 4:3–20 · Luke 8:5–15',
		passageCite: 'Matthew 13:19, 23',
		passage:
			'When any one heareth the word of the kingdom, and understandeth it not, then cometh the wicked one, and catcheth away that which was sown in his heart… But he that received seed into the good ground is he that heareth the word, and understandeth it; which also beareth fruit.',
		summary:
			'The seed is the word of the kingdom and the ground is the heart. The kingdom does not arrive by force; it is sown, and whether it takes root depends on how it is received.'
	},
	{
		slug: 'the-seed-growing-secretly',
		name: 'The Seed Growing Secretly',
		aspect: 'how-it-enters',
		reference: 'Mark 4:26–29',
		passageCite: 'Mark 4:26–28',
		passage:
			'So is the kingdom of God, as if a man should cast seed into the ground; and should sleep, and rise night and day, and the seed should spring and grow up, he knoweth not how. For the earth bringeth forth fruit of herself; first the blade, then the ear, after that the full corn in the ear.',
		summary:
			'Once sown, the kingdom grows by a life of its own - he knoweth not how. It comes without observation, in stages, and the growth is God’s work, not ours.'
	},
	{
		slug: 'the-mustard-seed',
		name: 'The Mustard Seed',
		aspect: 'how-it-grows',
		reference: 'Matthew 13:31–32 · Mark 4:30–32 · Luke 13:18–19',
		passageCite: 'Matthew 13:31–32',
		passage:
			'The kingdom of heaven is like to a grain of mustard seed, which a man took, and sowed in his field: which indeed is the least of all seeds: but when it is grown, it is the greatest among herbs, and becometh a tree, so that the birds of the air come and lodge in the branches thereof.',
		summary:
			'The kingdom begins as the least of all seeds - in one person, then a handful of disciples - and becomes a tree that others shelter in.'
	},
	{
		slug: 'the-leaven',
		name: 'The Leaven',
		aspect: 'how-it-grows',
		reference: 'Matthew 13:33 · Luke 13:20–21',
		passageCite: 'Matthew 13:33',
		passage:
			'The kingdom of heaven is like unto leaven, which a woman took, and hid in three measures of meal, till the whole was leavened.',
		summary:
			'Hidden inside, the kingdom works outward until the whole is changed. It transforms from within rather than ruling from above.'
	},
	{
		slug: 'the-hidden-treasure',
		name: 'The Hidden Treasure',
		aspect: 'what-it-is-worth',
		reference: 'Matthew 13:44',
		passageCite: 'Matthew 13:44',
		passage:
			'Again, the kingdom of heaven is like unto treasure hid in a field; the which when a man hath found, he hideth, and for joy thereof goeth and selleth all that he hath, and buyeth that field.',
		summary:
			'A man stumbles on the kingdom and, for joy, gives up everything to have it. Nothing he gives compares with what he gains.'
	},
	{
		slug: 'the-pearl-of-great-price',
		name: 'The Pearl of Great Price',
		aspect: 'what-it-is-worth',
		reference: 'Matthew 13:45–46',
		passageCite: 'Matthew 13:45–46',
		passage:
			'Again, the kingdom of heaven is like unto a merchant man, seeking goodly pearls: who, when he had found one pearl of great price, went and sold all that he had, and bought it.',
		summary:
			'This time the man is searching. Whether found by accident or after a long search, the kingdom is worth all that a person has.'
	},
	{
		slug: 'the-wheat-and-the-tares',
		name: 'The Wheat and the Tares',
		aspect: 'who-is-in-it',
		reference: 'Matthew 13:24–30, 36–43',
		passageCite: 'Matthew 13:24–25',
		passage:
			'The kingdom of heaven is likened unto a man which sowed good seed in his field: but while men slept, his enemy came and sowed tares among the wheat, and went his way.',
		summary:
			'An enemy sows among the good seed, and both are left to grow together until the harvest. The kingdom exists in a world still contested.'
	},
	{
		slug: 'the-dragnet',
		name: 'The Dragnet',
		aspect: 'who-is-in-it',
		reference: 'Matthew 13:47–50',
		passageCite: 'Matthew 13:47–48',
		passage:
			'Again, the kingdom of heaven is like unto a net, that was cast into the sea, and gathered of every kind: which, when it was full, they drew to shore, and sat down, and gathered the good into vessels, but cast the bad away.',
		summary:
			'The net gathers of every kind; the sorting comes at the end of the world. The gospel goes out to all, and judgment decides who is in.'
	},
	{
		slug: 'the-unforgiving-servant',
		name: 'The Unforgiving Servant',
		aspect: 'how-it-rules',
		reference: 'Matthew 18:23–35',
		passageCite: 'Matthew 18:23, 33',
		passage:
			'Therefore is the kingdom of heaven likened unto a certain king, which would take account of his servants… Shouldest not thou also have had compassion on thy fellowservant, even as I had pity on thee?',
		summary:
			'The King forgives a debt no servant could pay, and expects that mercy to pass on. Where the King rules, his character rules.'
	},
	{
		slug: 'the-labourers-in-the-vineyard',
		name: 'The Labourers in the Vineyard',
		aspect: 'how-it-rules',
		reference: 'Matthew 20:1–16',
		passageCite: 'Matthew 20:1, 15',
		passage:
			'For the kingdom of heaven is like unto a man that is an householder, which went out early in the morning to hire labourers into his vineyard… Is it not lawful for me to do what I will with mine own? Is thine eye evil, because I am good?',
		summary:
			'The last hired are paid the same as the first. The kingdom runs on the generosity of its King, not on what has been earned.'
	},
	{
		slug: 'the-marriage-of-the-kings-son',
		name: 'The Marriage of the King’s Son',
		aspect: 'the-invitation',
		reference: 'Matthew 22:1–14',
		passageCite: 'Matthew 22:2–3',
		passage:
			'The kingdom of heaven is like unto a certain king, which made a marriage for his son, and sent forth his servants to call them that were bidden to the wedding: and they would not come.',
		summary:
			'Those first invited refuse, so the invitation goes out to the highways - but the guest without the wedding garment is still put out.'
	},
	{
		slug: 'the-ten-virgins',
		name: 'The Ten Virgins',
		aspect: 'the-invitation',
		reference: 'Matthew 25:1–13',
		passageCite: 'Matthew 25:1',
		passage:
			'Then shall the kingdom of heaven be likened unto ten virgins, which took their lamps, and went forth to meet the bridegroom.',
		summary:
			'All ten wait and all ten sleep; what divides them is the oil. Readiness for the King is something no one can lend to another.'
	},
	{
		slug: 'the-talents',
		name: 'The Talents',
		aspect: 'the-invitation',
		reference: 'Matthew 25:14–30',
		passageCite: 'Matthew 25:14',
		passage:
			'For the kingdom of heaven is as a man travelling into a far country, who called his own servants, and delivered unto them his goods.',
		summary:
			'The King entrusts his goods to his servants and returns to settle accounts. Those in the kingdom are stewards of what is his.'
	}
];

/** @param {string} slug */
export const getParable = (slug) => PARABLES.find((p) => p.slug === slug);

/** @param {string} id */
export const getAspect = (id) => ASPECTS.find((a) => a.id === id);

/** @param {string} id */
export const parablesFor = (id) => PARABLES.filter((p) => p.aspect === id);

/** @param {Parable} parable */
export const isWritten = (parable) => (parable.sections?.length ?? 0) > 0;

/** @param {string} slug */
export function getParableNeighbours(slug) {
	const index = PARABLES.findIndex((p) => p.slug === slug);
	return {
		index,
		previous: index > 0 ? PARABLES[index - 1] : null,
		next: index >= 0 && index < PARABLES.length - 1 ? PARABLES[index + 1] : null
	};
}
