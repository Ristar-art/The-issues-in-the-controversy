// The two witnesses — Revelation 11, read as the work the opened book produces.
//
// Chapter 10 ends with a commission: thou must prophesy again before many
// peoples, and nations, and tongues, and kings. There are no chapter divisions
// in the original, so the next thing on the page is the next thing in the
// argument - a temple measured, and two witnesses given power to prophesy. The
// study reads it straight through: the little book is opened, the kingdom is
// examined, and the witnesses carry the message that comes out of the book.
//
// Two identifications carry the chapter. The temple being measured is the
// church, so the measuring is the judgment of the kingdom of Christ. And the
// two witnesses are not two men, not the two Testaments, but the two things
// Christ named as testifying of him - the word of God and the Spirit of God -
// working through a people.
//
// One difficulty is left standing rather than smoothed over: the 1,260 days.
// It is set down on this page the way it was set down in the study, as the
// strongest objection to the reading, with no answer claimed.
//
// The page is built from this file. Each exported block is one movement of the
// study, in the order a reader meets it.

export const TITLE = 'The Two Witnesses';
export const SUBTITLE =
	'Not two men, and not two Testaments. The word of God and the Spirit of God, given power again, prophesying through a people in the time when the kingdom of Christ is being examined.';

/** Why the chapter is where it is, and what it is answering. */
export const CONTINUITY = {
	lede: 'John never wrote a chapter eleven. The division is ours, and reading across it is what keeps the argument whole.',
	quote: 'And he said unto me, Thou must prophesy again before many peoples, and nations, and tongues, and kings.',
	refs: 'Revelation 10:11',
	reading: [
		'That is the last sentence before the break. An angel has come down with a book that was sealed and is now open, a man has eaten it and found it sweet and then bitter, and he is told he must prophesy again. Ask what the reader should expect to see next, and there is only one answer: somebody prophesying.',
		'And that is exactly what comes. A reed is given, the temple is measured, and then - I will give power unto my two witnesses, and they shall prophesy. The commission in chapter 10 and the power in chapter 11 are one movement. The witnesses prophesy because the little book has been opened.',
		'This is why the common reading breaks down. It takes the first half of verse 2 as the judgment, agrees that the judgment is modern, and then, at the second half of the same verse, jumps back fifteen hundred years to the Dark Ages - in the middle of a sentence, with nothing in the text asking for it. Ask what the Dark Ages have to do with the opening of the little book, and no reason is offered. There is none. The narrative is going forward, not backward.'
	],
	note:
		'Keep the larger frame in view as well. Revelation is the judgment of two kingdoms, and chapters 5 to 11 examine the kingdom of Christ. Satan accused God\'s government; God is putting that government on display. When he wanted to show his character he needed one man, his Son. To show his government he needed a kingdom - a whole people - and that is what the church is for.'
};

/** Revelation 11:1-2 - the reed, the temple, the court left out. */
export const THE_TEMPLE = {
	quote: 'And there was given me a reed like unto a rod: and the angel stood, saying, Rise, and measure the temple of God, and the altar, and them that worship therein.',
	refs: 'Revelation 11:1',
	lede: 'A temple is named, and in the New Testament the word has only three possible referents. Which one is meant settles what the measuring is.',
	candidates: [
		{
			term: 'The temple in heaven',
			meaning: 'Real, and present throughout the book - but it is not the thing under assessment here. A sanctuary God built needs no measuring.',
			refs: 'Revelation 11:19'
		},
		{
			term: 'The body of the believer',
			meaning: 'Know ye not that your body is the temple of the Holy Ghost? True, and included in the third sense rather than standing apart from it.',
			refs: '1 Corinthians 6:19'
		},
		{
			term: 'The church',
			meaning: 'Builded together for an habitation of God through the Spirit - a temple not made with hands, every believer a stone in it. This is the one being measured.',
			refs: 'Ephesians 2:21-22'
		}
	],
	reading: [
		'To measure is to assess. Stand a child against the wall and run a rule over his head and you are not decorating him, you are forming a judgment about him. Set him a paper and give him seven out of ten and you have placed a value. Measuring is examination, and the examination of the church is the judgment of the kingdom of Christ.',
		'So the measuring in Revelation 11 is the same work as the opening of the seals and the sealing of the hundred and forty-four thousand. One period, described three ways. That is the window the witnesses prophesy in.',
		'The altar is measured too, and the altar is the place of prayer - where fire is taken for the incense that goes up with the prayers of the saints, and where the souls of the slain are seen lying. So it is not only a people that is assessed but their communion with God. There are many who carry the name and have little connection behind it, and the altar is where that shows.'
	],
	court: {
		quote: 'But the court which is without the temple leave out, and measure it not; for it is given unto the Gentiles.',
		refs: 'Revelation 11:2',
		note:
			'There could be no plainer statement of whose judgment this is. The outer court - the part of the precinct where the Gentiles were allowed - is left out by command. God is not examining the nations at this point. He is examining his own kingdom. Judgment begins at the house of God, and this is that house.'
	}
};

