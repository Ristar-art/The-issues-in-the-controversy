/**
 * Revelation 13:1-10, the beast that rises out of the sea.
 *
 * The study behind this page is five sittings of the same teacher across two
 * series. The first series reads verse 1 at length, goes to Revelation 17 to
 * define the heads and the horns, and carries on into verse 2. The second
 * series covers the same ground more briefly and then does what the first
 * never reaches: the beast tracked through Revelation 11, 17 and 19, the
 * wounded head, the worship, the forty-two months, the war on the saints and
 * the patience of the saints. Between them the first ten verses are covered,
 * and the page follows them in verse order.
 *
 * The study is read as a hub (/the-beast) and five parts under it, listed in
 * BEAST_PARTS at the foot of this file. The Revelation 17 material - the heads
 * one by one, the horns standing on the body, the woman - was once a page of
 * its own at /beast and is folded into parts one and two here.
 *
 * Where two sittings pull against each other - chiefly on whether the wound
 * has already been healed - both readings are on the page, under THE_WOUND,
 * rather than the tidier one being chosen for him.
 *
 * Verses 11-18 - the second beast, the image, the mark and the number - are in
 * neither series. They are listed at the end as held over, not filled in from
 * elsewhere. The second beast has its own route.
 *
 * Where he gives an expectation rather than an argument - the European Union
 * as the seventh head, what the last coalition will look like, what the mark
 * will turn out to be - the page says so too, in his own terms. He is explicit
 * that he may be wrong, and that is part of the teaching rather than a
 * footnote to it.
 */

export const TITLE = 'The Beast';

export const SUBTITLE =
	'A beast is a kingdom, and this one has seven heads. Which means it is not a man, not a church and not a century - it is the whole career of Satan’s kingdom on this planet, drawn as one animal.';

/* ---------------------------------------------------------------- Part two */

export const PART_TWO = {
	lede: 'Revelation has two halves, and the second one is not a repeat of the first. The same judgment is being held; the camera has moved to the other side of the court.',
	items: [
		{
			term: 'Revelation 4 - 11',
			meaning:
				'The kingdom of Christ examined. The throne, the book, the seals, the trumpets, the temple measured, the two witnesses: God’s government is the thing on trial, and it is cleared.',
			refs: 'Revelation 4:1; Revelation 11:1'
		},
		{
			term: 'Revelation 12 - 19',
			meaning:
				'The kingdom of Satan examined. The same history, read from the other kingdom’s side, so that the fruit of the government that accused God can be seen for what it grew.',
			refs: 'Revelation 12:3; Revelation 19:20'
		},
		{
			term: 'Why there is a second half at all',
			meaning:
				'Ask why Satan is still alive. Calvary settled the character of God and the salvation of man. It did not yet display what Satan’s system of government produces when it is allowed to run to the end.',
			refs: 'Revelation 12:7-9'
		},
		{
			term: 'Where chapter 12 left off',
			meaning:
				'The dragon failed to reach the woman, and turned on the remnant of her seed. Chapter 13 is what he turns on them with.',
			refs: 'Revelation 12:17'
		}
	],
	reading: [
		'Most of what goes wrong in this chapter goes wrong before the chapter starts. If the great controversy is not the frame, the beast has to be made into something small enough to fit whatever frame is left - a man, an office, a particular church, a particular century.',
		'The frame the study works in is the one the book itself sets up. Two governments were put in question in heaven. One of them has now been examined in full. Chapter 12 opened the case against the other, and chapter 13 is the first exhibit: the instrument the dragon uses once he can no longer reach the woman directly.'
	]
};

/* ------------------------------------------------------- Who stood, 13:1a */

export const THE_STANDING = {
	quote: 'And I stood upon the sand of the sea, and saw a beast rise up out of the sea, having seven heads and ten horns, and upon his horns ten crowns, and upon his heads the name of blasphemy.',
	refs: 'Revelation 13:1, KJV',
	lede: 'The first three words are disputed, and the dispute matters. The King James has John standing on the shore. Most modern versions have the dragon standing there.',
	versions: [
		{
			term: 'King James · World English',
			meaning:
				'“And I stood upon the sand of the sea.” The one standing is John, and the clause opens chapter 13.',
			refs: 'Revelation 13:1'
		},
		{
			term: 'NASB · NIV · NET',
			meaning:
				'“And the dragon stood on the sand of the seashore.” The one standing is the dragon, and the clause closes chapter 12 instead.',
			refs: 'Revelation 12:18'
		}
	],
	reading: [
		'The chapter break is not evidence either way. John did not write chapter divisions; they were added centuries later, and this one falls in an unhelpful place. The division is ours, and it is not inspired.',
		'The reason to prefer the dragon is the story. John was called up to heaven at the start of the vision and sees from there. He does not move unless there is a reason to move, and he has no reason to go down to a beach: he can see the beast rise from where he is.',
		'The dragon does have a reason to be there. He has just failed to destroy the woman, he has gone off to make war with the remnant of her seed, and the next thing the vision shows is a beast coming up out of the sea. He stands at the water’s edge and calls it up. That is how he makes the war he has just declared.'
	],
	note: 'Read that way, the opening clause is not scene-setting. It is the hinge between the two chapters: this beast is what the dragon reaches for when he cannot reach the woman.'
};

/* ------------------------------------------------------- One beast, not many */

export const ONE_BEAST = {
	lede: 'Before the heads can be counted, the animal has to be identified. Prophecy is not vague about what a beast is; it stops to say so.',
	keys: [
		{
			term: 'A beast is a kingdom',
			meaning:
				'The angel tells Daniel plainly. “These great beasts, which are four, are four kings which shall arise out of the earth” - and a few verses later the same fourth beast is “the fourth kingdom upon earth”. King and kingdom are used interchangeably.',
			refs: 'Daniel 7:17; Daniel 7:23'
		},
		{
			term: 'And a political one',
			meaning:
				'Every beast in Daniel is an empire: Babylon, Medo-Persia, Greece, Rome. Not one of them is a church, a creed or a priesthood.',
			refs: 'Daniel 2:37-40; Daniel 7:4-7'
		},
		{
			term: 'A religious power is a woman',
			meaning:
				'When prophecy wants to show a religious body it shows a woman - the one clothed with the sun, and the one sitting on many waters. A religious power is never drawn as a beast.',
			refs: 'Revelation 12:1; Revelation 17:1-3'
		},
		{
			term: 'So the beast is a system',
			meaning:
				'Not a person, and not an institution of a few hundred years. Prophecy tends not to focus on individuals at all; it focuses on institutions and systems, and this one is the sum of them.',
			refs: 'Revelation 13:1; Revelation 17:3'
		}
	],
	reading: [
		'Daniel saw four beasts, one after another. John sees one beast with seven heads, and the body of it is made out of Daniel’s animals - the leopard, the feet of the bear, the mouth of the lion. It is the same history, compressed into a single picture.',
		'That is what makes it a panorama rather than a snapshot. The dragon already has seven heads in chapter 12, standing in front of a woman who has not yet given birth; the heads were not all developed at that moment, and they are not all developed at this one. The image holds ages at once.',
		'And no single date can be its origin - not 538, not 1798, and not any year in the news. You do not say the life of Jesus began at Bethlehem. “Satan’s kingdom on this planet is one kingdom, not many kingdoms.”',
		'Many readers will already have an answer to “what is the beast?”, and it is not a system. For a long time Protestants, and Adventists in particular, have said the beast is the Roman Catholic Church - the papacy - and there is a reason it has lasted. The little horn of Daniel 7 does look like the papacy, the 1,260 years fit 538 to 1798, and the beast of chapter 13 is a blasphemous power that persecutes the saints. It is not an answer anyone reached carelessly.',
		'But the question here is narrower than whether the papacy matches the little horn. It is whether the papacy is the beast, the whole seven-headed creature that surfaces in chapters 11, 13, 17 and 19. The key above already points the other way: a beast is a political kingdom, and a religious power is a woman. If that is right, the papacy cannot be the beast. It has to be something else in the picture - and the book puts something else in the picture, in chapter 17, where the two appear together.'
	],
	turn: {
		eyebrow: 'The argument that settles it',
		lede: 'The papacy view fails on the book’s own text, and not on a matter of definitions. In chapter 17 the beast kills the woman.',
		points: [
			'In Revelation 17 the two are on screen together: a woman is sitting on the beast, and they are plainly not the same thing. She rides it; it carries her. At the end of the chapter the ten horns that belong to the beast turn on her - they hate her, make her desolate and naked, eat her flesh, and burn her with fire.',
			'Now read the usual identification into that. If the beast is the papacy and the woman is the Roman church, then the Vatican turns against the Roman Catholic Church, “and hate itself and eat its own flesh and burn itself with fire, which does not make any sense.”',
			'Nothing destroys itself in this prophecy. The beast destroys the woman, so they are two entities, not two departments of one. The beast is the political power; the woman is the religious power that has been riding it, through the ages, on the terms Scripture always uses for that arrangement - fornication, adultery, God’s professing people giving themselves to the world.'
		],
		refs: 'Revelation 17:1-3; Revelation 17:16'
	},
	note: 'This settles what the beast is not. It cannot be the papacy, because the papacy belongs with the woman. It cannot be Satan, because the dragon gives the beast his power. And it decides the mark before the mark is reached: if the beast is political, the mark is the mark of a political power.'
};

