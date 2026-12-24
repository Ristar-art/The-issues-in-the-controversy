// The prophetic lexicon — symbols defined the way the study defines them:
// from the text itself, with the passage that does the defining kept beside
// each entry so a reader can check the definition rather than take it.
//
// Rendered by the /symbols page.

export const SYMBOLS_TITLE = 'Decoding the Symbols';
export const SYMBOLS_SUBTITLE = 'Unlocking the prophetic vocabulary through textual evidence.';

// The three pictured at the top of the page, each with an image already in static/.
export const FEATURED_SYMBOLS = [
	{
		title: 'A Beast',
		description: 'Kingdom / Political Power',
		img: '/The beast with seven heads.jpg',
		alt: 'A beast from the prophecies of Daniel'
	},
	{
		title: 'A Woman',
		description: 'A Religious Body',
		img: '/lovely and delicate woman.jpg',
		alt: 'A woman, the prophetic figure of a church'
	},
	{
		title: 'Earth and Water',
		description: 'Geography',
		img: '/Heavenly Figure Between Sea and Shore.webp',
		alt: 'Earth and water seen from above'
	}
];

/**
 * @typedef {{ term: string, meaning: string, detail?: string, refs: string[], study?: { href: string, label: string } }} SymbolEntry
 */

/**
 * The lexicon proper, grouped so it can be read by theme. `meaning` is the
 * short definition, `detail` how the studies use it, `refs` the passages that
 * define it, and `study` where it is argued in full. Readings follow the
 * studies: change one there and change it here. Anything a study leaves
 * unresolved belongs in the last group, not among the definitions.
 *
 * @type {{ id: string, title: string, note: string, items: SymbolEntry[] }[]}
 */