/** Who is really on trial, and the motive that follows from it. */
export const THE_GOVERNMENT = {
	lede: 'Almost everything turns on getting this right, because the common version of the judgment puts the wrong party in the dock.',
	pair: [
		{
			who: 'The common emphasis',
			term: 'Your salvation is in jeopardy',
			meaning: 'Your name comes up, your record is read, and you had better be striving. It makes the judgment a threat hanging over the believer, and it makes the striving a work done out of fear for oneself. That is an unworthy motive, and it produces exactly the religion it deserves.'
		},
		{
			who: 'What the chapter is doing',
			term: 'God\'s government is on trial',
			meaning: 'The question before the universe is whether Christ living inside a people produces the best kind of kingdom. It is not what you can do; it is what Jesus can do through you. The accused is the government of God, and the evidence is his people.'
		}
	],
	reading: [
		'Every other government in the universe runs the same way: a set of rules outside a man, and force enough to hold him to them. Much of Christianity runs that way too. People will say amen to Christ our righteousness and then go about establishing righteousness by conformity to a list - human effort, propped up with divine help, aimed at a standard.',
		'God\'s system is not that. It is Christ in you, the hope of glory - righteousness from the inside, because the Lawgiver himself is living in the man. The 144,000 are the demonstration that it works: the best people who have ever lived on this planet, produced by that principle and no other.',
		'Change the defendant and the motive changes with it. The judgment stops being a threat and becomes a work worth doing. I am not labouring to secure myself - that was settled at the cross. I am labouring because I want my Father\'s government vindicated before the universe.'
	],
	refs: 'Colossians 1:27; Revelation 11:1'
};

/** Revelation 11:3 - power given, and what sackcloth says. */
export const THE_COMMISSION = {
	quote: 'And I will give power unto my two witnesses, and they shall prophesy a thousand two hundred and threescore days, clothed in sackcloth.',
	refs: 'Revelation 11:3',
	reading: [
		'I will give power. There are moments in history when God steps into human affairs and the course of the world turns on it - the flood, the exodus, the coming of John the Baptist, Pentecost. Each time, the same thing: a people, a message, and power that was not theirs.',
		'This is another of them, and the last. Not the Reformation - great as it was, it does not have this shape. What is promised here stands with Pentecost and the exodus: the same message, preached by the same people who could get no hearing the week before, and suddenly men are weeping and nobody can say what was said that did it.',
		'Sackcloth fixes the time. In the Old Testament sackcloth is mourning - the dress of grief and distress. Whoever these witnesses are, they do their work in a season of affliction, which places the ministry inside the mark of the beast crisis and not anywhere more comfortable.'
	],
	keys: [
		{
			term: 'They shall prophesy',
			meaning: 'The same verb the commission used. What was ordered in chapter 10 is carried out in chapter 11.',
			refs: 'Revelation 10:11; 11:3'
		},
		{
			term: 'Clothed in sackcloth',
			meaning: 'Mourning, not triumph. The witness goes out under persecution - the same period in which the robes are washed and made white.',
			refs: 'Revelation 7:14'
		},
		{
			term: 'Power given, not possessed',
			meaning: 'The emphasis is on the giving. Nothing in the ministry is the achievement of the people through whom it runs.',
			refs: 'Zechariah 4:6'
		}
	]
};

