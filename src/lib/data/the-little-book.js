// The little book — Revelation 10, and the chapter the seventh trumpet waits on.
//
// The seven trumpets run one to six without a pause. Then, where the seventh
// should sound, the narrative stops and gives a chapter and a half to a mighty
// angel, an open book, a sweet and bitter eating, a temple measured and two
// witnesses in sackcloth. The study reads that interruption as deliberate: the
// seventh trumpet is the finishing of the mystery, and before God finishes it
// he turns back and shows what has to happen first.
//
// Everything on this page hangs on two identifications. The little book is the
// book Daniel was told to shut up and seal, because the angel of Revelation 10
// mirrors the angel of Daniel 12 line for line. And John, eating it, is not
// John — he is the company at the end of time who get their message out of that
// book and are told to prophesy again.
//
// The page is built from this file. Each exported block is one movement of the
// study, in the order a reader meets it.

export const TITLE = 'The Little Book';
export const SUBTITLE =
	'Where the seventh trumpet should sound, God stops the story. He does it to show us the one thing that has to happen before the mystery of God is finished - a sealed book opened, and a message carried to the whole earth.';

/** The gap in the trumpets, and why the chapter is sitting in it. */
export const THE_BREAK = {
	lede: 'Revelation 8 and 9 give the trumpets in order, one to six, with nothing between them. Then the sequence breaks. Chapter 10 and most of chapter 11 stand where the seventh trumpet belongs, and the seventh trumpet sounds only after them.',
	steps: [
		{ era: '1st', title: 'Trumpet', note: 'Revelation 8:7.' },
		{ era: '2nd', title: 'Trumpet', note: 'Revelation 8:8-9.' },
		{ era: '3rd', title: 'Trumpet', note: 'Revelation 8:10-11.' },
		{ era: '4th', title: 'Trumpet', note: 'Revelation 8:12, and then the angel announcing three woes to come.' },
		{ era: '5th', title: 'Trumpet · first woe', note: 'Revelation 9:1-11. One woe is past.' },
		{ era: '6th', title: 'Trumpet · second woe', note: 'Revelation 9:13-21. The horsemen, and the third part of men slain.' },
		{
			era: 'Break',
			title: 'The little book, the temple, the two witnesses',
			note: 'Revelation 10:1 - 11:13. An angel in a time of mercy, a book opened, a commission to prophesy again.',
			here: 'The chapter stands here'
		},
		{ era: '7th', title: 'Trumpet · third woe', note: 'Revelation 11:15. The kingdoms of this world become the kingdoms of our Lord.' }
	],
	reading: [
		'The question is not whether the break is there. Anyone reading the chapters straight through meets it. The question is what the break means, and there are only two answers available. Either the little book and the two witnesses belong in time where they stand in the text - somewhere between the sixth trumpet and the seventh - or they belong somewhere else, and God has placed the record of them here for a reason.',
		'The obviouse choice here is the second option. The trumpets are not past history; they are the seven last plagues, told from the side of apostate Christendom. Nothing in Revelation 10 and 11 can be happening in the middle of the plagues: an angel stands with a book of invitation open in his hand, and a man is told he must prophesy again before many peoples and nations and tongues and kings. That is mercy, and mercy is over before the first plague falls.',
		'So the record is out of its chronological place, and placed where it is on purpose. The reason is given in the chapter itself. In the days of the voice of the seventh angel the mystery of God is to be finished - and before the greatest event of the ages, God stops the clock and shows what leads up to it.'
	],
	pivot:
		'Read it that way and the break stops being a problem to be explained away. It is a flashback, and it is the answer to the question the reader is about to need: what brought the world to this?'
};