/* --------------------------------------------------------- One beast, four places */

export const FOUR_PLACES = {
	lede: 'There is one beast in Revelation, not several, and the book keeps the definite article on it. It surfaces four times, and the four together are what make a single identification possible.',
	items: [
		{
			term: 'Revelation 11:7',
			meaning:
				'“The beast that ascendeth out of the bottomless pit shall make war against them, and shall overcome them, and kill them.” Its only appearance in the first half of the book, and what it is doing there is killing the two witnesses.',
			refs: 'Revelation 11:7'
		},
		{
			term: 'Revelation 13:1',
			meaning:
				'A beast rising up out of the sea, seven heads, ten horns, ten crowns, the name of blasphemy. The panoramic view, with the whole career in one frame.',
			refs: 'Revelation 13:1'
		},
		{
			term: 'Revelation 17:8',
			meaning:
				'“The beast that thou sawest was, and is not; and shall ascend out of the bottomless pit, and go into perdition.” The same beast as chapter 11, described in the same words.',
			refs: 'Revelation 17:8'
		},
		{
			term: 'Revelation 19:19-20',
			meaning:
				'“And I saw the beast, and the kings of the earth, and their armies, gathered together to make war against him that sat on the horse.” Taken at the second coming, and with him the false prophet.',
			refs: 'Revelation 19:19-20'
		}
	],
	reading: [
		'The second beast of chapter 13 is called a beast only in that chapter. Everywhere afterwards it is the false prophet - in chapter 16 beside the dragon, in chapter 19 taken beside the beast, in chapter 20 thrown beside it. So when the book says “the beast” without qualification, it is talking about this one.',
		'Chapter 11 is the one most readers never connect. The beast appears there once, out of the bottomless pit, and the thing it does is kill the two witnesses - the word of God and the Spirit of God, at the end of their testimony. Whatever else the beast is, it is the power that brings their witness to a close.',
		'That leaves the last of the four, and it is the one that tests everything above. Chapter 11 has the beast killing the witnesses; chapter 13 has it making war on the saints; chapter 17 has it carrying the woman. If the beast and the woman were one power under two pictures, they would have to share an end. So, do they?'
	],
	turn: {
		eyebrow: 'And the argument that closes the case',
		lede: 'They do not. In chapter 19 the beast is alive and in the field, and by then the woman has been ashes for a chapter and a half.',
		points: [
			'Chapter 18 does not leave Babylon standing. She is utterly burned with fire, her judgment comes in one hour, the kings watch the smoke of her burning, and an angel throws down a millstone and says she shall be found no more at all. That is final, and it happens before the rider on the white horse appears.',
			'Then chapter 19 opens the sky, and the beast is there - gathered with the kings of the earth and their armies to make war against him that sat on the horse. The woman is not in that scene. She cannot be: she is gone.',
			'So Babylon is destroyed by the ten horns, and the beast survives her and goes on to fight Christ at his coming. “Babylon is destroyed by the ten horns, but the beast remains alive and well, and he’s there waiting to fight when Jesus is coming.” Two different ends, at two different times, for two different powers.'
		],
		refs: 'Revelation 17:16; Revelation 18:8-21; Revelation 19:19-20'
	},
	note: 'There is an escape from this: people like to say that the scarlet beast of chapter 17 is really the dragon, since both are red and both have seven heads and ten horns. But that cannot be: John distinguishes the dragon, the beast and the false prophet in one verse of chapter 16, and sends them to different ends in chapter 20. God is not that confused. John very clearly knew the difference between a dragon and a beast.'
};

/* ------------------------------------------------------------ The seven heads */

export const THE_HEADS = {
	quote: 'And here is the mind which hath wisdom. The seven heads are seven mountains, on which the woman sitteth. And there are seven kings: five are fallen, and one is, and the other is not yet come.',
	refs: 'Revelation 17:9-10',
	lede: 'Revelation 17 describes the same beast - scarlet, seven heads, ten horns, full of names of blasphemy - and then does something chapter 13 never does. It explains it.',
	keys: [
		{
			term: 'Heads = mountains = kings',
			meaning:
				'Three labels for one thing, not three sets of things. There are not seven heads and seven mountains and seven kings; there are seven of one thing, named three ways, and each name tells you something different about it.',
			refs: 'Revelation 17:9-10'
		},
		{
			term: 'Why not literal hills',
			meaning:
				'Five of them have fallen. Hills do not fall. And the seven-hills argument proves nothing in any case - Rome, Jerusalem, Istanbul and Lisbon have all been counted on seven hills.',
			refs: 'Revelation 17:10'
		},
		{
			term: 'A mountain is a kingdom',
			meaning:
				'The usage is settled long before Revelation: in Isaiah and Jeremiah a mountain stands for a kingdom, and the stone that fills the earth in Daniel becomes a mountain.',
			refs: 'Daniel 2:35; Daniel 2:44-45'
		},
		{
			term: 'One head at a time',
			meaning:
				'“Five are fallen, one is, the other is not yet come.” At any given moment the beast has one living head. The seven are not seven simultaneous powers - they are seven reigns, in order.',
			refs: 'Revelation 17:10'
		}
	],
	reading: [
		'That last point is what turns the picture from a portrait into a career. John sees the heads coexisting, in one space, in one image; they never coexisted. The head is the stage, and the beast is the thing passing through the stages.',
		'It is also why all seven are still drawn on an animal that has one. When the vision reaches the moment it is really interested in, only one head is alive - but God keeps the other six in the picture so that the ancient identity of the thing cannot be missed.',
		'And if a head is an empire, the word needs a definition. An empire is a nation that governs other nations. That is the test applied to every candidate: Babylon was one, Rome was one, on was one. The Philistines, the Amalekites and the Midianites were never empires, however much trouble they caused.'
	]
};

/* ------------------------------------------------------------- The seven empires */

export const THE_EMPIRES = {
	lede: 'The heads are the empires Satan has used against the people of God, in the order he used them. The list begins where the attacks begin, not where Daniel begins - and each head did the same thing in its own idiom: bondage, deportation, a decree, an image, a cross.',
	refs: 'Revelation 17:10; Daniel 2:41-43; Daniel 7:11-12',
	note: 'The selection rule is stated plainly: these are “the nations that have most greatly impacted the cause of God negatively. The nations that have tried to destroy those who were called the people of God.” That is why the list is not Daniel’s list, and why it starts two empires earlier.'
};

/**
 * The seven heads one by one. `status` keys each head's colour to the --bh-*
 * tokens in app.css, from the vantage point Revelation 17:10 is written from:
 * five are fallen, one is, and the other is not yet come. BeastDiagram reads
 * this list, and its key links to each head by `id`.
 *
 * @typedef {object} Head
 * @property {string} id
 * @property {string} n        Ordinal, printed.
 * @property {string} code     The letter the chart carries in the circle.
 * @property {'fallen' | 'present' | 'future'} status
 * @property {string} statusLabel
 * @property {string} name
 * @property {string} era
 * @property {string} refs
 * @property {string} charge   What it did to the people of God, in one line.
 * @property {string} body
 * @property {string} note     Where it sits in the study's argument.
 * @property {string} verse
 * @property {string} [here]   A flag for the head the chapter turns on.
 */