/** Revelation 11:4 - what they are not. */
export const NOT_TWO_BOOKS = {
	quote: 'These are the two olive trees, and the two candlesticks standing before the God of the earth.',
	refs: 'Revelation 11:4',
	lede: 'The verse is a quotation. Zechariah saw the same two olive trees, and what the angel told him there rules out most of what is said about them here.',
	zechariah: {
		quote: 'Then said he, These are the two anointed ones, that stand by the Lord of the whole earth.',
		refs: 'Zechariah 4:14',
		note:
			'The setting is the rebuilding after Babylon, under great opposition, with Zerubbabel and Joshua the high priest at the head of the work. The vision was given to teach them one thing: not by might, nor by power, but by my Spirit, saith the Lord of hosts. It was not a prophecy of a distant future - it was an explanation of how the work in front of them would be done.'
	},
	rejected: [
		{
			claim: 'They are the Old and New Testaments.',
			fails:
				'Then they were the two Testaments in Zechariah\'s day as well, because the two olive trees are already standing there. At that point there was no New Testament, and the Old was not yet closed - Zechariah was being written, and Malachi had not been written at all. Something that does not yet exist cannot be standing before the Lord of the whole earth.'
		},
		{
			claim: 'They are two literal men who will come.',
			fails:
				'Revelation does not work that way. It names individuals to mean something else, and a literal reading has to literalise everything that follows - the fire out of the mouth, the bodies in the street, the three days and a half, the ascent in a cloud while enemies watch. Men who had never died would also have to die first.'
		},
		{
			claim: 'They are two particular church members, marked out by some gift.',
			fails:
				'This is said, and said seriously. It mistakes a riddle for a roster. Nothing in the passage is pointing at a congregation; the pointers it does give run to the Old Testament, which is where the answer is.'
		}
	],
	note:
		'What the olive trees do is the thing to hold on to. They pour golden oil into the candlestick and the lamp burns because of it. They are a source of supply - power for the lamp, not the lamp itself.'
};

/** Revelation 11:5-6 - the two men the description points to. */
export const TWO_PROPHETS = {
	quote: 'These have power to shut heaven, that it rain not in the days of their prophecy: and have power over waters to turn them to blood, and to smite the earth with all plagues, as often as they will.',
	refs: 'Revelation 11:6',
	lede: 'God writes in riddles, and the delight of them is in the design. Here the clues are not subtle. Two prophets are being named without being named.',
	pair: [
		{
			who: 'Elijah',
			term: 'Fire, and a shut heaven',
			meaning: 'Fire proceeding out of the mouth and devouring enemies; heaven shut so that it does not rain in the days of their prophecy. Fire came down at Elijah\'s word, twice, and the heavens were shut at his word for three years and six months. Nobody else in scripture fits.',
			refs: '1 Kings 17:1; 2 Kings 1:10-12; James 5:17'
		},
		{
			who: 'Moses',
			term: 'Water to blood, and plagues',
			meaning: 'Power over waters to turn them to blood, and to smite the earth with all plagues as often as they will. One man did that, and the whole nation remembered him for it. Nobody else fits either.',
			refs: 'Exodus 7:19-20'
		}
	],
	malachi: {
		quote: 'Remember ye the law of Moses my servant ... Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the Lord.',
		refs: 'Malachi 4:4-5',
		note:
			'The same two names, set together, and set at the end of time. The chapter opens with a day that burns as an oven and the proud as stubble, and in the middle of that it says: remember Moses, and I will send Elijah. Coincidence has to work hard to explain two prophets pointed at in Revelation 11 and two prophets named in Malachi 4.'
	},
	spirit: {
		lede: 'But sending Elijah has already been interpreted for us, and not by a commentator.',
		points: [
			'Christ said of John the Baptist: if ye will receive it, this is Elias, which was for to come. John was not Elijah. The angel had told his father what he would be - he shall go before him in the spirit and power of Elias.',
			'So when God promises to send Elijah, he does not mean the man. He means the spirit and the power that rested on the man, coming again on someone else. And if that is how Elijah comes, that is how Moses comes.',
			'Which turns the question into a better one. Not who are these two men, but what spirit stood behind each of them? Ask that, and the answer is not hard. Moses is remembered for the law - the word, the book, a whole religion built on did not Moses say. Elijah left no book and, so far as the record goes, no sermon and no prophecy; what he left was power. One is the word of God. The other is the Spirit of God.'
		],
		refs: 'Matthew 11:13-14; Luke 1:17'
	}
};