/** Rev 11:14 - the word that says there is no gap. */
export const QUICKLY = {
	quote: 'The second woe is past; and, behold, the third woe cometh quickly.',
	refs: 'Revelation 11:14',
	notes: [
		'The last three trumpets are not merely trumpets. An angel flies through heaven announcing woe, woe, woe to the inhabiters of the earth by reason of the three trumpets still to sound. So the fifth trumpet is the first woe, the sixth is the second, and the seventh is the third.',
		'That is what makes one word decisive. At the end of the sixth trumpet the record says one woe is past and two more are coming. Then, after a chapter and a half of other material, it says the second woe is past and the third comes quickly.',
		'Ask what quickly is doing there. Nothing would have been lost without it - the reader already knows the third woe follows the second. God puts it in to be read, and what it says is that nothing stands between the sixth trumpet and the seventh. Score the second goal, say the third is coming quickly, and no one expects half an hour of play in between.'
	],
	conclusion:
		'If no time passes between the second woe and the third, then the ministry of the two witnesses - 1,260 days of prophesying in sackcloth, three days and a half of death, and a resurrection - cannot be fitted into the space between them. It does not belong at that spot, and the word quickly is the clue that says so.'
};

/** Why the material cannot be a woe, or sit among them. */
export const NOT_A_WOE = [
	{
		term: 'The woes are disasters',
		meaning: 'The woes are announced as calamity on the inhabiters of the earth, and the sixth closes with the rest of men who were not killed by these plagues refusing to repent. The chapter that follows is not a calamity. It is an open book, a sweet message, and a commission.',
		refs: 'Revelation 8:13; 9:20-21'
	},
	{
		term: 'It is a time of mercy',
		meaning: 'John is told he must prophesy again before many peoples and nations and tongues and kings. A world still being preached to is a world still under probation, and the plagues fall after probation closes.',
		refs: 'Revelation 10:11'
	},
	{
		term: 'The witnesses work before the wrath',
		meaning: 'Two witnesses prophesy 1,260 days clothed in sackcloth. Sackcloth is a call to repentance. There is no repentance to call for in the time of the seven last plagues, and no 1,260 days left in which to call for it.',
		refs: 'Revelation 11:3'
	},
	{
		term: 'The book is opened, not sealed',
		meaning: 'The whole point of the angel is that what was shut is now open and there is to be delay no longer. That is the beginning of a work, not an episode in the middle of its judgments.',
		refs: 'Revelation 10:2, 6'
	}
];

/** The same device, used earlier in the book, where it is easier to see. */
export const FLASHBACK = {
	lede: 'Revelation does this more than once. The reader meets a crisis, and the narrative turns back to show how the people in it were prepared.',
	cases: [
		{
			term: 'The sealing of the 144,000',
			meaning: 'Chapter 7 stands after the sixth seal, and the sealing in it has to happen before the sixth seal - the winds are still being held when it is done. Christ dates it for us: immediately after the tribulation of those days shall the sun be darkened. The tribulation comes first, the darkened sun after, and the sealed company comes out of the tribulation. So chapter 7 is set where the question about standing is asked, not where the sealing happens.',
			refs: 'Revelation 7:1-4; Matthew 24:29'
		},
		{
			term: 'The little book and the witnesses',
			meaning: 'Chapter 10 stands before the seventh trumpet, and what it describes has to happen long before any trumpet sounds. It is set where it is because the seventh trumpet finishes the mystery, and this is what finishes it.',
			refs: 'Revelation 10:7'
		}
	],
	note:
		'It is a literary device, and a deliberate one. Revelation was not written for a casual reader - Christ said he spoke in parables so that seeing they might not see. The book brings each thing in at the moment the mind needs it, not at the moment the clock would file it.'
};