/** @type {Head[]} */
export const HEADS = [
	{
		id: 'egypt',
		n: 'First',
		code: 'E',
		status: 'fallen',
		statusLabel: 'Fallen',
		name: 'Egypt',
		era: 'to c. 1445 BC',
		refs: 'Exodus 1:8-14, 22 · Exodus 5:2',
		charge: 'Enslaved them before they were a nation, and drowned their sons.',
		body: 'The first power to make war on the people of God made war on them before there was a nation to fight. It set taskmasters over them, embittered their lives with hard bondage, and ordered every son cast into the river. Its king gave the reason himself when he was asked to let them go: who is the LORD, that I should obey his voice?',
		note: 'Before the Exodus there were patriarchs, but there was not yet a people to attack. This is where the attacks begin, so this is where the heads begin.',
		verse: '“I know not the LORD, neither will I let Israel go.”'
	},
	{
		id: 'assyria',
		n: 'Second',
		code: 'A',
		status: 'fallen',
		statusLabel: 'Fallen',
		name: 'Assyria',
		era: 'c. 745 - 612 BC',
		refs: '2 Kings 17:5-6, 23 · 2 Kings 18:28-35',
		charge: 'Carried the ten tribes away and never brought them back.',
		body: 'Assyria took Samaria, carried Israel out of their own land, and scattered them among the cities of the Medes - a captivity that was never reversed. At the wall of Jerusalem its officer named the quarrel exactly: he set the God of Israel among the gods of the nations Assyria had already beaten, and asked which of them had ever delivered anybody.',
		note: 'After the kingdom split under Rehoboam, the northern ten tribes went into this captivity and nobody knows where those people are today. Hold on to the officer at the wall; he comes back when the chapter reaches blasphemy.',
		verse: '“Who are they among all the gods of these lands, that have delivered their land out of mine hand?”'
	},
	{
		id: 'babylon',
		n: 'Third',
		code: 'B',
		status: 'fallen',
		statusLabel: 'Fallen',
		name: 'Babylon',
		era: '605 - 539 BC',
		refs: '2 Kings 25:8-10 · Daniel 1:1-2 · Daniel 3:14-18',
		charge: 'Burned the temple, and made worship a matter of state decree.',
		body: 'Babylon burned the house of the LORD, broke down the walls of Jerusalem, and carried the vessels of the temple into the house of its own god. Then it did the thing the later heads would all copy: it set up an image, put the music and the furnace behind it, and made the worship of God a capital offence.',
		note: 'Judah went captive for seventy years. This is where Daniel’s own account of the kingdoms starts - and it is the third head here, not the first.',
		verse: '“Who is that God that shall deliver you out of my hands?”'
	},
	{
		id: 'medo-persia',
		n: 'Fourth',
		code: 'MP',
		status: 'fallen',
		statusLabel: 'Fallen',
		name: 'Medo-Persia',
		era: '539 - 331 BC',
		refs: 'Ezra 4:4-24 · Esther 3:8-13 · Daniel 6:6-9',
		charge: 'Signed a decree for the whole nation, and outlawed prayer.',
		body: 'Medo-Persia sent them home and still made war on them. It stopped the building of the house by force of arms, wrote a law that no man might ask a petition of any God for thirty days, and sealed letters into every province to destroy, to kill, and to cause to perish all Jews, both young and old, in one day.',
		note: 'The law that could not be altered was its instrument: one decree, a hundred and twenty-seven provinces, a single day.',
		verse: '“Their laws are diverse from all people… it is not for the king’s profit to suffer them.”'
	},
	{
		id: 'greece',
		n: 'Fifth',
		code: 'G',
		status: 'fallen',
		statusLabel: 'Fallen',
		name: 'Greece',
		era: '331 - 168 BC',
		refs: 'Daniel 8:5-8, 21 · Daniel 11:3-4',
		charge: 'Defiled the sanctuary and forbade the law outright.',
		body: 'Gabriel names this one before it exists: the rough goat is the king of Grecia, its great horn the first king, and the four that come up after him the kingdom broken toward the four winds. Out of one of those four came the persecution the histories of the Maccabees record - the sanctuary profaned, the sacrifice stopped, the books of the law torn and burned, and death decreed for keeping it.',
		note: 'The days of Antiochus Epiphanes: the Jews subjugated and the temple profaned under a Greek king.',
		verse: '“The rough goat is the king of Grecia.”'
	},
	{
		id: 'rome',
		n: 'Sixth',
		code: 'R',
		status: 'present',
		statusLabel: 'Standing when John wrote',
		name: 'Rome',
		era: '168 BC - AD 476',
		refs: 'Luke 2:1 · John 19:15 · Acts 4:26-27 · Revelation 12:4',
		charge: 'Crucified the Son, and hunted the church that came out of Him.',
		body: 'Rome is the head that was standing when this was written - one is. It is the power the dragon works through in Revelation 12, standing before the woman to devour her child as soon as it was born; the power Herod and Pontius Pilate were gathered together with against the holy child Jesus; the power the priests appealed to when they had no other argument left. It did not stop at the cross: it spent the next three centuries on the people who preached it.',
		note: 'Daniel’s terrible beast - the one empire not simply succeeded by another, but kept until the judgment sits and the body is given to the burning flame.',
		here: 'This is the head that is wounded in verse 3.',
		verse: '“We have no king but Caesar.”'
	},
	{
		id: 'seventh',
		n: 'Seventh',
		code: '?',
		status: 'future',
		statusLabel: 'Not yet come',
		name: 'Rome, in a modified form',
		era: 'a short space',
		refs: 'Revelation 17:10-12 · Daniel 2:41-43',
		charge: 'Not named in the chapter. Told only how long it lasts, and who reigns with it.',
		body: 'Revelation 17 will not name it. It is the other that is not yet come, and when he cometh, he must continue a short space - the only head measured by its brevity rather than by its reach. It is also the head the ten horns belong to in time: they receive power as kings one hour with the beast. The chart leaves a question mark here, and the chapter does too.',
		note: 'Revelation leaves the question mark, but Daniel supplies what goes in it - an inference, not something stated outright. Daniel leaves no room for a fifth empire after Rome, so the seventh head cannot be a new power: it is the same one coming back weakened and changed - the feet of iron mixed with miry clay, which mingle but do not cleave one to another.',
		verse: '“And when he cometh, he must continue a short space.”'
	}
];

/** The verse the Revelation 17 picture is drawn from. */
export const KEY_TEXT = {
	refs: 'Revelation 17:3',
	quote:
		'So he carried me away in the spirit into the wilderness: and I saw a woman sit upon a scarlet coloured beast, full of names of blasphemy, having seven heads and ten horns.',
	note: 'One sentence hands over the whole picture: a woman, sitting; a beast, carrying her; seven heads and ten horns, both belonging to the beast. Chapter 13 showed the animal. Chapter 17 draws it again with its rider on its back, and then stops to explain it.'
};

/** The eighth - not an eighth head, but the beast itself once the heads run out. */
export const EIGHTH = {
	refs: 'Revelation 17:11',
	quote:
		'And the beast that was, and is not, even he is the eighth, and is of the seven, and goeth into perdition.',
	note: 'An eighth is counted, and no eighth head is ever drawn. It is of the seven - the same body that wore all of them, appearing at last as itself. A head can fall and the thing that wore it goes on, which is what makes it one entity rather than seven: the beast is not the sum of its heads but the thing underneath them.'
};

/* --------------------------------------------------------- Why not start at Babylon */