/** The identification itself. */
export const WORD_AND_SPIRIT = {
	lede: 'Christ named the things that testify of him, and he named two.',
	witnesses: [
		{
			quote: 'Search the scriptures; for in them ye think ye have eternal life: and they are they which testify of me.',
			refs: 'John 5:39'
		},
		{
			quote: 'But when the Comforter is come ... even the Spirit of truth, which proceedeth from the Father, he shall testify of me.',
			refs: 'John 15:26'
		}
	],
	reading: [
		'Testify is the word. These are the two that bear witness of Christ, and apart from them there is only one other witness he ever spoke of - ye shall be witnesses unto me. But people are not a third witness standing beside the other two. People are the channel the other two work through. The scriptures do not hold meetings; the Spirit does not preach without a voice.',
		'So the two anointed ones standing before the Lord of the whole earth are the word of God and the Spirit of God, and they have been standing there since the beginning - through Zechariah\'s builders, through Pentecost, through every work God has ever done. Two witnesses, one channel, and the channel is a people.',
		'It is the parable of the virgins in another form. The lamp is the word and the oil is the Spirit, and a lamp without oil lights nothing. Here the olive trees supply the candlestick directly - which is what I will give power means. Not better preaching. The word carried with the power of the Spirit behind it.'
	],
	note:
		'And it stays the Spirit\'s work and the word\'s work, not the people\'s. That is precisely why God names the witnesses as he does, rather than naming the company he works through. The witnesses prophesy; the 144,000 are where they prophesy from.',
	refs: 'Acts 1:8; Matthew 25:1-13'
};

/** The difficulty, stated as the study states it. */
export const THE_PROBLEM = {
	lede: 'This is the hardest thing on the page, and it is not going to be smoothed over. It is the strongest reason anyone has for rejecting the reading above.',
	statement: [
		'The 1,260 days - forty-two months, a time and times and the dividing of time - appear repeatedly in prophecy, and in several of those places they plainly fit a long historical period rather than three and a half literal years. Daniel 7 is hard to read any other way. The woman fed in the wilderness in Revelation 12 is hard to read any other way.',
		'This study takes the 1,260 days of Revelation 11:3 as a literal future period, because everything around them is end-time: a book opened at the time of the end, a temple measured in the judgment, a commission to prophesy again, a crisis of the mark. Those two readings of the same number sit uncomfortably together, and that is the problem.',
		'The honest position is that there is no complete answer yet. The alternative reading avoids this particular difficulty, but it has to break the narrative in the middle of a verse and jump back fifteen centuries for no stated reason, and it leaves the rest of the chapter misfitted. Both paths have a cost. This one is the cost of this path, and it is stated here so nobody meets it later and feels it was hidden.'
	],
	threads: [
		{
			term: 'Elijah\'s three and a half years',
			meaning: 'The heavens were shut for three years and six months in the days of his prophecy - the same span, attached to the very prophet the chapter is pointing at.',
			refs: '1 Kings 18:1; James 5:17'
		},
		{
			term: 'The ministry of Christ',
			meaning: 'Three and a half years from baptism to the cross, ending in a death and a resurrection. The witnesses prophesy, are killed, and rise.',
			refs: 'Revelation 11:7-11'
		},
		{
			term: 'More than one application',
			meaning: 'A prophetic period may be fulfilled more than once, in more than one measure. It is a reasonable line to follow; it is not yet a finished answer.'
		}
	]
};