/** The mystery the seventh trumpet finishes. */
export const THE_MYSTERY = {
	quote: 'But in the days of the voice of the seventh angel, when he shall begin to sound, the mystery of God should be finished, as he hath declared to his servants the prophets.',
	refs: 'Revelation 10:7',
	lede: 'Everything in the chapter is weighed against this one sentence. Unless the mystery is understood, the reason for the interruption cannot be felt.',
	witnesses: [
		{
			quote: 'Having made known unto us the mystery of his will, according to his good pleasure which he hath purposed in himself: that in the dispensation of the fulness of times he might gather together in one all things in Christ, both which are in heaven, and which are on earth; even in him.',
			refs: 'Ephesians 1:9-10'
		},
		{
			quote: 'To the intent that now unto the principalities and powers in heavenly places might be known by the church the manifold wisdom of God.',
			refs: 'Ephesians 3:10'
		}
	],
	reading: [
		'The mystery has more than one expression in Paul. It is Christ in you, the hope of glory. It is the preaching of the gospel among the Gentiles. But the fullest statement of it is the gathering together in one of all things in Christ, in heaven and on earth. That is larger than the saving of humanity. It is the reconciling of a universe.',
		'Christ in you is not a different mystery; it is one step inside this one. The salvation of the human race is the first of God\'s two plans, and most of Christendom knows only that one. The second is the restoration of the whole universe - every charge against God\'s character answered, every question in every unfallen mind settled, the rebellion closed.',
		'And the agency through which it is settled is named: by the church, to the principalities and powers in heavenly places, the manifold wisdom of God. The many-sided wisdom of God is to be displayed, finally and conclusively, through his people.'
	],
	kingdom: {
		quote: 'The kingdoms of this world are become the kingdoms of our Lord, and of his Christ; and he shall reign for ever and ever.',
		refs: 'Revelation 11:15',
		note: 'Christ has reigned in a sense since the pentecost - Revelation 12 has the voice in heaven saying now is come salvation and strength and the kingdom of our God, when the dragon was cast out. That was the beginning. This is the end of it. The nations are not yet under the dominion of Christ; when the seventh angel sounds, they are.'
	}
};

/** Revelation 10, point by point. */
export const THE_SCENE = {
	quote: 'And I saw another mighty angel come down from heaven, clothed with a cloud: and a rainbow was upon his head, and his face was as it were the sun, and his feet as pillars of fire: and he had in his hand a little book open.',
	refs: 'Revelation 10:1-2',
	marks: [
		{
			term: 'Clothed with a cloud',
			meaning: 'The dress of one who comes from the presence of God, and the dress of Christ coming in the clouds of heaven.',
			refs: 'Revelation 10:1'
		},
		{
			term: 'A rainbow upon his head',
			meaning: 'The sign of the covenant, and the bow that is round about the throne itself. Mercy is on the head of the angel who brings this book.',
			refs: 'Revelation 4:3; Genesis 9:13'
		},
		{
			term: 'A little book open',
			meaning: 'Not simply that he has a book - that it is open is stated. John is made to notice it and record it, because what it was before is the whole point.',
			refs: 'Revelation 10:2'
		},
		{
			term: 'One foot on the sea, one on the earth',
			meaning: 'A man does not stand like that by accident, and nothing in a prophecy is accidental. The stance says the message is for the whole planet - not the sea only, not the land only.',
			refs: 'Revelation 10:2'
		},
		{
			term: 'A hand lifted to heaven, and an oath',
			meaning: 'He swears by him that liveth for ever and ever, who created heaven and earth and sea. The oath is the mark that ties this angel to another one.',
			refs: 'Revelation 10:5-6'
		},
		{
			term: 'Time no longer',
			meaning: 'The content of the oath. Not that prophetic time has run out, but that the waiting is over - there should be delay no longer.',
			refs: 'Revelation 10:6'
		},
		{
			term: 'Seven thunders, sealed',
			meaning: 'He cries as a lion roars, seven thunders answer, and John is stopped from writing what they said.',
			refs: 'Revelation 10:3-4'
		},
		{
			term: 'Thou must prophesy again',
			meaning: 'The end of the matter, and the consequence of the eating: a commission to prophesy before many peoples and nations and tongues and kings.',
			refs: 'Revelation 10:11'
		}
	]
};