export const NOT_BABYLON = {
	lede: 'The usual objection to that list is not that Egypt and Assyria were not empires. It is that Daniel does not mention them, and Revelation is not allowed to go outside Daniel.',
	claims: [
		{
			claim: 'Revelation cannot go back beyond what Daniel saw, so the heads must start at Babylon.',
			fails:
				'Nobody has yet given a reason for the rule itself. Daniel starts at Babylon because Daniel was written in Babylon, to a king of Babylon, about the time from Daniel to the end. Revelation is looking at the dragon’s work from the beginning, and this vision is not confined to the other prophet’s brief.'
		},
		{
			claim: 'Daniel gives the complete list of the kingdoms.',
			fails:
				'Daniel gives the kingdoms that mattered where he stood. By chapter 8 Babylon is about to pass from the scene, and the vision simply opens with the ram - Babylon is dropped without comment. The lists are selected for the moment, not exhaustive.'
		},
		{
			claim: 'Satan’s enmity against the church begins with Babylon.',
			fails:
				'It begins with Egypt, as a matter of record. Leaving out the first two attacks on the people of God in order to stay inside Daniel is a flawed approach, and one that then has to reach seven by some other device.'
		},
		{
			claim: 'Then the heads should start earlier still - with Cain, or with Nimrod.',
			fails:
				'The principle is embryonic from the fall, but a head is an empire. Cain was not an empire, and before the Exodus there was no people of God for an empire to attack - only individual men.'
		}
	],
	note: 'The same answer covers the date-stamped origins. The beast did not begin in 538, or in 1798, or in any recent year. Those are moments in a career, not the start of one.'
};

/* ------------------------------------------------------------- Horns and crowns */

export const THE_HORNS = {
	quote: 'And the ten horns which thou sawest are ten kings, which have received no kingdom as yet; but receive power as kings one hour with the beast.',
	refs: 'Revelation 17:12',
	lede: 'The horns are usually drawn growing out of the heads. The text does not put them there, and the difference changes what they are.',
	keys: [
		{
			term: 'On the beast, not on the heads',
			meaning:
				'The seven heads and the ten horns both belong to the beast. Dividing ten horns among seven heads is a picture we supply; it is not a correct representation of what John describes.',
			refs: 'Revelation 13:1'
		},
		{
			term: 'Ten will not divide into seven',
			meaning:
				'There is no arrangement of ten horns over seven heads that leaves the heads even. The number is the plainest argument in the chapter: the horns were never meant to sit on the heads at all.',
			refs: 'Revelation 17:7, 12'
		},
		{
			term: 'Horns are minor kingdoms',
			meaning:
				'Heads are empires - nations governing other nations. Horns are smaller powers. The two are not the same order of thing, which is why there can be ten of one and seven of the other.',
			refs: 'Daniel 7:24; Daniel 8:21-22'
		},
		{
			term: 'With no power yet',
			meaning:
				'In chapter 17 they have received no kingdom as yet. While the heads are functioning, the horns have no power; they come into it only when the heads are done.',
			refs: 'Revelation 17:12'
		},
		{
			term: 'Not Daniel’s ten horns',
			meaning:
				'Daniel’s ten horns, and the little horn that came up among them, have existed for centuries. These have not reigned at all. Whatever the two have in common, they are not the same ten powers.',
			refs: 'Daniel 7:7-8; Revelation 17:12'
		},
		{
			term: 'One hour',
			meaning:
				'An idiom for a moment, not a prophetic period to be divided out of a year. They receive power at the same moment the beast does, and they hold it in the last stretch of time before the end.',
			refs: 'Revelation 17:12'
		},
		{
			term: 'Why the crowns matter',
			meaning:
				'The dragon wears seven crowns upon his heads - the age when a head reigned. The sea beast wears ten crowns upon his horns: the heads are still there, and are no longer where the power sits. In chapter 17 no crowns are mentioned at all; the crowned horns of chapter 13 are the horns after they have received what chapter 17 says they have not got yet.',
			refs: 'Revelation 12:3; Revelation 13:1; Revelation 17:3'
		}
	],
	/** What the ten do with their hour, in the order chapter 17 tells it. */
	acts: [
		{
			term: 'They receive power with the beast - not with a head.',
			meaning:
				'One hour with the beast. The partner named is the body itself. No head is mentioned, because the horns were never a head’s to lend.',
			refs: 'Revelation 17:12'
		},
		{
			term: 'They hand their power over, all ten together.',
			meaning:
				'These have one mind, and shall give their power and strength unto the beast. Ten kings acting as one instrument of one body - which is what a horn on a body is, and not what a horn on seven separate heads could be.',
			refs: 'Revelation 17:13, 17'
		},
		{
			term: 'They make war with the Lamb, and lose.',
			meaning:
				'These shall make war with the Lamb, and the Lamb shall overcome them. The hour they are given ends at his coming, with the beast they gave themselves to.',
			refs: 'Revelation 17:14'
		},
		{
			term: 'And they turn on the woman.',
			meaning:
				'The ten horns which thou sawest upon the beast, these shall hate the whore. The verse says upon the beast in as many words - and the power she rode is the power that ends her.',
			refs: 'Revelation 17:16'
		}
	],
	reading: [
		'What they do with that hour is the strangest turn in the prophecy. The ten horns hate the woman they have been carrying: they make her desolate and naked, eat her flesh, and burn her with fire.',
		'That is a political power destroying a religious one, and it rules out a great deal that is usually expected of the end. The last enemy of the people of God is the beast, not the woman - and the woman here is not one denomination but Christendom and her daughters together, a system reaching back past Rome to Babel itself.',
		'History shows how such an alliance can break. In the French Revolution a political movement turned on the church that had long stood beside the throne: its property was seized, its institutions suppressed and many believers persecuted. This was not the fulfilment of Revelation 17, only a picture of the kind of rupture it describes.',
		'As for the power that burns the churches; it will be discused in the future. For now it is expected to be atheistic, for the plain reason that they turn on religion itself; it would would not be surprising if it is a communist-style powers, and it could also be the United Nations, a ten-zone division of the world.'
	],
	note: 'In essence: What is presented here is just what is believed to be the best way to harmonize all the evidence.'
};

/* --------------------------------------------------------------- Sea and pit */

export const SEA_AND_PIT = {
	quote: 'The beast that thou sawest was, and is not; and shall ascend out of the bottomless pit, and go into perdition... And the beast that was, and is not, even he is the eighth, and is of the seven, and goeth into perdition.',
	refs: 'Revelation 17:8, 11',
	lede: 'In chapter 13 the beast comes up out of the sea. In chapters 11 and 17 it comes up out of the bottomless pit. Those are two different doors, and the difference is the whole of the end.',
	keys: [
		{
			term: 'The sea',
			meaning:
				'Peoples and multitudes. Daniel watched the four winds strive upon the great sea and four beasts come up out of it - empires rising out of the churn of nations, by war, each one overthrowing the last.',
			refs: 'Daniel 7:2-3; Revelation 17:15'
		},
		{
			term: 'The bottomless pit',
			meaning:
				'Not a place but a condition. The angel of the pit is named in chapter 9 - Apollyon, the destroyer - and the smoke that comes up out of it darkens the sun and the air. It is the state of a world where the Spirit of God has withdrawn and Satanism has taken over.',
			refs: 'Revelation 9:1-2; Revelation 9:11'
		},
		{
			term: 'Why the door changes',
			meaning:
				'Every head rose the old way, out of the sea, by warfare among the nations. The last rising is not like that. “It’s not warfare among the nations - it’s Satanism dominating the nations that makes the way for the beast to arise this time.”',
			refs: 'Revelation 11:7; Revelation 17:8'
		},
		{
			term: 'The eighth, and headless',
			meaning:
				'When the seventh head is gone the beast comes up itself - “the eighth, and is of the seven”, because it was part of all of them. It has no head and ten crowned horns, and nothing overthrows it. It goes straight into perdition.',
			refs: 'Revelation 17:11-12; Daniel 7:11'
		}
	],
	reading: [
		'Read “was, and is not, and shall ascend” as a sentence about time and it lays the whole thing out: it was, through the ages of the heads; it is not, at the moment of speaking; it shall ascend, which is still ahead. Every other beast in prophecy was conquered by the next one. This one is not conquered at all - the next time it is seen is the last time, and what waits for it is the burning flame.',
		'This is also what places the chapter at the end of history rather than in the middle of it. The beast that comes up out of the pit is the beast that kills the two witnesses, and that is the end of the testimony of the word and the Spirit - not a persecution in the middle of history but the close of the world’s probation.',
		'And it answers the obvious objection to the whole reading. If the final power is a condition of the world rather than a conquest of it, then the question “which nation is the beast?” is being asked at the wrong level. The nations are the sea it has always come out of. What comes up at the end comes up out of something else.'
	],
	note: 'There is no precedent for it: “nowhere has there ever been such a beast”. Satanism taking over the world has not happened before, and anyone who places it in the past “is dreaming”.'
};