/** Revelation 11:7 - what finishing the testimony means. */
export const FINISHED = {
	quote: 'And when they shall have finished their testimony, the beast that ascendeth out of the bottomless pit shall make war against them, and shall overcome them, and kill them.',
	refs: 'Revelation 11:7',
	probation: {
		lede: 'Their testimony finishes at the close of probation - and the close of probation is not what it is usually pictured to be.',
		points: [
			'It is not God losing patience and throwing a switch. God does not shut the door; people shut it. The witness goes out with power, and the more it goes out the more sharply humanity divides.',
			'One class hardens until the name of God is an offence to them. The other responds, and responds fast - nobody comes in half-hearted when it costs that much, so converts are made and matured in weeks rather than years.',
			'It ends when there is nobody left to speak to. Every community reached, every heart decided, no entrance anywhere for the Spirit of God. That is the close of probation: not a verdict announced from heaven, but the exhausting of the last possibility on earth.'
		]
	},
	killing: {
		lede: 'And then the witnesses are killed - which is not the killing of the saints.',
		points: [
			'Read the sentence as it stands. The beast makes war against them, overcomes them, and kills them. Them is the two witnesses, and the two witnesses are the word of God and the Spirit of God.',
			'To kill, in this figure, is to render powerless. The word of God comes to the place where it cannot win one more soul; the Spirit of God can make no further impression on any heart alive. Their office was to save men, and when not one more man can be saved they are, in that sense, dead.',
			'The company they worked through is not dead. The 144,000 are still standing - which is the whole point of them. What has died is the possibility of conversion, and the world will not have long to enjoy it.'
		]
	}
};

/** The beast from the bottomless pit. */
export const THE_BEAST = {
	quote: 'The beast that thou sawest was, and is not; and shall ascend out of the bottomless pit.',
	refs: 'Revelation 17:8',
	lede: 'The same beast that rose from the sea, described a third way, and the difference is the whole point.',
	pit: [
		{
			term: 'Not a place',
			meaning: 'Satan is bound a thousand years and cast into the bottomless pit - not into a desert, not into the Arctic. Revelation uses physical descriptions for spiritual conditions, and this is one of them.',
			refs: 'Revelation 20:1-3'
		},
		{
			term: 'A condition of hopelessness',
			meaning: 'Fall into a pit with no bottom and you never come out. That is what the figure says: the ultimate in darkness, with nothing to look forward to. It is where Satan spends the thousand years, contemplating what he has done.',
			refs: 'Revelation 20:3'
		},
		{
			term: 'Where the world is, after probation',
			meaning: 'The key of the pit is given during the trumpets - after mercy ends - and smoke rises out of it and darkens the sun. The world itself has become that condition, and that is when a beast can ascend out of it.',
			refs: 'Revelation 9:1-2'
		},
		{
			term: 'A kingdom with no restraint',
			meaning: 'The beast has been in the world for ages, and the Spirit of God restrained it even while it did its worst. When the Spirit is gone there is nothing left holding it. What comes up is godless in a way nothing before it has been.',
			refs: 'Revelation 11:7'
		}
	],
	why: {
		lede: 'Why would a secular power make war on Christians at all? The reason is simple enough.',
		note:
			'Christians are ordinarily the most law-abiding people in a state. They pay the tax they dislike and wear the helmet that itches. But a point comes where the thing commanded cuts against the law of God, and the answer is no - and then it is not only the refusal that offends. It is that the refusal is public, and argued, and persuades others to refuse. No government tolerates citizens organising conscience against it. That is what the war is about.'
	}
};

/** The beast is not the woman. */
export const NOT_THE_WOMAN = {
	lede: 'This is where the study parts company with the scenario most of its readers were raised on.',
	reading: [
		'The expected ending is a religious power compelling worship, with a day as the point at issue, and the final enemy a church. The chapter here describes something else: a power out of the bottomless pit making war on the word of God and the Spirit of God.',
		'Revelation 17 settles the relation between the two. A woman rides the beast - an alliance, and a long one, and her false teaching has made the nations drunk. But the ride ends. The ten horns upon the beast hate the whore, and make her desolate and naked, and eat her flesh, and burn her with fire.',
		'A system does not destroy itself. If the beast destroys the woman, the beast is not the woman - and a power that turns on false religion and on the people of God alike is not defending religion. It is against it.',
		'The practical lesson is to hold expectations loosely. We are tested by what we did not see coming; a crisis anticipated in every detail would test nobody. Whatever everyone has been taught to watch for, it is safe to assume there are surprises in store.'
	],
	refs: 'Revelation 17:3, 16; 13:1'
};

