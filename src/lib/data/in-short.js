// "In short": the conclusion of each study in three plain sentences, shown at
// the top of its page by InShort.svelte. Keyed by route. A page with no entry
// shows nothing. Keep each line to one idea, with no argument and no references:
// those belong in the study below it.

/** @type {Record<string, string[]>} */
export const IN_SHORT = {
	'/faoundations': [
		'God rules by the free consent of His creatures, not by force.',
		'Satan fights with lies. He attacks God’s character, His government and His justice.',
		'Calvary answered the first charge. Revelation is about how the rest are settled.'
	],

	/* Overviews */
	'/the-bigger-picture': [
		'Daniel 7 is the pattern: two kingdoms grow side by side, and a court judges between them.',
		'Revelation takes that one scene and tells it in full.',
		'The beast’s kingdom is destroyed. Christ’s kingdom is given the earth forever.'
	],
	'/the-bigger-picture/daniel': [
		'God’s people lost their land, their king, their worship and their nation.',
		'Each of Daniel’s four visions shows one of those being restored.',
		'All four visions end at the same place: Christ’s kingdom, which lasts forever.'
	],
	'/the-bigger-picture/daniel/the-great-image': [
		'The metals are Babylon, Medo-Persia, Greece and Rome. The feet are the divided west that followed.',
		'Rome was divided but never replaced, so the feet are still standing.',
		'The stone is Christ with His people. It breaks the image and fills the earth.'
	],
	'/the-bigger-picture/daniel/the-four-beasts': [
		'The four beasts are the same four empires, and the little horn is the papacy.',
		'A court sits in heaven before Christ returns, while the horn is still at work.',
		'It gives two verdicts: the beast is destroyed, and Christ receives an everlasting kingdom.'
	],
	'/the-bigger-picture/daniel/ram-goat-and-horn': [
		'The ram is Medo-Persia and the goat is Greece. This vision looks at the empires through worship.',
		'A later power hides Christ’s daily ministry by keeping the church ignorant of it.',
		'In the end the sanctuary is restored: true worship is given back to God’s people.'
	],
	'/the-bigger-picture/daniel/kings-of-north-and-south': [
		'The kings of the north and south are offices. Different powers fill them over time.',
		'The last king of the north is the beast power at the end.',
		'When he falls, Michael stands up and God’s people are delivered.'
	],
	'/the-bigger-picture/revelation': [
		'Revelation is one story: the day of the Lord, when two kingdoms are brought into the open and judged.',
		'Chapters 4 to 11 follow Christ’s kingdom. Chapters 12 to 19 follow the beast’s.',
		'Once you see that plan, each seal, trumpet and beast has its place.'
	],

	/* Christ’s kingdom */
	'/the-kingdom': [
		'A kingdom is wherever its king rules, so Christ’s kingdom is inside people.',
		'It was established at Pentecost, when He came by the Spirit to live in His disciples.',
		'It is not a government still waiting to be set up.'
	],
	'/the-kingdom/the-gospel-of-the-kingdom': [
		'The good news of the kingdom is Christ living in you.',
		'It is more than forgiveness: the King Himself comes to rule from within.',
		'This is the message to be preached in all the world before the end.'
	],
	'/churches': [
		'The seven churches are seven conditions of one church, not seven ages that came and went.',
		'Each condition began at some point in history, and none of them has ended.',
		'All seven exist today, so every letter still speaks.'
	],
	'/churches/ephesus': [
		'Ephesus works hard and holds sound doctrine, but has left its first love.',
		'It is possible to defend Christ without being close to Him.',
		'The cure is to remember, repent and return to that love.'
	],
	'/churches/smyrna': [
		'Smyrna is the church living under a state that persecutes it.',
		'Christ does not always prevent death, but He has conquered it.',
		'The world calls these believers poor. He calls them rich.'
	],
	'/churches/pergamos': [
		'Pergamos is the church joined to the power of the state.',
		'To keep the state’s approval, it reshapes what it teaches.',
		'The remedy is the word of God itself, not tradition.'
	],
	'/churches/thyatira': [
		'Thyatira is known for good works, and Jesus commends them.',
		'But good works do not excuse putting up with false teaching.',
		'Judge the system rather than every person in it. There is still a way out.'
	],
	'/churches/sardis': [
		'Sardis has a great history, but a good name is not the same as life.',
		'It stopped where its founders stopped instead of going on with the truth.',
		'Jesus calls it to wake up before the final crisis comes like a thief.'
	],
	'/churches/philadelphia': [
		'Philadelphia is marked by brotherly love. It is a condition, not a denomination to join.',
		'Its strength is small, but it has kept Christ’s word and not denied His name.',
		'He asks it to hold fast, and promises it a permanent place with God.'
	],
	'/churches/laodicea': [
		'Laodicea thinks it is rich and cannot see its own need.',
		'Institutions and achievements are not riches. Tested faith and love are.',
		'Christ stands outside and knocks, and any one person can open the door.'
	],
	'/seals': [
		'The seven seals are the history of the church, laid before a court as evidence.',
		'The first four trace its decline from purity to persecution, compromise and death.',
		'The fifth is where we are now, and it is where the decline turns.'
	],
	'/seals/first-seal': [
		'The white horse is not the Antichrist. It is the church of the apostles.',
		'White is purity, the bow is war, and the crown is victory.',
		'The seals show evidence in a judgment. They do not release disasters.'
	],
	'/seals/second-seal': [
		'The red horse is the church under persecution by the Roman empire.',
		'It covers roughly AD 100 to 313.',
		'Christ had said He would bring a sword rather than peace, and this is that time.'
	],
	'/seals/third-seal': [
		'The black horse is the church after persecution ended, when it became fashionable.',
		'The scales show the word of God being sold: truth was traded for favour.',
		'The oil and wine are the Holy Spirit and His work, which God protects.'
	],
	'/seals/fourth-seal': [
		'The pale horse is the church at its lowest, under the rule of the papacy.',
		'It covers roughly 538 to 1517, and its rider is named Death.',
		'The cause was people taking control of a church that has only one Master.'
	],
	'/seals/fifth-seal': [
		'This seal is the present: the judgment that takes place before Christ returns.',
		'The martyrs are given white robes because their names are being cleared.',
		'The church’s decline stops here, in a people who follow the Lamb rather than men.'
	],
	'/the-144000': [
		'The 144,000 are God’s kingdom brought to completeness. The number is a symbol, not a headcount.',
		'They are sealed in the last days, before the winds of trouble are released.',
		'They are God’s answer, in living people, to everything said against Him.'
	],
	'/seventh-seal': [
		'Heaven falls silent, astonished at what is about to happen.',
		'The censer is thrown down, which means the time of mercy has closed.',
		'The seven trumpets then follow. They come out of this seal and do not start history again.'
	],
	'/seventh-seal/first-trumpet': [
		'The first trumpet strikes the earth, trees and grass, which had been protected until God’s people were sealed.',
		'So it comes after the sealing, not in the early centuries of the church.',
		'What the hail, fire and blood mean in detail is left open.'
	],
	'/seventh-seal/fifth-trumpet': [
		'The bottomless pit is a condition without hope, not a place.',
		'It describes the world after mercy has closed, and it does not touch those God has sealed.',
		'The picture is symbolic, so the locusts are not helicopters.'
	],
	'/seventh-seal/sixth-trumpet': [
		'Four angels are released, which means God’s restraint is removed.',
		'The blow falls on a world whose time of mercy has already closed.',
		'Even then, nobody repents.'
	],
	'/seventh-seal/seventh-trumpet': [
		'At the seventh trumpet, Christ takes control of the kingdoms of this world.',
		'The mystery of God is finished: His people show that His government works.',
		'It is a blessing for them, and a disaster for a world that wanted to be without God.'
	],
	'/flashbacks': [
		'Revelation does not always tell events in the order they happen.',
		'Twice it pauses before the end to show how God’s people were prepared.',
		'Chapter 7, and chapters 10 and 11, therefore belong earlier than where they appear.'
	],
	'/the-little-book': [
		'The little book is the book of Daniel, once sealed and now open.',
		'Its message is the ministry of Jesus in the sanctuary and the judgment of two kingdoms.',
		'That message must go to the whole world before the seventh trumpet sounds.'
	],
	'/temple-measured': [
		'The temple is the church, and measuring it means judging it.',
		'But the one on trial is not the believer. It is the government of God.',
		'The question is whether Christ living in people produces the best kind of kingdom.'
	],
	'/the-two-witnesses': [
		'The two witnesses are the word of God and the Spirit of God.',
		'They are not two men, and they are not the Old and New Testaments.',
		'They speak through a people at the end, in the hardest time the church has known.'
	],

	/* The beast’s kingdom */
	'/the-dragon': [
		'Revelation 12 opens the case against Satan’s kingdom.',
		'The woman is God’s kingdom, the child is Christ, and the dragon is Satan.',
		'Satan was cast out of heaven after Christ ascended. He has already lost.'
	],
	'/the-dragon/the-players': [
		'Revelation 12 brings back the four parties of Genesis 3: the woman, the serpent, and the seed of each.',
		'The woman is God’s kingdom moving from the old covenant to the new.',
		'The child is Jesus, and the dragon is Satan working through seven empires.'
	],
	'/the-dragon/the-persecution': [
		'Unable to reach Christ, Satan turned on His church.',
		'God carried the church into the wilderness, a hard place but a safe one.',
		'The flood was nations sent against it. The earth that swallowed the flood was the new world.'
	],
	'/the-dragon/the-fall-of-satan': [
		'The war in heaven came after Christ’s ascension, not before creation.',
		'Satan lost his place as accuser because the cross exposed his lies about God.',
		'His last war is with the remnant, the people who carry the life of Christ.'
	],
	'/the-beast': [
		'The beast is a political kingdom, not a man and not a church.',
		'It is Satan’s kingdom through all of history, and its heads are the empires he has used.',
		'What God asks of His people in the face of it is patience and faith.'
	],
	'/the-beast/seven-heads': [
		'The seven heads are seven empires that Satan has used against God’s people.',
		'The list starts with Egypt, because that is where the attacks began.',
		'The last form of the beast comes out of the bottomless pit, with nothing to restrain it.'
	],
	'/the-beast/horns-and-woman': [
		'The ten horns are ten powers that rule with the beast for a short time at the end.',
		'The woman is an unfaithful church, riding a political power she does not own.',
		'In the end the horns turn on her and destroy her.'
	],
	'/the-beast/power-and-worship': [
		'The beast is built from the empires Daniel saw, and Satan gives it its power.',
		'One of its heads, Rome, is wounded and later healed.',
		'To worship it means to give it your allegiance, not to attend a service.'
	],
	'/the-beast/war-on-the-saints': [
		'The forty-two months are three and a half literal years at the end, not 1,260 years.',
		'Blasphemy here means misrepresenting God and pushing His authority aside.',
		'God’s people will lose for a while. They are called to patience and faith.'
	],
	'/the-beast/what-it-is-not': [
		'The beast is not one man, one church or one century.',
		'It is the power behind every empire that has moved against God’s people.',
		'This page lists the readings we turned down, and why.'
	],
	'/the-false-prophet': [
		'The false prophet is a second political power, not a man and not a church.',
		'It rises in the new world, and we identify it as the United States.',
		'It looks like a lamb, speaks like a dragon, and points the world to the first beast.'
	],
	'/the-false-prophet/which-power': [
		'The first beast rises from the sea, the old world. The second rises from the earth, the new world.',
		'The only power of that size in the new world is the United States.',
		'This is an identification, not a proof.'
	],
	'/the-false-prophet/lamb-and-dragon': [
		'The lamb is the appearance. The dragon is the heart underneath it.',
		'It did not begin good and turn bad: both were there from the start.',
		'What the two horns stand for is still an open question.'
	],
	'/the-false-prophet/the-prophet': [
		'The two beasts work at the same time, not one after the other.',
		'A prophet points to someone else, and this one points the world to the first beast.',
		'Worship here means allegiance shown by obedience.'
	],
	'/the-false-prophet/wonders-and-image': [
		'The fire from heaven stands for events that amaze people until they comply.',
		'The image is a copy of the old system that persecuted people for their faith.',
		'People will ask for it themselves, and it will have real power to punish.'
	],
	'/the-false-prophet/what-it-is-not': [
		'A beast is a political empire, and most other readings fail on that point.',
		'This power is defined by what it does, not by its name.',
		'What carries God’s people through is patience, faith and a Friend worth any price.'
	]
};