/* ------------------------------------------------------------------- The body */

export const THE_BODY = {
	quote: 'And the beast which I saw was like unto a leopard, and his feet were as the feet of a bear, and his mouth as the mouth of a lion: and the dragon gave him his power, and his seat, and great authority.',
	refs: 'Revelation 13:2, KJV',
	lede: 'The body is a quotation. Every animal in it has been seen before, in the same Bible, with the name attached.',
	grid: [
		{
			who: 'Daniel 7:4',
			term: 'The mouth of a lion',
			meaning: 'Babylon - the first beast Daniel saw, the lion with eagle’s wings.',
			refs: 'Daniel 7:4; Daniel 2:37-38'
		},
		{
			who: 'Daniel 7:5',
			term: 'The feet of a bear',
			meaning: 'Medo-Persia - the bear raised up on one side, with three ribs in its mouth.',
			refs: 'Daniel 7:5; Daniel 8:20'
		},
		{
			who: 'Daniel 7:6',
			term: 'The body of a leopard',
			meaning: 'Greece - the leopard with four wings and four heads, swift and divided.',
			refs: 'Daniel 7:6; Daniel 8:21'
		},
		{
			who: 'Daniel 7:7',
			term: 'And the frame it hangs on',
			meaning:
				'Rome - the fourth beast, dreadful and terrible, which Daniel could find no animal to name. John does not need to name it; he is standing in it.',
			refs: 'Daniel 7:7; Daniel 7:23'
		}
	],
	reading: [
		'The order is reversed. Daniel, looking forward, saw lion, bear, leopard. John, looking back, names the leopard first and works backwards to the lion - the body nearest him, the mouth furthest away.',
		'Reading the composite is where a common mistake gets made: that Rome is a compilation of the empires before it, each one absorbed into the next. It is not. They are distinct, successive powers that inherit each other’s culture. One body can hold four phases of a history without the first phase being a part of the second.',
		'And the body does not stop at four. The beast takes in Daniel’s four and goes beyond them in both directions, because it is not Daniel’s subject at all. It is Satan’s instrument for making war on God, which is older than Babylon and lasts longer than Rome.'
	]
};

/* ------------------------------------------------------------------ The seat */

export const THE_SEAT = {
	lede: 'The last clause of verse 2 is where most readings of the chapter are decided, usually in one sentence and without argument.',
	rejected: {
		claim: 'The dragon is pagan Rome, and in 538 it handed its power, its seat and its authority to the papacy. So the beast is the papacy.',
		fails:
			'The dragon has already been identified, in this same vision, by name: “that old serpent, called the Devil, and Satan”. He cannot be read as Satan in chapter 12 and as pagan Rome in chapter 13 because the second reading is needed to reach a conclusion. You cannot take one symbol and make it into two things because it suits a theology - and the identification of the beast as the papacy depends on doing exactly that.'
	},
	refs: 'Revelation 12:9; Revelation 13:2',
	reading: [
		'Read without that substitution, the clause states a principle rather than a transaction. Satan has given his power and his seat to the beast for as long as there have been empires, and the question “which beast?” has one answer: all of them, because they are one beast.',
		'Egypt had it while Israel was in the brick-fields. Assyria had it when the ten tribes were carried away. Babylon had it when Judah went into captivity. Any kingdom that sits in the seat of authority is Satan’s instrument, and he will use it in the end to try to destroy the people of God.',
		'He has said as much himself, out loud, to Christ: he showed him all the kingdoms of the world in a moment of time and offered them, because they had been delivered to him and he gives them to whom he will. Satan had the authority to make that offer. Verse 2 is him making it to someone who accepted.'
	],
	note: 'What stays with the papacy, on this reading, is influence rather than identity: It is still expected to play a great part in directing the actions of the beast right up to the end. What it cannot be is the beast itself.'
};

/* ------------------------------------------------------------------ The wound */

export const THE_WOUND = {
	quote: 'And I saw one of his heads as it were wounded to death; and his deadly wound was healed: and all the world wondered after the beast.',
	refs: 'Revelation 13:3, KJV',
	lede: 'The vision has been panoramic for two verses. Here it narrows to one head, at one moment, and that moment is the one the rest of the chapter happens in.',
	keys: [
		{
			term: 'Which head',
			meaning:
				'John does not say, but the sequence does. Five are fallen, one is - and the head reigning when he wrote was Rome. The sixth head is the one that takes the wound.',
			refs: 'Revelation 17:10'
		},
		{
			term: 'The wound',
			meaning:
				'Rome was never conquered by another kingdom. It was broken up, and lost its unique identity, from the fifth century on - an eastern empire and a western one, and then no unified empire at all for the better part of fifteen hundred years.',
			refs: 'Daniel 2:41-43'
		},
		{
			term: 'The healing',
			meaning:
				'Not a conquest either. Charlemagne tried, Napoleon tried, Kaiser Wilhelm and Hitler tried, and all of them failed. What succeeded was a common market that became a union - the old Roman territory brought back together by treaty.',
			refs: 'Daniel 2:43'
		},
		{
			term: 'Why it reappears as a seventh head',
			meaning:
				'Because what comes back is not what went down. Rome returns weakened and mingled - iron and clay - and the difference is large enough that the vision counts it as another head rather than the same one resumed.',
			refs: 'Revelation 17:10'
		}
	],
	reading: [
		'Daniel is the constraint that forces this reading. Daniel has four kingdoms and no fifth: after the iron there is nothing but iron mixed with clay, and then the stone. If no empire follows Rome, then the seventh head cannot be a new power - it has to be Rome in another form.',
		'So Revelation divides Rome in two, and the wound is the join. The empire of iron, and then the empire of iron and clay: “they shall mingle themselves with the seed of men, but they shall not cleave one to another.” A union that is strong in parts and brittle at every seam is exactly what the prophecy asks for. A single nation subjugating all the others would not fit it at all.',
		'The modern form of the seventh head is best identified as the European Union, and that is an identification rather than a proof. The reasons are the shape of the thing: a union of the old Roman territory, built by diplomacy rather than conquest, held together loosely, and only sixty or seventy years old, so answering to “a short space”. How far the healing has gone is left open: Time will tell.'
	],
	rejected: {
		claim: 'The wound was healed in 1929, and the world has been wondering after the papacy ever since.',
		fails:
			'Then the crisis over the mark would have been running since 1929, which nobody claims it has. And the beast that comes up healed is the beast that kills the two witnesses - “God’s witnesses have not been under attack since 1929, except in people’s imagination”. The wonder of verse 3 is the wonder of chapter 17, where the beast is ascending out of the pit, and that is still ahead.'
	},
	tension:
		'There are two readings of the wound here, and they pull against each other. In the first, the wound is worked out in detail and the healing is placed in recent history, with the European Union as the form it took. In the second, the wound is left undefined, and the wonder of verse 3 is read as the same event as the beast’s ascent from the bottomless pit - which puts the healing ahead of us rather than behind. The identification of the seventh head is the same in both; what moves is whether its healing has already happened. The two have not been reconciled, and no perfect answer is claimed for either.',
	turn: {
		eyebrow: 'Offered as something to think about',
		lede: 'A counterfeit, held loosely.',
		note: 'One further thought, offered “not as an absolute”: the wound and the healing may imitate the career of Christ - wounded to death, alive again, and the same person in a changed body. “Satan’s baby the beast in a way is mirroring, is imitating, the career of Jesus.” Same beast, same head, a different identity.'
	}
};

/* ------------------------------------------------------------------ The worship */