export const SYMBOL_GROUPS = [
	{
		id: 'powers',
		title: 'Powers & Kingdoms',
		note: 'What the prophecies mean when they show an animal, a horn or a mountain.',
		items: [
			{
				term: 'A Beast',
				meaning: 'An empire: a political power, never an individual.',
				detail: 'Daniel says it twice. The four beasts are four kings, and the fourth beast is the fourth kingdom upon earth.',
				refs: ['Daniel 7:17', 'Daniel 7:23'],
				study: { href: '/the-bigger-picture/daniel/the-four-beasts', label: 'The Four Beasts' }
			},
			{
				term: 'A Head',
				meaning: 'A kingdom that has actually reigned.',
				detail: 'The seven heads are seven mountains and seven kings: one thing named three ways. A crown on a head shows that its time to rule has come.',
				refs: ['Revelation 17:9-10', 'Revelation 12:3'],
				study: { href: '/the-beast/seven-heads', label: 'The Beast: Seven Heads' }
			},
			{
				term: 'A Horn',
				meaning: 'A king, or the lesser kingdom that king stands for.',
				detail: 'A horn also carries the idea of power, which is why the Lamb has seven. The ten horns stand on the beast, not on its heads.',
				refs: ['Daniel 7:24', 'Daniel 8:21-22', 'Revelation 17:12'],
				study: { href: '/the-beast/horns-and-woman', label: 'The Beast: Horns and Woman' }
			},
			{
				term: 'The Little Horn',
				meaning: 'Religious Rome: the power that speaks great words and wears out the saints.',
				detail: 'It rises among the ten in Daniel 7. In Daniel 8 it casts truth to the ground and takes away the daily.',
				refs: ['Daniel 7:8', 'Daniel 7:25', 'Daniel 8:9-12'],
				study: { href: '/the-bigger-picture/daniel/the-four-beasts', label: 'The Four Beasts' }
			},
			{
				term: 'A Crown',
				meaning: 'Royalty, and victory.',
				detail: 'Where the crowns sit shows who is ruling. The dragon wears his on the heads; the beast from the sea wears them on the horns.',
				refs: ['Revelation 6:2', 'Revelation 12:3', 'Revelation 13:1'],
				study: { href: '/seals/first-seal', label: 'The First Seal' }
			},
			{
				term: 'A Mountain',
				meaning: 'A kingdom or a people.',
				detail: 'The stone that breaks the image becomes a mountain and fills the earth. The seven heads are also called seven mountains.',
				refs: ['Daniel 2:35', 'Daniel 2:44-45', 'Revelation 17:9'],
				study: { href: '/the-bigger-picture/daniel/the-great-image', label: 'The Great Image' }
			},
			{
				term: 'A Dragon',
				meaning: 'Satan, that old serpent, called the Devil.',
				detail: 'He stands behind the beast and gives it his power, his seat and great authority.',
				refs: ['Revelation 12:9', 'Revelation 12:3-4', 'Revelation 13:2'],
				study: { href: '/the-dragon/the-players', label: 'The Dragon: The Players' }
			},
			{
				term: 'The Beast from the Sea',
				meaning: 'Satan’s kingdom through history, in its political form.',
				detail: 'Its body is made of Daniel’s animals: the mouth of the lion, the feet of the bear, the body of the leopard.',
				refs: ['Revelation 13:1-2', 'Daniel 7:3-7'],
				study: { href: '/the-beast/seven-heads', label: 'The Beast: Seven Heads' }
			},
			{
				term: 'The Beast from the Earth',
				meaning: 'A second political power, rising in the new world.',
				detail: 'It looks like a lamb and speaks as a dragon. The appearance is the lamb; the heart is the dragon.',
				refs: ['Revelation 13:11'],
				study: { href: '/the-false-prophet/which-power', label: 'The False Prophet: Which Power' }
			},
			{
				term: 'The False Prophet',
				meaning: 'The second beast, named for its work.',
				detail: 'A prophet points to someone else. John the Baptist pointed to Christ; this one points the world to the first beast.',
				refs: ['Revelation 16:13', 'Revelation 19:20'],
				study: { href: '/the-false-prophet/the-prophet', label: 'The False Prophet: The Prophet' }
			},
			{
				term: 'The Image of the Beast',
				meaning: 'A copy of the old persecuting system.',
				detail: 'A government with power to take away liberty over loyalty to God, built again by the consent of the people.',
				refs: ['Revelation 13:14-15', 'Daniel 3:6'],
				study: { href: '/the-false-prophet/wonders-and-image', label: 'The False Prophet: Fire and Image' }
			},
			{
				term: 'The Deadly Wound',
				meaning: 'The blow to one of the beast’s heads, later healed.',
				detail: 'The wounded head is the sixth, imperial Rome.',
				refs: ['Revelation 13:3', 'Revelation 13:12'],
				study: { href: '/the-beast/power-and-worship', label: 'The Beast: Power and Worship' }
			}
		]
	},
	{
		id: 'daniel',
		title: 'The Visions of Daniel',
		note: 'The same march of empires shown four ways, in metals, wild beasts, sanctuary animals and kings.',
		items: [
			{
				term: 'Gold, or a Lion',
				meaning: 'Babylon.',
				detail: 'Daniel tells Nebuchadnezzar, “Thou art this head of gold.” The winged lion was Babylon’s own emblem.',
				refs: ['Daniel 2:38', 'Daniel 7:4'],
				study: { href: '/the-bigger-picture/daniel/the-great-image', label: 'The Great Image' }
			},
			{
				term: 'Silver, a Bear, or a Ram',
				meaning: 'Medo-Persia.',
				detail: 'The bear is raised up on one side and one of the ram’s horns is higher, because Persia rose above Media.',
				refs: ['Daniel 2:39', 'Daniel 7:5', 'Daniel 8:20'],
				study: { href: '/the-bigger-picture/daniel/ram-goat-and-horn', label: 'Ram, Goat and Horn' }
			},
			{
				term: 'Brass, a Leopard, or a Goat',
				meaning: 'Greece.',
				detail: 'The leopard’s four wings are speed, and its four heads are the division after Alexander, who is the goat’s great horn.',
				refs: ['Daniel 2:39', 'Daniel 7:6', 'Daniel 8:21-22'],
				study: { href: '/the-bigger-picture/daniel/ram-goat-and-horn', label: 'Ram, Goat and Horn' }
			},
			{
				term: 'Iron, or the Dreadful Beast',
				meaning: 'Rome.',
				detail: 'No natural animal was fierce enough for the comparison, so the fourth beast has no name.',
				refs: ['Daniel 2:40', 'Daniel 7:7'],
				study: { href: '/the-bigger-picture/daniel/the-four-beasts', label: 'The Four Beasts' }
			},
			{
				term: 'Iron Mixed with Clay',
				meaning: 'The divided west that followed Rome.',
				detail: 'Part strong and part brittle. The two mingle but will not hold together.',
				refs: ['Daniel 2:41-43'],
				study: { href: '/the-bigger-picture/daniel/the-great-image', label: 'The Great Image' }
			},
			{
				term: 'The Stone Cut Without Hands',
				meaning: 'Christ with His people, the 144,000.',
				detail: 'It comes out of a mountain, the body of God’s people, and no human hand has a part in it.',
				refs: ['Daniel 2:34-35', 'Daniel 2:44-45'],
				study: { href: '/the-bigger-picture/daniel/the-great-image', label: 'The Great Image' }
			},
			{
				term: 'The Kings of North and South',
				meaning: 'Offices rather than nations.',
				detail: 'Different powers hold them as the chapter moves on. The last king of the north is the beast power at the end.',
				refs: ['Daniel 11:5-6', 'Daniel 11:40-45'],
				study: { href: '/the-bigger-picture/daniel/kings-of-north-and-south', label: 'Kings of North and South' }
			},
			{
				term: 'The Daily',
				meaning: 'The continual ministry of Christ for His people.',
				detail: 'The bread, the lamp and the incense: the word, the Spirit and His righteousness. It is taken away when the church is kept ignorant of it.',
				refs: ['Daniel 8:11-12', 'Exodus 30:7-8'],
				study: { href: '/the-bigger-picture/daniel/ram-goat-and-horn', label: 'Ram, Goat and Horn' }
			},
			{
				term: 'The Host of Heaven',
				meaning: 'God’s people, whose citizenship is in heaven.',
				detail: 'They cannot be angels here, because a horn on the earth does not reach angels.',
				refs: ['Daniel 8:10', 'Philippians 3:20'],
				study: { href: '/the-bigger-picture/daniel/ram-goat-and-horn', label: 'Ram, Goat and Horn' }
			}
		]
	},
	{
		id: 'peoples',
		title: 'Peoples & Places',
		note: 'The prophecies map territory and population before they map events.',
		items: [
			{
				term: 'Waters / Sea',
				meaning: 'Peoples, multitudes, nations and tongues.',
				detail: 'The crowded old world, out of which the empires rose.',
				refs: ['Revelation 17:15', 'Daniel 7:2-3'],
				study: { href: '/the-false-prophet/which-power', label: 'The False Prophet: Which Power' }
			},
			{
				term: 'Earth',
				meaning: 'A thinly populated region, in contrast to the sea.',
				detail: 'It opened its mouth and swallowed the flood sent after the woman. Our studies read it as the new world.',
				refs: ['Revelation 12:16', 'Revelation 13:11'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'A Flood',
				meaning: 'Nations and armies turned against the church.',
				detail: 'If waters are peoples, a flood is peoples on the attack.',
				refs: ['Revelation 12:15', 'Revelation 17:15'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'The Wilderness',
				meaning: 'A hard place where God keeps His people safe.',
				detail: 'Out of the sight of power, and dependent on Him alone, as Israel was.',
				refs: ['Revelation 12:6', 'Revelation 12:14', 'Deuteronomy 8:2-3'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'Wind',
				meaning: 'Strife, war and commotion.',
				detail: 'Four angels holding the four winds means trouble that is ready but not yet permitted.',
				refs: ['Jeremiah 25:31-33', 'Daniel 7:2', 'Revelation 7:1'],
				study: { href: '/the-144000', label: 'The 144,000' }
			},
			{
				term: 'Jerusalem',
				meaning: 'God’s people.',
				detail: 'At the hour of the crucifixion it is also the picture of a place God’s Spirit has left.',
				refs: ['Galatians 4:26', 'Revelation 21:2', 'Matthew 23:38'],
				study: { href: '/the-two-witnesses', label: 'The Two Witnesses' }
			},
			{
				term: 'Sodom',
				meaning: 'Open, comfortable wickedness.',
				detail: 'Pride, fulness of bread and idleness, with no hand held out to the poor.',
				refs: ['Revelation 11:8', 'Ezekiel 16:49-50'],
				study: { href: '/the-two-witnesses', label: 'The Two Witnesses' }
			},
			{
				term: 'Egypt',
				meaning: 'Open defiance of God.',
				detail: '“Who is the LORD, that I should obey his voice?”',
				refs: ['Revelation 11:8', 'Exodus 5:2'],
				study: { href: '/the-two-witnesses', label: 'The Two Witnesses' }
			},
			{
				term: 'The Bottomless Pit',
				meaning: 'A condition without hope, not a place.',
				detail: 'Someone who falls into a pit with no bottom never climbs out. It describes a world from which the Spirit has gone.',
				refs: ['Revelation 9:1-2', 'Revelation 11:7', 'Revelation 20:1-3'],
				study: { href: '/the-two-witnesses', label: 'The Two Witnesses' }
			}
		]
	},
	{
		id: 'christ',
		title: 'Christ',
		note: 'One person, shown under many figures.',
		items: [
			{
				term: 'A Lamb',
				meaning: 'Christ, and His sacrifice.',
				detail: 'He stands, and still bears the wound. That is what makes Him worthy to open the book.',
				refs: ['John 1:29', 'Revelation 5:6'],
				study: { href: '/seals', label: 'The Seven Seals' }
			},
			{
				term: 'The Lion of Judah',
				meaning: 'Christ, the promised King who has prevailed.',
				detail: 'John hears of a lion, then looks and sees a lamb. They are the same person.',
				refs: ['Genesis 49:9-10', 'Revelation 5:5-6'],
				study: { href: '/seals', label: 'The Seven Seals' }
			},
			{
				term: 'Seven Horns and Seven Eyes',
				meaning: 'Complete power and complete sight.',
				detail: 'The verse explains the eyes itself: they are the seven Spirits of God sent into all the earth.',
				refs: ['Revelation 5:6'],
				study: { href: '/seals', label: 'The Seven Seals' }
			},
			{
				term: 'The Man Child',
				meaning: 'Jesus Christ.',
				detail: 'Brought forth by the woman, hunted at birth and caught up to God’s throne.',
				refs: ['Revelation 12:5'],
				study: { href: '/the-dragon/the-players', label: 'The Dragon: The Players' }
			},
			{
				term: 'A Rod of Iron',
				meaning: 'The authority by which Christ breaks the nations.',
				detail: 'He shares it with those who overcome. Iron on clay does not govern the pot; it ends it.',
				refs: ['Psalms 2:9', 'Revelation 2:27', 'Revelation 12:5'],
				study: { href: '/the-dragon/the-players', label: 'The Dragon: The Players' }
			},
			{
				term: 'The Key of David',
				meaning: 'The authority of the kingdom.',
				detail: 'What Christ opens with it, no one can shut.',
				refs: ['Isaiah 22:22', 'Revelation 3:7'],
				study: { href: '/churches/philadelphia', label: 'Philadelphia' }
			},
			{
				term: 'The Morning Star',
				meaning: 'Christ Himself, promised to the overcomer.',
				refs: ['Revelation 2:28', 'Revelation 22:16'],
				study: { href: '/churches/thyatira', label: 'Thyatira' }
			}
		]
	},
	{
		id: 'church',
		title: 'The Church',
		note: 'How God’s people are pictured, and how their counterfeit is.',
		items: [
			{
				term: 'A Woman (pure)',
				meaning: 'God’s faithful people.',
				detail: 'In Revelation 12 she is the kingdom passing from the old covenant to the new.',
				refs: ['Jeremiah 6:2', '2 Corinthians 11:2', 'Revelation 12:1'],
				study: { href: '/the-dragon/the-players', label: 'The Dragon: The Players' }
			},
			{
				term: 'A Woman (Babylon)',
				meaning: 'An apostate religious body.',
				detail: 'She rides the beast but does not own it, and its horns finally turn on her.',
				refs: ['Ezekiel 16:15-32', 'Revelation 17:1-5', 'Revelation 17:16'],
				study: { href: '/the-beast/horns-and-woman', label: 'The Beast: Horns and Woman' }
			},
			{
				term: 'Clothed with the Sun, the Moon Underfoot',
				meaning: 'The new covenant worn, and the old one stood upon.',
				detail: 'The moon only reflects the sun, as the types and shadows reflected Christ.',
				refs: ['Revelation 12:1', 'Hebrews 10:1'],
				study: { href: '/the-dragon/the-players', label: 'The Dragon: The Players' }
			},
			{
				term: 'A Horse',
				meaning: 'God’s people, as the instrument He goes to war with.',
				detail: 'White, red, black and pale trace the church from purity to persecution, to compromise, to death.',
				refs: ['Zechariah 10:3', 'Revelation 6:1-8'],
				study: { href: '/seals/first-seal', label: 'The First Seal' }
			},
			{
				term: 'Candlesticks',
				meaning: 'The churches.',
				detail: 'Christ walks among them, present with each one.',
				refs: ['Revelation 1:12-13', 'Revelation 1:20'],
				study: { href: '/churches/ephesus', label: 'Ephesus' }
			},
			{
				term: 'Stars',
				meaning: 'Angels, or the messengers of the churches.',
				detail: 'A third of the stars, drawn by the dragon’s tail, are the angels who fell with him.',
				refs: ['Revelation 1:16', 'Revelation 1:20', 'Revelation 12:4'],
				study: { href: '/churches/ephesus', label: 'Ephesus' }
			},
			{
				term: 'The Temple',
				meaning: 'The church.',
				detail: 'Built together as a dwelling for God, every believer a stone in it. This is the temple that is measured.',
				refs: ['Ephesians 2:20-22', 'Revelation 11:1'],
				study: { href: '/temple-measured', label: 'The Temple Measured' }
			},
			{
				term: 'A Measuring Reed',
				meaning: 'Judgment: to measure is to assess.',
				detail: 'The outer court is left out, because God is examining His own house first.',
				refs: ['Revelation 11:1-2', '1 Peter 4:17'],
				study: { href: '/temple-measured', label: 'The Temple Measured' }
			},
			{
				term: 'White Garments',
				meaning: 'Christ’s righteousness, given rather than earned.',
				detail: 'Given to the martyrs under the fifth seal, they are also a public clearing of their names.',
				refs: ['Isaiah 64:6', 'Revelation 19:8', 'Revelation 6:11'],
				study: { href: '/seals/fifth-seal', label: 'The Fifth Seal' }
			},
			{
				term: 'Eagle’s Wings',
				meaning: 'God carrying and protecting His own.',
				detail: '“I bare you on eagles’ wings, and brought you unto myself.”',
				refs: ['Exodus 19:4', 'Isaiah 40:31', 'Revelation 12:14'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'A Seal',
				meaning: 'Ownership, approval and completion.',
				detail: 'The seal of God is His name, His character, in the forehead. It stands opposite the mark of the beast.',
				refs: ['Romans 4:11', 'Revelation 7:2-3', 'Revelation 14:1'],
				study: { href: '/the-144000', label: 'The 144,000' }
			},
			{
				term: 'The Mark of the Beast',
				meaning: 'The opposite of the seal: self-love made visible.',
				detail: 'The seal shows the character of God in a people. The mark shows the character of the beast.',
				refs: ['Revelation 13:16-17', 'Revelation 14:9'],
				study: { href: '/the-144000', label: 'The 144,000' }
			},
			{
				term: 'A Name',
				meaning: 'Character and authority.',
				detail: 'To carry God’s name is to be like Him. To blaspheme it is to misrepresent Him.',
				refs: ['Exodus 34:5-7', 'Revelation 14:1', 'Revelation 13:6'],
				study: { href: '/the-beast/war-on-the-saints', label: 'The Beast: War on the Saints' }
			},
			{
				term: 'The Remnant',
				meaning: 'The last of the woman’s seed.',
				detail: 'They carry the life of Christ at the end of the line, keep God’s commandments and have the testimony of Jesus.',
				refs: ['Revelation 12:17'],
				study: { href: '/the-dragon/the-fall-of-satan', label: 'The Dragon: The Fall of Satan' }
			},
			{
				term: 'Palms',
				meaning: 'Victory already given.',
				refs: ['Revelation 7:9', 'John 12:13'],
				study: { href: '/the-144000', label: 'The 144,000' }
			},
			{
				term: 'A Pillar',
				meaning: 'A permanent place in God’s temple.',
				detail: 'It goes out no more.',
				refs: ['Revelation 3:12'],
				study: { href: '/churches/philadelphia', label: 'Philadelphia' }
			},
			{
				term: 'An Open Door',
				meaning: 'Entry into the judgment scene in heaven.',
				detail: 'The door set before Philadelphia is the one John sees opened.',
				refs: ['Revelation 3:8', 'Revelation 4:1'],
				study: { href: '/churches/philadelphia', label: 'Philadelphia' }
			},
			{
				term: 'Gold Tried in the Fire',
				meaning: 'Faith and love, tested in hard times.',
				refs: ['Revelation 3:18', '1 Peter 1:7'],
				study: { href: '/churches/laodicea', label: 'Laodicea' }
			},
			{
				term: 'Eyesalve',
				meaning: 'The ability to hear what the Bible says.',
				detail: 'Not to make it say what a denomination holds.',
				refs: ['Revelation 3:18'],
				study: { href: '/churches/laodicea', label: 'Laodicea' }
			},
			{
				term: 'Balaam',
				meaning: 'Faith betrayed for gain.',
				detail: 'He began by speaking only what God gave him, and ended by teaching the enemy how to overcome God’s people.',
				refs: ['Revelation 2:14', '2 Peter 2:15'],
				study: { href: '/churches/pergamos', label: 'Pergamos' }
			},
			{
				term: 'Jezebel',
				meaning: 'False teaching that leads God’s servants into idolatry.',
				refs: ['Revelation 2:20', '1 Kings 21:25'],
				study: { href: '/churches/thyatira', label: 'Thyatira' }
			}
		]
	},
	{
		id: 'spirit',
		title: 'Spirit & Word',
		note: 'The means by which God works, which the prophecies rarely name plainly.',
		items: [
			{
				term: 'Oil',
				meaning: 'The Holy Spirit.',
				detail: 'In the ten virgins it is what divides the wise from the foolish.',
				refs: ['Zechariah 4:2-6', 'Matthew 25:3-4'],
				study: { href: '/the-kingdom/the-ten-virgins', label: 'The Ten Virgins' }
			},
			{
				term: 'Oil and Wine',
				meaning: 'The Holy Spirit and His work.',
				detail: '“Hurt not the oil and the wine”: whatever the church sells, God protects this.',
				refs: ['Revelation 6:6'],
				study: { href: '/seals/third-seal', label: 'The Third Seal' }
			},
			{
				term: 'Seven Lamps',
				meaning: 'The seven Spirits of God.',
				detail: 'They burn before the throne.',
				refs: ['Revelation 4:5'],
				study: { href: '/scene/revelation-4', label: 'The Throne Room' }
			},
			{
				term: 'Fire',
				meaning: 'The Holy Spirit, and elsewhere judgment.',
				detail: 'The context decides which.',
				refs: ['Luke 3:16', 'Acts 2:3', 'Revelation 8:5'],
				study: { href: '/seventh-seal', label: 'The Seventh Seal' }
			},
			{
				term: 'Fire from Heaven',
				meaning: 'The sign of Elijah, imitated by the false prophet.',
				detail: 'The question is less what the fire is than what it achieves: people are impressed, and comply.',
				refs: ['1 Kings 18:38', 'Revelation 13:13'],
				study: { href: '/the-false-prophet/wonders-and-image', label: 'The False Prophet: Fire and Image' }
			},
			{
				term: 'Pure Water',
				meaning: 'The Spirit, and the life that comes with Him.',
				refs: ['John 7:38-39', 'Ephesians 5:26']
			},
			{
				term: 'Bread, Wheat and Barley',
				meaning: 'The word of God.',
				detail: 'Under the third seal it is weighed out and sold, truth priced for favour.',
				refs: ['John 6:35', 'John 6:63', 'Revelation 6:6'],
				study: { href: '/seals/third-seal', label: 'The Third Seal' }
			},
			{
				term: 'Hidden Manna',
				meaning: 'The true word, and the inner life of Christ.',
				refs: ['Revelation 2:17', 'John 6:48-51'],
				study: { href: '/churches/pergamos', label: 'Pergamos' }
			},
			{
				term: 'A White Stone',
				meaning: 'An experience between Christ and the one who receives it.',
				detail: 'No one else knows the new name written on it.',
				refs: ['Revelation 2:17'],
				study: { href: '/churches/pergamos', label: 'Pergamos' }
			},
			{
				term: 'Seed',
				meaning: 'The word of the kingdom.',
				detail: 'The ground it falls on is the heart.',
				refs: ['Matthew 13:19', 'Luke 8:11'],
				study: { href: '/the-kingdom/the-sower', label: 'The Sower' }
			},
			{
				term: 'Tares',
				meaning: 'The children of the wicked one, growing among the wheat.',
				detail: 'Both are left to grow together until the harvest.',
				refs: ['Matthew 13:38-40'],
				study: { href: '/the-kingdom/the-wheat-and-the-tares', label: 'The Wheat and the Tares' }
			},
			{
				term: 'A Two-Edged Sword',
				meaning: 'The word of God.',
				detail: 'It comes from the mouth of Christ, not from His hand.',
				refs: ['Hebrews 4:12', 'Revelation 1:16', 'Revelation 2:16'],
				study: { href: '/churches/pergamos', label: 'Pergamos' }
			},
			{
				term: 'The Two Witnesses',
				meaning: 'The word of God and the Spirit of God.',
				detail: 'They speak through a people, and in sackcloth, because it is a time of affliction and a call to repent.',
				refs: ['Revelation 11:3-4', 'Zechariah 4:11-14'],
				study: { href: '/the-two-witnesses', label: 'The Two Witnesses' }
			},
			{
				term: 'The Little Book',
				meaning: 'The book of Daniel, once sealed and now open.',
				refs: ['Daniel 12:4', 'Revelation 10:2'],
				study: { href: '/the-little-book', label: 'The Little Book' }
			},
			{
				term: 'Eating the Book',
				meaning: 'Studying it until it becomes part of you.',
				detail: 'Sweet when first understood, then bitter in the experience that follows.',
				refs: ['Revelation 10:9-10', 'Ezekiel 3:1-3'],
				study: { href: '/the-little-book', label: 'The Little Book' }
			},
			{
				term: 'Thunder',
				meaning: 'The voice of God.',
				detail: 'Those who do not receive the words hear only the sound.',
				refs: ['John 12:28-29', 'Revelation 10:3-4'],
				study: { href: '/the-little-book', label: 'The Little Book' }
			},
			{
				term: 'A Rainbow',
				meaning: 'God’s covenant, and His mercy.',
				detail: 'It stands round the throne and rests on the head of the angel who brings the book.',
				refs: ['Genesis 9:13', 'Revelation 4:3', 'Revelation 10:1'],
				study: { href: '/the-little-book', label: 'The Little Book' }
			}
		]
	},
	{
		id: 'judgment',
		title: 'Judgment & Conflict',
		note: 'What the court sees, and what follows its verdict.',
		items: [
			{
				term: 'A Bow',
				meaning: 'War.',
				detail: 'The rider on the white horse goes out conquering.',
				refs: ['Revelation 6:2'],
				study: { href: '/seals/first-seal', label: 'The First Seal' }
			},
			{
				term: 'A Great Sword',
				meaning: 'Persecution.',
				detail: 'Christ said He came to bring not peace but a sword. Three centuries proved it.',
				refs: ['Revelation 6:4', 'Matthew 10:34'],
				study: { href: '/seals/second-seal', label: 'The Second Seal' }
			},
			{
				term: 'A Pair of Balances',
				meaning: 'Goods weighed out for sale.',
				detail: 'What is being sold is the word of God.',
				refs: ['Revelation 6:5-6'],
				study: { href: '/seals/third-seal', label: 'The Third Seal' }
			},
			{
				term: 'Souls Under the Altar',
				meaning: 'The deaths of the martyrs, standing before God like a cry.',
				detail: 'As Abel’s blood cried from the ground. It does not teach that the dead are conscious.',
				refs: ['Revelation 6:9-10', 'Genesis 4:10'],
				study: { href: '/seals/fifth-seal', label: 'The Fifth Seal' }
			},
			{
				term: 'Incense',
				meaning: 'The righteousness of Christ, offered with the prayers of the saints.',
				refs: ['Revelation 8:3-4', 'Psalms 141:2'],
				study: { href: '/seventh-seal', label: 'The Seventh Seal' }
			},
			{
				term: 'The Censer Cast Down',
				meaning: 'The close of mercy.',
				detail: 'After this the trumpets sound.',
				refs: ['Revelation 8:5'],
				study: { href: '/seventh-seal', label: 'The Seventh Seal' }
			},
			{
				term: 'Silence in Heaven',
				meaning: 'Astonishment at what is about to happen.',
				refs: ['Revelation 8:1'],
				study: { href: '/seventh-seal', label: 'The Seventh Seal' }
			},
			{
				term: 'A Trumpet',
				meaning: 'A warning of war or of judgment.',
				detail: 'In Revelation the seven trumpets come out of the seventh seal, after mercy has closed.',
				refs: ['Jeremiah 4:19-21', 'Zephaniah 1:14-16', 'Revelation 8:2'],
				study: { href: '/seventh-seal', label: 'The Seventh Seal' }
			},
			{
				term: 'Sackcloth',
				meaning: 'Mourning, and a call to repentance.',
				refs: ['Revelation 11:3', 'Jonah 3:5-6'],
				study: { href: '/the-two-witnesses', label: 'The Two Witnesses' }
			},
			{
				term: 'A Sickle',
				meaning: 'The word of God, doing the work of separation.',
				refs: ['Revelation 14:14-19']
			},
			{
				term: 'The Harvest',
				meaning: 'The end of the world.',
				refs: ['Matthew 13:39', 'Revelation 14:15'],
				study: { href: '/the-kingdom/the-wheat-and-the-tares', label: 'The Wheat and the Tares' }
			},
			{
				term: 'The Ark of the Testament',
				meaning: 'God’s covenant.',
				detail: 'It is seen when the temple is opened at the seventh trumpet.',
				refs: ['Revelation 11:19'],
				study: { href: '/seventh-seal/seventh-trumpet', label: 'The Seventh Trumpet' }
			}
		]
	},
	{
		id: 'time',
		title: 'Time & Number',
		note: 'Prophetic time has its own scale, and its numbers describe more than they count.',
		items: [
			{
				term: 'A Day',
				meaning: 'A literal year in prophetic reckoning.',
				detail: 'The seventy weeks of Daniel 9 reach the Messiah only on this scale. It is not applied everywhere: we read the forty-two months of Revelation 13 as literal.',
				refs: ['Numbers 14:34', 'Ezekiel 4:6', 'Daniel 9:24-25'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'A Time',
				meaning: 'One prophetic year: 360 days, and so 360 literal years.',
				detail: 'Twelve months of thirty days.',
				refs: ['Daniel 4:16', 'Daniel 4:23'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'Time, Times and Half a Time',
				meaning: 'Three and a half prophetic years: 1,260 days, and so 1,260 years.',
				detail: 'Revelation 12 gives the same period in both units.',
				refs: ['Daniel 7:25', 'Revelation 12:6', 'Revelation 12:14'],
				study: { href: '/the-dragon/the-persecution', label: 'The Dragon: The Persecution' }
			},
			{
				term: 'Forty-Two Months',
				meaning: 'A literal three and a half years at the end.',
				detail: 'In Revelation 13 the war is on the remnant, not on the woman, so this is not the 1,260 years again.',
				refs: ['Revelation 13:5'],
				study: { href: '/the-beast/war-on-the-saints', label: 'The Beast: War on the Saints' }
			},
			{
				term: 'Morning and Evening',
				meaning: 'One day, representing a year.',
				detail: 'The words belong to the sanctuary service and its continual offering, the tamid.',
				refs: ['Exodus 27:20-21', 'Daniel 8:14'],
				study: { href: '/the-bigger-picture/daniel/ram-goat-and-horn', label: 'Ram, Goat and Horn' }
			},
			{
				term: 'Ten Days',
				meaning: 'A season of tribulation.',
				detail: 'In the letter to Smyrna the point is the suffering, not the count.',
				refs: ['Revelation 2:10'],
				study: { href: '/churches/smyrna', label: 'Smyrna' }
			},
			{
				term: 'Seven',
				meaning: 'Completeness.',
				detail: 'Seven horns are all power, and seven eyes are all sight.',
				refs: ['Revelation 5:6'],
				study: { href: '/the-144000', label: 'The 144,000' }
			},
			{
				term: 'Twelve',
				meaning: 'The kingdom, and God’s people in order.',
				detail: 'Twelve tribes, twelve apostles, twelve gates and twelve foundations.',
				refs: ['Revelation 12:1', 'Revelation 21:12-14'],
				study: { href: '/the-144000', label: 'The 144,000' }
			},
			{
				term: '144,000',
				meaning: 'The kingdom brought to completeness.',
				detail: 'Twelve twelves, a thousandfold. It describes a perfected people rather than giving a headcount.',
				refs: ['Revelation 7:4', 'Revelation 14:1'],
				study: { href: '/the-144000', label: 'The 144,000' }
			}
		]
	},
	{
		id: 'open',
		title: 'Not Yet Settled',
		note: 'Some symbols are still open. Here is what can be said so far, and no more.',
		items: [
			{
				term: 'The Two Horns Like a Lamb',
				meaning: 'No settled meaning.',
				detail: 'A horn is a kingdom, and none of the suggestions so far gives two kingdoms.',
				refs: ['Revelation 13:11'],
				study: { href: '/the-false-prophet/lamb-and-dragon', label: 'The False Prophet: Lamb and Dragon' }
			},
			{
				term: 'A Third Part',
				meaning: 'Possibly those who professed to be God’s people.',
				detail: 'Ezekiel divides apostate Israel into thirds, and the dragon draws a third of the stars. We lean towards this but have not proved it.',
				refs: ['Ezekiel 5:12', 'Revelation 8:7', 'Revelation 12:4'],
				study: { href: '/seventh-seal/sixth-trumpet', label: 'The Sixth Trumpet' }
			},
			{
				term: 'The Fallen Star with the Key',
				meaning: 'Probably Satan.',
				detail: 'He brought about the condition the pit describes.',
				refs: ['Revelation 9:1'],
				study: { href: '/seventh-seal/fifth-trumpet', label: 'The Fifth Trumpet' }
			},
			{
				term: 'Locusts',
				meaning: 'Held loosely.',
				detail: 'Their king is the destroyer, which points to Satan. They are not helicopters: the whole scene is figurative.',
				refs: ['Revelation 9:3-11'],
				study: { href: '/seventh-seal/fifth-trumpet', label: 'The Fifth Trumpet' }
			},
			{
				term: 'The River Euphrates',
				meaning: 'Unsettled.',
				detail: 'We do not find the case for Turkey sufficient. What is clear is that restraint is being removed.',
				refs: ['Revelation 9:14'],
				study: { href: '/seventh-seal/sixth-trumpet', label: 'The Sixth Trumpet' }
			},
			{
				term: 'Grass and Trees',
				meaning: 'Unsettled.',
				detail: 'They are not simply people, since Revelation 9 names men beside them.',
				refs: ['Revelation 8:7', 'Revelation 9:4'],
				study: { href: '/seventh-seal/first-trumpet', label: 'The First Trumpet' }
			},
			{
				term: 'Three Days and a Half',
				meaning: 'A period whose length is unsettled.',
				detail: 'It runs from the end of probation to the plagues.',
				refs: ['Revelation 11:9-11'],
				study: { href: '/seventh-seal/seventh-trumpet', label: 'The Seventh Trumpet' }
			}
		]
	}
];

/** Every entry, flattened — for counting and searching. */
export const ALL_SYMBOLS = SYMBOL_GROUPS.flatMap((group) =>
	group.items.map((item) => ({ ...item, group: group.title }))
);