/** Daniel 12 and Revelation 10, set side by side. */
export const WHICH_BOOK = {
	lede: 'There is no need to guess which book the angel is holding. The scene is built out of an older one, and built so plainly that the two can be laid line against line.',
	daniel: {
		quote: 'But thou, O Daniel, shut up the words, and seal the book, even to the time of the end: many shall run to and fro, and knowledge shall be increased.',
		refs: 'Daniel 12:4'
	},
	second: {
		quote: 'And he said, Go thy way, Daniel: for the words are closed up and sealed till the time of the end.',
		refs: 'Daniel 12:9'
	},
	pairs: [
		{ daniel: 'Shut up the words, and seal the book.', revelation: 'He had in his hand a little book open.' },
		{ daniel: 'Even to the time of the end.', revelation: 'That there should be time no longer.' },
		{ daniel: 'The man clothed in linen, upon the waters of the river.', revelation: 'The angel stood upon the sea and upon the earth.' },
		{ daniel: 'He held up his right hand and his left hand unto heaven.', revelation: 'He lifted up his hand to heaven.' },
		{ daniel: 'And sware by him that liveth for ever.', revelation: 'And sware by him that liveth for ever and ever.' },
		{ daniel: 'The words are closed up and sealed.', revelation: 'Thou must prophesy again before many peoples and nations.' }
	],
	reading: [
		'Two angels, one oath, one posture, one subject. The first seals a book and names a date it may be opened. The second stands with a book open and swears the waiting is finished. One is the question and the other is the answer; one is the sealing and the other is the unfolding.',
		'So the little book of Revelation 10 is the book of Daniel. Nothing else in scripture was shut up by command and given a time to be opened, and nothing else has an angel swearing the same oath over it.'
	],
	note:
		'This is the plainest thing on the page, and it is strange how it is missed. There are people who have studied Daniel carefully and still hold that the book belongs wholly to the past and has no bearing on Revelation. The two chapters were written to be read together.'
};

/** Why one angel stands on water and the other on water and land. */
export const SEA_AND_EARTH = {
	lede: 'The one difference between the two scenes is as deliberate as the likenesses.',
	pair: [
		{
			who: 'Daniel 12',
			term: 'Upon the waters of the river',
			meaning: 'When Daniel received the vision, the world of the prophecy was the old world - the Middle East, Europe, North Africa. The four kingdoms that rule the earth in his book do not include the Americas, because in the biblical story they were not yet there. The message was given over water alone, and it was sealed in a narrow quarter of the earth.',
			refs: 'Daniel 12:6-7'
		},
		{
			who: 'Revelation 10',
			term: 'Upon the sea and upon the earth',
			meaning: 'By the time the book is opened there is a beast coming up out of the earth as well as a beast out of the sea - a new-world power beside the old. So the angel plants one foot in each. What was locked in one quarter of the planet is to be opened to all of it.',
			refs: 'Revelation 10:2; 13:11'
		}
	],
	note:
		'The stance is a map. The waters are the peoples of the old world, the earth the ground that had no multitude on it when the sea-beast rose. An angel standing on both is an angel whose message has no borders left.'
};

/** The phrase most often misread. */
export const TIME_NO_LONGER = {
	quote: 'And sware by him that liveth for ever and ever ... that there should be time no longer.',
	refs: 'Revelation 10:6',
	reading: [
		'Read alone, the words sound like the end of the world - time itself finished, or prophetic time finished, no more dates to be reckoned. Read against Daniel 12 they say something else entirely, and something that fits the oath they are part of.',
		'Daniel was told to wait: the words are closed up and sealed till the time of the end. The angel of Revelation 10 answers that sentence. The waiting God imposed is over; we have come to the time of the end; there is to be delay no longer. Several translations render it exactly so - there should be delay no longer.',
		'That is why the oath is sworn at all. An oath is not sworn to announce that clocks have stopped. It is sworn to guarantee that what was promised for a certain time has now arrived, and that the book may be opened.'
	]
};