export const THE_WORSHIP = {
	quote: 'And they worshipped the dragon which gave power unto the beast: and they worshipped the beast, saying, Who is like unto the beast? who is able to make war with him?',
	refs: 'Revelation 13:4, KJV',
	lede: 'Everything turns on what the word means. If worship means a service, most of the earth is exempt from this verse - and the verse says nobody is.',
	keys: [
		{
			term: 'Not bowing, not prayer',
			meaning:
				'“It does not mean that anybody falls down and worships Satan and prays to Satan and offers incense.” Nobody in the chapter is described doing that, and the people who do it would be a tiny minority of the world.',
			refs: 'Revelation 13:4'
		},
		{
			term: 'Adopting the principles',
			meaning:
				'They worship the dragon because they adopt the dragon’s principles, which they meet in the kingdom he is running. To take the beast’s ideas as your own is to give the beast what the verse calls worship.',
			refs: 'Revelation 13:4; Revelation 13:8'
		},
		{
			term: 'Obedience and allegiance',
			meaning:
				'The old sense of the word is ascribing worth - and what the whole earth gives the beast is loyalty, submission to its authority and its teaching. Where the government contradicts God and you obey the government, you have worshipped the government.',
			refs: 'Revelation 13:8'
		},
		{
			term: 'Which is why atheists are included',
			meaning:
				'All that dwell upon the earth worship the beast. That takes in people who bow to nothing and pray to no one, and it is decisive against reading worship here as religion.',
			refs: 'Revelation 13:8'
		},
		{
			term: 'And why it is still ahead',
			meaning:
				'Has the world worshipped the dragon yet? It has not. Whatever this is, it is not something the chapter is describing in the past tense.',
			refs: 'Revelation 13:4'
		}
	],
	reading: [
		'The same correction answers the objection that the beast cannot be a European power because America is stronger. People do not worship kingdoms for military power. They follow where a civilisation leads in ideas - and on that measure the old world has been out in front of the new for a long time.',
		'Verse 8 then does something else as well. “All that dwell upon the earth shall worship him, whose names are not written in the book of life of the Lamb slain from the foundation of the world.” That sentence appears almost word for word in Revelation 17, where the subject is explicitly the judgment - and where the same beast is described as the one that “was, and is not, and shall ascend out of the bottomless pit”.',
		'So the phrase is a time-stamp. Chapter 13 is not describing the dark ages. It is standing in the same moment chapters 17 and 18 stand in: the judgment, the last crisis, the hour when the division between those in the book of life and those not in it is made in public.'
	],
	sources: 'Revelation 13:8; Revelation 17:8'
};

/* ------------------------------------------------------------- Forty-two months */

export const THE_MONTHS = {
	quote: 'And there was given unto him a mouth speaking great things and blasphemies; and power was given unto him to continue forty and two months.',
	refs: 'Revelation 13:5, KJV',
	lede: 'This is the verse where the chapter is normally collapsed into Daniel 7, and it is the one place where this reading costs something. THe cost has to be taken openly.',
	parallel: {
		lede: 'The parallel is real. It is why the identification is made so quickly.',
		pair: [
			{
				who: 'Daniel 7:8, 21, 25',
				term: 'The little horn',
				meaning:
					'A mouth speaking great things, war with the saints and prevailing against them, words against the Most High, and a time and times and the dividing of time.'
			},
			{
				who: 'Revelation 13:5-7',
				term: 'The beast',
				meaning:
					'A mouth speaking great things and blasphemies, war with the saints and overcoming them, and forty-two months - the same three and a half years.'
			}
		]
	},
	keeps: 'On Daniel 7 itself he changes nothing. The little horn is the papacy; the time, times and half a time is 1,260 prophetic days read a day for a year, running from 538 to 1798; the wearing out of the saints is the long persecution of those centuries. There seem to be no reason to think differently about this horn.',
	reading: [
		'The problem is where Revelation 13 sits. Chapter 12 has already told the story of the war on the woman, twice, and dated it: 1,260 days in the wilderness, a time and times and half a time. That ground is covered. Then verse 17 turns the dragon away from the woman and towards the remnant of her seed - and the next thing in the book is chapter 13.',
		'Read in sequence, chapter 13 is the war on the seed, not a second telling of the war on the woman. What we are looking at in chapter 13 should be the warfare against the seed, not the warfare against the woman. Verse 8 says the same thing from the other direction, by sharing its language with the judgment scene of chapter 17.',
		'If that is right, the forty-two months here cannot be 1,260 years. They are a literal three and a half years at the end: It’s past ridiculous to believe that that last conflict will continue for 1,260 years. The day-for-a-year principle is not abandoned - it still governs Daniel 7 and Revelation 12 - but it is not applied to this one.'
	],
	resolution: {
		eyebrow: 'How the objection in Daniel 7 can be answered',
		lede: 'A question ha been put on a study group concerning this objection, and these are the answeres that were offeredc.',
		points: [
			'Prophecy repeats. The abomination of desolation was fulfilled when Jerusalem fell and is fulfilled again at the end; the great tribulation can be pointed to three times over - Jerusalem, the long persecution of the middle ages, and the last crisis. An earlier fulfilment does not use the prophecy up, and the final one happens in real time rather than prophetic time.',
			'Daniel’s horns do not even come to ten. The little horn comes up among them and plucks up three by the roots, which leaves eight. Revelation’s ten receive their power together, for one hour, and are still standing when Christ comes. The two sets cannot be matched.',
			'And Daniel’s little horn is on the way down, not up. Its dominion was taken away to be consumed - the judgment sits, and after 1798 the power never returns. People who are waiting for that horn to regain what it had in the middle ages “are going to be disappointed, because that’s not what the Bible says”.',
			'The persecutions are not the same size either. The one in Daniel 7 ran in one part of the world. The one in Revelation 13 is over all kindreds and tongues and nations, which is a thing that has never yet happened.'
		],
		refs: 'Daniel 7:8; Daniel 7:26; Revelation 13:7; Revelation 17:12; Matthew 24:15'
	},
	note: 'It is not tidy, and it should not be presented as if it were. The same expression is read symbolically in one chapter and literally in the next, there is “some other layer” to the time prophecies that has not been worked out, and a further proof for the literal reading remains unbrought. This is the join in the study that carries the most weight on the least evidence, and it is better to say so plainly.'
};

/* ---------------------------------------------------------------- Blasphemy */

export const BLASPHEMY = {
	quote: 'And he opened his mouth in blasphemy against God, to blaspheme his name, and his tabernacle, and them that dwell in heaven.',
	refs: 'Revelation 13:6, KJV',
	lede: 'Blasphemy is assumed to prove a religious power, because it is assumed to mean a man claiming to be God. The Old Testament uses the word for something else.',
	isaiah: {
		quote: 'This day is a day of trouble, and of rebuke, and of blasphemy... Who are they among all the gods of these lands, that have delivered their land out of my hand, that the LORD should deliver Jerusalem out of mine hand?',
		refs: 'Isaiah 37:3; Isaiah 36:20',
		note: 'Rabshakeh, the envoy of the king of Assyria, stood outside the walls of Jerusalem and told the people that their God could not save them. He never claimed to be God. Hezekiah tore his clothes and called it blasphemy anyway.'
	},
	reading: [
		'So the word covers more than a claim to deity. “Blasphemy is when somebody belittles the true God and puts himself in a place where he thinks that he is greater than God. That’s what the king of Assyria did.”',
		'On that definition the name of blasphemy written across the beast’s heads is not a papal title. It is a political power that does not believe God is a factor - one that reckons nothing, not even God, can stop it from reaching its ends. It just means that it disrespects and dishonours and doesn’t care for God, which means it’s far less than religious.',
		'And blaspheming his name is not swearing. A name in Scripture stands for character and authority, so to blaspheme the name is to misrepresent what God is like and to set his authority aside.'
	]
};

/* --------------------------------------------------------------- War and patience */