/** Revelation 11:8 - one city, three names. */
export const THE_CITY = {
	quote: 'And their dead bodies shall lie in the street of the great city, which spiritually is called Sodom and Egypt, where also our Lord was crucified.',
	refs: 'Revelation 11:8',
	lede: 'Spiritually is the word that tells you how to read it. This is not an address. It is three names for one condition of the world at the moment mercy ends.',
	names: [
		{
			term: 'Sodom',
			meaning: 'Ezekiel gives the anatomy of it: pride, fulness of bread, abundance of idleness, no hand held out to the poor and needy - and out of that ease, abomination. Not a people struggling against sin, but a people who had made a public cause of it.',
			refs: 'Ezekiel 16:49-50'
		},
		{
			term: 'Egypt',
			meaning: 'Who is the Lord, that I should obey his voice? I know not the Lord. Egypt in one sentence: not ignorance of God but open defiance of his authority, stated to his face.',
			refs: 'Exodus 5:2'
		},
		{
			term: 'Where also our Lord was crucified',
			meaning: 'Jerusalem - but Jerusalem at one particular hour, when a whole city cried crucify him and was told, your house is left unto you desolate. A place the Spirit of God has departed from.',
			refs: 'Matthew 23:38; 27:22'
		}
	],
	reading: [
		'Three names, three conditions, one world: a society given over to brazen immorality, in open defiance of God, with the Spirit withdrawn. That is the street the witnesses lie in.',
		'And the distinction the chapter is drawing has to be kept. The men of Sodom were not sinners struggling to overcome - they were defiant, and had made their defiance the public law. That is what is being described. It is not a description of anyone wrestling with their own life, and no study of this verse earns the right to treat it as one. Those who are fighting a battle deserve prayer and company, not condemnation.',
		'The hatred of the word is the signal to watch. Not persecution of a denomination - contempt for the book itself, and for anyone who quotes it, growing until quoting it is the offence.'
	]
};

/** Where the ministry sits on the timeline. */
export const PLACEMENT = {
	lede: 'All of this belongs in one window, and the window is not between the sixth trumpet and the seventh, where the text happens to stand.',
	items: [
		{
			term: 'The same period, four descriptions',
			meaning: 'The temple measured, the seals opened, the 144,000 sealed, the mark of the beast crisis - one stretch of time, told from four sides. The ministry of the two witnesses runs through it.',
			refs: 'Revelation 6 - 7; 11:1-3'
		},
		{
			term: 'Before the trumpets, not inside them',
			meaning: 'The trumpets are the plagues. Nothing here can happen inside them: a book of invitation is open, a commission is given, sackcloth calls for repentance. All of that belongs to the time of mercy, which closes before the first trumpet sounds.',
			refs: 'Revelation 10:11; 11:3'
		},
		{
			term: 'Now',
			meaning: 'The book is being opened. The temple is being measured. The witnesses are being prepared - not yet in the power the chapter describes, but the message is here and waiting on the thing that will carry it to the whole planet.',
			refs: 'Revelation 18:1'
		}
	]
};

/** What the study has not reached yet. */
export const WHAT_REMAINS = {
	lede: 'The chapter does not end at verse 8, and the rest of it is the next study rather than this one.',
	points: [
		'Three days and a half, with the bodies left unburied while the world looks on and makes merry and sends gifts to one another - a short, strange interval after the witness has been silenced.',
		'The Spirit of life from God entering into them, and great fear falling on those who watched; and then the ascent in a cloud, with their enemies beholding it.',
		'The earthquake, the tenth part of the city fallen, the remnant affrighted and giving glory to the God of heaven - and then, immediately, the seventh angel and the kingdoms of this world become the kingdoms of our Lord.'
	],
	refs: 'Revelation 11:9-15'
};

/** The closing verdict. */
export const VERDICT = {
	lede: 'The two witnesses are the word of God and the Spirit of God, given power again at the end, prophesying through a people in the hardest season the church has known.',
	points: [
		'They are not two men, because Revelation does not work that way and the pointers run to Moses and Elijah precisely so that we will ask what spirit stood behind those two. They are not the two Testaments, because the two olive trees were already standing before the Lord of the whole earth when neither Testament was finished.',
		'Their work is the work that comes out of the opened little book: a message out of Daniel, carried to many peoples and nations and tongues and kings, while the temple is measured and the kingdom of Christ is examined before the universe.',
		'And the examination is not a threat hanging over the believer. The question before the watching universe is whether Christ living in a people produces the kingdom he said it would. The answer is to be given in us, which is a reason to work that fear could never supply.'
	]
};