/** The thunders, and the two sons of thunder. */
export const THUNDERS = {
	quote: 'And when he had cried, seven thunders uttered their voices. And ... I heard a voice from heaven saying unto me, Seal up those things which the seven thunders uttered, and write them not.',
	refs: 'Revelation 10:3-4',
	reading: [
		'John heard them and was stopped from writing them, which looks at first like a door closed for good. But thunder has a settled meaning in scripture: it is the sound of God speaking. The crowd that heard the Father answer his Son said that it thundered. So seven thunders are seven utterances of God, belonging to this moment and coming out of this book.',
		'And John himself is part of the sign. Christ gave him and his brother a name - the sons of thunder - and Christ did not hand out names for nothing. He called Herod a fox. He called Simon a stone. He called Nathanael an Israelite without guile. The names carry meaning, and this one is not a charge of bad temper.',
		'There were two sons of thunder, and their histories divide. James carried the message and was killed with the sword by Herod. John carried the message and was not killed - he outlived every one of them. At the end of time the company that carries the final message divides the same way: those who seal their witness with death, and those who are alive and remain.'
	],
	keys: [
		{
			term: 'Thunder',
			meaning: 'The voice of God, heard as sound by those who do not receive the words.',
			refs: 'John 12:28-29'
		},
		{
			term: 'The sons of thunder',
			meaning: 'James and John, named by Christ for the work their names describe: the carrying of God\'s message at the end.',
			refs: 'Mark 3:17'
		},
		{
			term: 'James',
			meaning: 'The first of the two to go. He carried the word and was slain for it.',
			refs: 'Acts 12:2'
		},
		{
			term: 'John',
			meaning: 'The one who did not die. He stands for the company that comes through - the sealed, who receive the message out of the little book and prophesy again.',
			refs: 'Revelation 10:11'
		}
	],
	note:
		'This is why the commission in verse 11 cannot be about the apostle personally. John never did prophesy again before many peoples and nations and kings. He is standing in the vision for a people, and the thunders they carry are the messages that come out of the opened book.'
};

/** The eating: sweet, then bitter. */
export const SWEET_AND_BITTER = {
	quote: 'And I took the little book out of the angel\'s hand, and ate it up; and it was in my mouth sweet as honey: and as soon as I had eaten it, my belly was bitter.',
	refs: 'Revelation 10:10',
	reading: [
		'To eat a book is to study it. To digest it is to understand what has been read. So the figure describes a people who take up the book of Daniel, find what they read exceedingly sweet, and then, as the understanding works itself out, find it bitter.',
		'It is worth saying what the figure does not do. It does not comment on where the thinking went wrong, because no one thinks with the mouth or with the stomach. It gives a sequence and nothing more: an experience sweet at the start, bitter when it had been taken in.',
		'And then, out of that bittersweet experience and not before it, comes the commission. Thou must prophesy again before many peoples, and nations, and tongues, and kings.'
	],
	fit: {
		lede: 'Which people on this planet studied Daniel, were made glad by what they found, and were made bitter by it?',
		points: [
			'Daniel 12 said that at the time of the end many should run to and fro and knowledge be increased - people going back and forth through the prophecies, with understanding growing as they went. Ask which movement in two thousand years made the prophecies of Daniel its great burden, and the answer that comes back is the Millerite movement. Ask which movement in that time made the sanctuary ministry of Christ its great burden, and the answer is the same.',
			'They went out with a date, preached it with enormous power, and were left standing in the morning with nothing. Sweet, and then bitter. There is no second candidate. If there is a better fit anywhere on earth, it has not been produced.',
			'The movement is easy to mock, and it is mocked. But the disciples looked exactly as foolish on the Sabbath after the crucifixion, hiding behind doors, having told everyone that this man was the King of Israel. John the Baptist preached the kingdom at hand with more power than any of them and died in a prison wondering whether he had been wrong at all. God has often let a half-grown understanding go out and do the work he wanted done.'
		],
		fruits: [
			{
				term: 'The pre-advent judgment',
				meaning: 'Misunderstood since, and made legalistic in the telling - but the concept itself came from nowhere else. No other body on earth was teaching that a judgment of the professed people of God precedes the coming of Christ, and it is end-time truth.'
			},
			{
				term: 'The end-time day of atonement',
				meaning: 'The sanctuary restored, and the ministry of Christ within it, read as the key to what Revelation is about. It is hard to believe that a movement with nothing of God in it stumbled on the two great truths needed for the end.'
			}
		]
	},
	objections: {
		lede: 'This is the part of the study that is still open, and it is set down here as it was raised - not as settled.',
		items: [
			{
				claim: 'Ezekiel had the same experience, and his bitterness was not a mistaken reckoning.',
				answer:
					'Ezekiel was given a roll to eat and it was sweet as honey in his mouth, and afterwards he went in bitterness, in the heat of his spirit - bitterness at a message refused by his own people. If that is the pattern, then John\'s bitterness is rejection and persecution, not disappointment. The honest answer is that type and antitype are never identical, and that this deserves a longer look than it has had. Rejection is certainly in the picture: chapter 11 has the witnesses prophesying in sackcloth and killed in the street for it.',
				refs: 'Ezekiel 2:8 - 3:3; 3:14'
			},
			{
				claim: 'Elijah is the same shape - triumph on Carmel, then collapse.',
				answer:
					'He won on the mountain and expected a nation to turn, and when it did not he sat under a juniper tree and asked to die. Sweet, then bitter, and bitter from rejection rather than from any error of his own. Another reason to hold the reading loosely at this point.',
				refs: '1 Kings 18 - 19'
			},
			{
				claim: 'Eighteen hundred and forty-four was nearly two centuries ago.',
				answer:
					'This is the strongest reservation, and it is raised here against the reading this page takes. If the sweet and bitter eating was 1844, the two witnesses should have followed it. We do not see two witnesses prophesying in sackcloth. So the question stands: was the little book ever properly opened? It is more likely that 1844 was the beginning of an opening that is still going on, and that the work these studies are part of belongs to the same unfolding.'
			}
		]
	}
};