export const THE_SAINTS = {
	quote: 'And it was given unto him to make war with the saints, and to overcome them: and power was given him over all kindreds, and tongues, and nations.',
	refs: 'Revelation 13:7, KJV',
	lede: 'The chapter ends with two verses addressed to the people who are losing, and the King James has made them hard to hear.',
	versions: [
		{
			term: 'King James',
			meaning:
				'“He that leadeth into captivity shall go into captivity: he that killeth with the sword must be killed with the sword.” It reads as a sentence passed on somebody - the persecutor getting what he gave.',
			refs: 'Revelation 13:10'
		},
		{
			term: 'NASB · World English · NLT',
			meaning:
				'“If anyone is destined for captivity, to captivity he goes; if anyone is to be killed with the sword, he must be killed.” It reads as a statement about the saints - what is coming to them, and what they must endure.',
			refs: 'Revelation 13:10'
		}
	],
	rejected: {
		claim: 'This is the papacy: the power that led into captivity went into captivity in 1798, when the pope was taken prisoner by the French.',
		fails:
			'Half of it never happened - the pope was not killed with the sword. And the verse does not end with a sentence; it ends with “Here is the patience and the faith of the saints”. What has a pope being carried off to France got to do with the patience of the saints?'
	},
	reading: [
		'Read the other way, the last line is the point of the passage rather than an appendix to it. The beast is given power over all kindreds and tongues and nations, and it is given power to overcome the saints. That is the plain sense: they lose, in the short term, visibly.',
		'So the verse tells them what to expect and asks them to hold. Some will go to prison. Some will be killed. Neither is a sign that the case has gone against them - the fifth seal already has that company under the altar waiting, and the number of them is not yet full.',
		'That is what “the patience and the faith of the saints” is doing there. It is not a moral attached to someone else’s downfall. It is an instruction to the people who are about to be on the wrong end of the war, and the assurance behind it is older than the chapter: as thy days, so shall thy strength be.'
	],
	sources: 'Revelation 13:9-10; Revelation 6:9-11; Deuteronomy 33:25'
};

/* --------------------------------------------------------------- What it is not */

export const REJECTED = {
	lede: 'The readings turned down along the way, and the reason each one is turned down. Most of them stand or fall on the same two or three points.',
	claims: [
		{
			claim: 'The beast is the papacy.',
			fails:
				'A religious power is shown as a woman, never as a beast; and a beast in Daniel is always a political empire. Decisively, in chapter 17 the beast destroys the woman, and the woman is where the papacy belongs. Nothing in this prophecy destroys itself.'
		},
		{
			claim: 'The beast is Antichrist, a man who appears at the end.',
			fails:
				'Prophecy here is not dealing in individuals. The beast is a system spanning seven empires, and a system is not a biography. The man of sin is a separate question, and on that one it can still the the papacy.'
		},
		{
			claim: 'The eighth king is Satan in person, impersonating Christ.',
			fails:
				'Satan works through a medium. He used a serpent in Eden and has used kingdoms ever since; he acted in person only in the wilderness, and that is the exception that shows the rule. Though, it is better to hold onto this point loosely rather than dogmatically.'
		},
		{
			claim: 'The beast is the United Nations, or any single global body.',
			fails:
				'Tempting, but the chapter has two beasts, not one, and the second is a separate power in a different part of the world - on the working identification used in these studies, the United States, which is inside the UN. A beast cannot contain the beast that makes an image to it.'
		},
		{
			claim: 'The ten horns are the ten kingdoms of Daniel 7.',
			fails:
				'Daniel’s horns have been in existence for centuries. John’s have received no kingdom as yet and get their power for one hour at the end of time. Same number, different powers.'
		},
		{
			claim: 'Blasphemy in this chapter proves the power is a religious one.',
			fails:
				'An Assyrian field commander blasphemed without ever claiming to be God. Belittling God and reckoning oneself beyond his reach is blasphemy, and a thoroughly secular state can do it better than a church can.'
		},
		{
			claim: 'To worship the beast means attending its church or bowing to its image.',
			fails:
				'All that dwell on the earth worship the beast, and that includes atheists, who bow to nothing. Worship here is allegiance - adopting the principles, obeying the authority. It can be given without a service being attended.'
		},
		{
			claim: 'The forty-two months of verse 5 are the 1,260 years of Daniel 7.',
			fails:
				'Chapter 12 has already covered the war on the woman and dated it that way. Chapter 13 follows 12:17 and covers the war on the remnant, and verse 8 shares its wording with the judgment scene of chapter 17. The last conflict is not a thirteen-century one.'
		},
		{
			claim: 'The scarlet beast of chapter 17 is not the beast of chapter 13 at all - it is the dragon, since both are red and both have seven heads and ten horns.',
			fails:
				'John separates the three in a single verse: unclean spirits come out of the mouth of the dragon, and out of the mouth of the beast, and out of the mouth of the false prophet. They are taken at different times and sent to different ends. God is not that confused. John very clearly knew the difference between a dragon and a beast.'
		},
		{
			claim: 'The beast and Babylon are the same power under two pictures.',
			fails:
				'Babylon is burned in chapter 18 and found no more at all. The beast is alive in chapter 19, gathered with the kings of the earth against the rider on the white horse. One of them outlives the other by a chapter and a half.'
		}
	],
	refs: 'Revelation 12:9; Revelation 13:4-8; Revelation 16:13; Revelation 17:12-16; Revelation 19:19-20'
};

/* ----------------------------------------------------------------- The verdict */

export const VERDICT = {
	lede: 'Seven heads, read in order, say the same thing seven times: this has happened before.',
	points: [
		'The beast is not a new thing that appears at the end of the world. It is the oldest thing in the world’s politics - the kingdom standing behind every empire that has ever moved against the people of God, drawn once, with all its heads on at the same time.',
		'Which is why “who is the beast?” has no single modern answer. Egypt was the beast. Assyria was the beast. Babylon, Persia, Greece and Rome were the beast. The head still to come will be the beast on the same terms, and the ten horns will be the beast for an hour.',
		'And it is why the dragon standing on the sand matters. He is not the beast; he is the one who hands it his power, his seat and his authority, and he has been doing that since there was an empire to hand them to. The war is his. The beast is only what he is using to fight it.',
		'What the chapter asks of the people on the other side of that war is in its last line, and it is not a strategy. It is patience, and faith, and the expectation of losing for a while.'
	]
};

/* ------------------------------------------------------------------ The woman */

/** The woman: an entity in her own right, and older than any head she has ridden. */
export const WOMAN = {
	refs: 'Revelation 17:1-6, 18',
	quote:
		'And upon her forehead was a name written, MYSTERY, BABYLON THE GREAT, THE MOTHER OF HARLOTS AND ABOMINATIONS OF THE EARTH.',
	lede: 'A woman in prophecy is a church. A faithful one is a bride; an unfaithful one is a harlot. This one is not a rider who happens to be religious - she is a religious body, set apart to serve God, that went to the beast instead.',
	traits: [
		{
			term: 'What a woman is',
			meaning:
				'I have likened the daughter of Zion to a comely and delicate woman. I have espoused you to one husband, that I may present you as a chaste virgin to Christ. The figure is fixed before Revelation uses it - and so is its opposite: how is the faithful city become an harlot.',
			refs: 'Jeremiah 6:2 · Isaiah 1:21 · 2 Corinthians 11:2 · Ephesians 5:23-27'
		},
		{
			term: 'She rides what she does not own',
			meaning:
				'She sits on the beast; the beast carrieth her. She has no legs of her own in this picture and no horns of her own either. Everything that moves under her belongs to the body she is sitting on.',
			refs: 'Revelation 17:3, 7'
		},
		{
			term: 'She uses its power on the saints',
			meaning:
				'Drunken with the blood of the saints, and with the blood of the martyrs of Jesus. A church cannot execute anybody. It can borrow a state that will - and the kings of the earth have committed fornication with her: the exact word for a covenanted body going to another power.',
			refs: 'Revelation 17:2, 4, 6'
		},
		{
			term: 'She reigns over the kings she rides',
			meaning:
				'That great city, which reigneth over the kings of the earth. The rider steers. That is the whole point of drawing her seated rather than standing alongside.',
			refs: 'Revelation 17:18'
		}
	],
	reading: [
		'That is why the papacy, on this reading, belongs with her and not with the animal under her. But she is larger than any one church. The woman here is Christendom and her daughters together - the mother of harlots - a system reaching back past Rome to Babel itself, which has ridden every head in turn.'
	],
	end: {
		refs: 'Revelation 17:16-17',
		quote:
			'And the ten horns which thou sawest upon the beast, these shall hate the whore, and shall make her desolate and naked, and shall eat her flesh, and burn her with fire.',
		note: 'The arrangement does not hold. The horns she used are on the beast, never on her, and they were never hers to keep - so the power she borrowed is the power that turns and destroys her.'
	}
};

/* ----------------------------------------------------------------- The parts */