/** What was actually sealed inside Daniel. */
export const WHAT_WAS_SEALED = {
	lede: 'If the book was shut up till the time of the end, it is fair to ask what in it was shut. Not all of it was dark.',
	items: [
		{
			term: 'Daniel 2 - the image',
			meaning: 'Nothing here was hidden. Four kingdoms, a divided iron, a stone that becomes a mountain. It reads plainly and it always has.',
			refs: 'Daniel 2:31-45'
		},
		{
			term: 'Daniel 7 - the judgment',
			meaning: 'Four beasts anyone can name, and then a judgment set, and a Son of man brought near to receive a kingdom. That the kingdom of Christ is itself examined before it is given - that was not understood, and there are few who understand it now. It is what Revelation is about.',
			refs: 'Daniel 7:9-14'
		},
		{
			term: 'Daniel 8 - the sanctuary',
			meaning: 'Unto two thousand and three hundred days, then shall the sanctuary be cleansed - better, restored. The sanctuary message was to be restored, and without the sanctuary ministry of Christ the judgment in Revelation cannot be read at all.',
			refs: 'Daniel 8:14'
		},
		{
			term: 'Daniel 11 - 12 - the last king',
			meaning: 'The king of the north and his overthrow, and then the command to shut up the words. The sealing is pronounced immediately after the prophecies most needed at the end.',
			refs: 'Daniel 11:40-45; 12:4'
		}
	],
	verdict:
		'So the content of the little book is not a curiosity. It is the sanctuary ministry of Jesus and the judgment of the two kingdoms - and those two things are precisely what Revelation was written to display.'
};

/** What the opened book produces. */
export const WHAT_FOLLOWS = {
	lede: 'The chapter does not end with an open book. It ends with a commission, and the commission runs straight on into the next chapter without a pause.',
	steps: [
		{
			term: 'Prophesy again',
			meaning: 'Before many peoples, and nations, and tongues, and kings. A message out of the opened book, carried to the whole earth - which is what the angel standing on sea and land was for.',
			refs: 'Revelation 10:11'
		},
		{
			term: 'Measure the temple',
			meaning: 'Rise, and measure the temple of God, and the altar, and them that worship therein. To measure is to assess: a child against the wall, a pupil against a paper. The temple is the church, so measuring it is the judgment of the kingdom of Christ - the same work as the opening of the seals and the sealing of the 144,000.',
			refs: 'Revelation 11:1'
		},
		{
			term: 'Leave out the court',
			meaning: 'The court without is not measured; it is given to the Gentiles. Not everything standing in the temple precinct is counted as the temple.',
			refs: 'Revelation 11:2'
		},
		{
			term: 'The two witnesses',
			meaning: 'I will give power unto my two witnesses, and they shall prophesy a thousand two hundred and threescore days, clothed in sackcloth. The power is given after the book is opened, not before.',
			refs: 'Revelation 11:3'
		}
	],
	witnesses: {
		lede: 'The witnesses are the next study, but since the question always comes with this chapter, here is the short answer.',
		points: [
			'They are not the Old and New Testaments. They appear in Zechariah as the two olive trees and the two candlesticks that stand before the God of the whole earth, and when Zechariah wrote there was no New Testament for them to be.',
			'They carry the marks of two men. Power to shut heaven and to call fire down is Elijah. Power to smite the earth with plagues and to turn waters to blood is Moses. And Malachi puts those two names together at the end of time - remember the law of Moses my servant, and I will send you Elijah the prophet before the great and dreadful day of the Lord.',
			'Neither is to come in person. When God promised Elijah, Luke explains the promise: John went before in the spirit and power of Elijah. So ask what spirit stood behind each man. Elijah left no sermon and no prophecy; what he left was power. Moses is the word - the law, the book, a whole religion built on "did not Moses say?". One witness is the power of the Spirit and the other the authority of the word, and they are the two Christ named as testifying of him: the scriptures testify of me, and when the Comforter is come, he shall testify of me.',
			'They prophesy through a people. The two witnesses are the work of the sealed company - but God names the witnesses as the word and the Spirit, and not the company, because the power is not theirs.'
		],
		refs: 'Zechariah 4:3, 11-14; Malachi 4:4-5; Luke 1:17; John 5:39; 15:26'
	}
};

/** Where the whole thing sits on the timeline of the book. */
export const TIMELINE = {
	lede: 'Daniel 7 sets the pattern Revelation works out. A judgment sits, and two things follow from it: the beast is given to the burning flame, and the Son of man receives an everlasting kingdom. Revelation takes that one scene and enlarges it into two histories.',
	tracks: [
		{
			who: 'Revelation 5 - 11',
			term: 'The judgment of the kingdom of Christ',
			meaning: 'The book of the seals is the evidence examined. The first four seals carry the church from the apostolic age down to the modern era; the fifth is where the judgment sits and where the sealing is done; the sixth is the day of wrath; the trumpets are the plagues as they fall on apostate Christendom. It ends with Christ receiving the kingdom.',
			refs: 'Revelation 11:15'
		},
		{
			who: 'Revelation 12 - 20',
			term: 'The judgment of the kingdom of the beast',
			meaning: 'The same ground, walked again from the other side. The dragon makes war on the saints through the same long centuries; the beast from the earth rises where the judgment begins; the mark of the beast crisis stands where the sealing stands; the harvest divides the race; the vials are the wrath. It ends with the beast in the lake of fire.',
			refs: 'Revelation 20:10'
		}
	],
	placement: [
		'The ministry of the two witnesses belongs where the judgment sits - the same window as the measuring of the temple, the opening of the seals, the sealing of the 144,000 and the mark of the beast crisis. All of it is one period, described four ways.',
		'That is the period we are standing in. The temple is being measured. The book is being opened. The witnesses are being empowered - not fully, not yet in the power the chapter describes, but the message is here and waiting on the thing that will make it burst out over the whole planet.'
	]
};

/** The closing verdict. */
export const VERDICT = {
	lede: 'The little book is the book of Daniel, and its opening is the key to the finishing of the mystery of God. That is the claim of the chapter, and it is why the chapter is standing where it has no chronological right to stand.',
	points: [
		'Revelation 10 is one of the most critical chapters in the study of prophecy, and perhaps in the Bible, because it names what has to happen before the seventh trumpet sounds. The mystery of God will not be finished without the message of this little book.',
		'The message is not new material. It is what was shut up in Daniel: the sanctuary ministry of Jesus, and the judgment of the two kingdoms. Until a reader sees that Revelation is about the judgment of two kingdoms, the book as a whole will not come clear - and without the whole, the parts cannot be placed.',
		'The eating was sweet and then bitter, and out of it came a commission to prophesy again before many peoples and nations and tongues and kings. The commission has not been discharged. That is our place, and that is our time.'
	]
};