/**
 * The study is too long to read at one sitting, so /the-beast is the way in
 * and the chapter itself is read in five parts, in verse order. Each part
 * ends by pointing at the next.
 */
export const BEAST_PARTS = [
	{
		id: 'heads',
		slug: 'seven-heads',
		href: '/the-beast/seven-heads',
		kicker: 'Part 01',
		title: 'Seven heads',
		titleEm: 'and an eighth',
		passage: 'Revelation 13:1 · 17:3, 8-11',
		blurb:
			'Chapter 17 draws the same beast again and explains it. Seven empires, from Egypt to a Rome that comes back changed, and an eighth that is the beast itself, coming up out of the pit.',
		intro:
			'Verse 1 gives the beast seven heads and does not say what they are. Revelation 17 does: it draws the same animal with a woman on its back, and then stops to explain it. This part follows that explanation - what a head is, the seven of them by name, why the list starts at Egypt rather than Babylon, and the eighth that is no head at all.',
		seo: {
			title: 'Seven Heads and an Eighth — Revelation 13:1; 17:8-11',
			description:
				'The seven heads of the beast read from Revelation 17: heads, mountains and kings as one thing named three ways; Egypt, Assyria, Babylon, Medo-Persia, Greece, Rome and a modified Rome; and the eighth that is the beast itself, ascending out of the bottomless pit.',
			keywords:
				'seven heads, seven mountains, seven kings, five are fallen one is, egypt assyria babylon medo-persia greece rome, the eighth king, bottomless pit, was and is not and yet is, revelation 17:10'
		},
		contents: [
			{ id: 'the-picture', label: 'The picture, drawn again' },
			{ id: 'the-seven-heads', label: 'Heads, mountains, kings' },
			{ id: 'the-seven-empires', label: 'The seven, by name' },
			{ id: 'why-not-start-at-babylon', label: 'Why the list starts at Egypt' },
			{ id: 'the-sea-and-the-pit', label: 'The eighth, and the pit' }
		]
	},
	{
		id: 'horns',
		slug: 'horns-and-woman',
		href: '/the-beast/horns-and-woman',
		kicker: 'Part 02',
		title: 'The ten horns',
		titleEm: 'and the woman',
		passage: 'Revelation 13:1 · 17:1-7, 12-18',
		blurb:
			'Ten horns on the body, not on the heads, with no kingdom until the last hour. A woman riding a power she does not own - and the horns that carry her turning to burn her.',
		intro:
			'The heads are the beast’s past. The horns are its last hour, and the woman is the one who has been riding it all along. This part takes the three together, because chapter 17 does: where the horns stand, what the woman is, and how the ride ends.',
		seo: {
			title: 'The Ten Horns and the Woman — Revelation 17',
			description:
				'The ten horns stand on the beast, not on its heads, and receive power one hour with it at the end. The woman who rides the beast is a religious body using a power she does not own - and the horns turn and burn her.',
			keywords:
				'ten horns, ten kings one hour with the beast, horns not on the heads, the woman on the scarlet beast, mystery babylon, mother of harlots, the horns hate the whore, revelation 17:16'
		},
		contents: [
			{ id: 'the-ten-horns', label: 'Ten horns, and not one on a head' },
			{ id: 'what-the-horns-do', label: 'What the ten do with their hour' },
			{ id: 'the-woman', label: 'The woman, and what she rides' },
			{ id: 'how-the-ride-ends', label: 'How the ride ends' }
		]
	},
	{
		id: 'power',
		slug: 'power-and-worship',
		href: '/the-beast/power-and-worship',
		kicker: 'Part 03',
		title: 'The dragon’s gift',
		titleEm: 'and the world’s worship',
		passage: 'Revelation 13:2-4, 8',
		blurb:
			'A body made of Daniel’s animals, the dragon handing over his seat, one head wounded to death and healed, and a whole earth giving its allegiance - including the people who worship nothing.',
		intro:
			'With the heads and horns identified, the chapter goes back to verse 2 and carries on. This part reads the body of the beast, the power the dragon gives it, the head that is wounded and healed, and what it means for the whole earth to worship it.',
		seo: {
			title: 'The Dragon’s Gift and the World’s Worship — Revelation 13:2-4',
			description:
				'Revelation 13:2-4 and 8: the leopard, bear and lion of Daniel in one body, the dragon giving the beast his power and seat, the deadly wound healed, and worship read as allegiance rather than a service.',
			keywords:
				'like unto a leopard, feet of a bear, mouth of a lion, the dragon gave him his power and his seat, deadly wound healed, all the world wondered after the beast, who is like unto the beast, worship the beast'
		},
		contents: [
			{ id: 'the-body-of-the-beast', label: 'Four animals in one body' },
			{ id: 'the-dragon-gave-him-his-seat', label: 'His power, and his seat' },
			{ id: 'the-deadly-wound', label: 'The deadly wound, healed' },
			{ id: 'what-worship-means', label: 'What worship means here' }
		]
	},
	{
		id: 'saints',
		slug: 'war-on-the-saints',
		href: '/the-beast/war-on-the-saints',
		kicker: 'Part 04',
		title: 'Forty-two months',
		titleEm: 'and the patience of the saints',
		passage: 'Revelation 13:5-10',
		blurb:
			'The verse usually folded into Daniel 7, read where Revelation puts it. A mouth that blasphemes the way an Assyrian did, a war the saints lose, and two verses addressed to the losing side.',
		intro:
			'The second half of the passage is about what the beast says and what it does. It is also where this reading costs the most, because verse 5 is the one most often collapsed into Daniel 7. This part takes the cost openly, then follows the chapter to its last line.',
		seo: {
			title: 'Forty-Two Months and the Patience of the Saints — Revelation 13:5-10',
			description:
				'Revelation 13:5-10: the forty-two months read as the last crisis rather than the 1,260 years, blasphemy defined from Isaiah 36, and the patience of the saints as an instruction to the people losing the war.',
			keywords:
				'forty and two months, mouth speaking great things, blasphemy, rabshakeh, isaiah 36, war with the saints, he that leadeth into captivity, patience and faith of the saints, daniel 7 little horn'
		},
		contents: [
			{ id: 'the-forty-two-months', label: 'Forty-two months' },
			{ id: 'the-name-of-blasphemy', label: 'What blasphemy means' },
			{ id: 'the-patience-of-the-saints', label: 'The patience of the saints' }
		]
	},
	{
		id: 'not',
		slug: 'what-it-is-not',
		href: '/the-beast/what-it-is-not',
		kicker: 'Part 05',
		title: 'What the beast is not',
		titleEm: 'and what the chapter is for',
		passage: 'Revelation 13:1-10',
		blurb:
			'Ten readings turned down along the way and the reason for each, and what the whole of it is for.',
		intro:
			'The study ends at verse 10. This part gathers what it has turned down, and says what the chapter is for.',
		seo: {
			title: 'What the Beast Is Not — Revelation 13',
			description:
				'The readings of Revelation 13 the study turns down - the papacy, a single Antichrist, the United Nations, Satan in person - and why; and what the chapter is for.',
			keywords:
				'the beast is not the papacy, antichrist, the beast is not the united nations, revelation 13'
		},
		contents: [
			{ id: 'what-the-beast-is-not', label: 'Ten readings turned down' },
			{ id: 'what-the-chapter-is-for', label: 'What the chapter is for' }
		]
	}
];

/** @param {string} id */
export const getBeastPart = (id) => BEAST_PARTS.find((part) => part.id === id) ?? null;

/**
 * Where a part sits in the five, and what sits either side of it.
 * @param {string} id
 */
export function beastPosition(id) {
	const index = BEAST_PARTS.findIndex((part) => part.id === id);
	if (index < 0) return null;
	return {
		number: index + 1,
		total: BEAST_PARTS.length,
		previous: BEAST_PARTS[index - 1] ?? null,
		next: BEAST_PARTS[index + 1] ?? null
	};
}

/** What BeastPart and BeastNav need to frame this series. */
export const BEAST_SERIES = {
	href: '/the-beast',
	name: 'The Beast',
	crumb: 'The beast',
	navKicker: 'Revelation 13',
	image: '/the dragon and the beast.png',
	parts: BEAST_PARTS
};
