/**
 * Illustrations set inside the studies, by name. A page shows one with
 * <StudyPlate id="…" />; a Daniel vision names one with `plate` on a section.
 * To swap a picture, replace the file in static/plates and keep its name.
 */

/** @type {Record<string, { src: string, width: number, height: number, alt: string, caption: string }>} */
export const STUDY_PLATES = {
    'four-horsemen': {
        src: '/plates/four-horsemen.webp',
        width: 1400,
        height: 700,
        alt: "Four riders on a white, a red, a black and a pale horse charging through a storm",
        caption: "The four horsemen - Revelation 6:1-8"
    },
    'four-things-israel-lost': {
        src: '/plates/four-things-israel-lost.webp',
        width: 1400,
        height: 933,
        alt: "Four scenes labelled Territory, Government, Worship and People, showing what Israel lost to Babylon",
        caption: "Land, throne, temple and people, all taken to Babylon"
    },
    'four-prophecies-one-story': {
        src: '/plates/four-prophecies-one-story.webp',
        width: 1280,
        height: 720,
        alt: "The great image, the lion, the ram and goat, and two kings, under the words Four Prophecies, One Story",
        caption: "Daniel 2, 7, 8 and 11 tell one story"
    },
    'enmity-in-eden': {
        src: '/plates/enmity-in-eden.webp',
        width: 1280,
        height: 720,
        alt: "A woman and a serpent in a garden, with the words of Genesis 3:15",
        caption: "The first promise, spoken in the garden"
    },
    'devil-cast-out': {
        src: '/plates/devil-cast-out.webp',
        width: 735,
        height: 1105,
        alt: "An angel with a sword driving a dark winged figure down through a storm",
        caption: "The great dragon was cast out - Revelation 12:9"
    },
    'court-in-session': {
        src: '/courtroom.jpg',
        width: 1280,
        height: 720,
        alt: 'The throne in heaven: the four living creatures, the seven lamps of fire, the sea of glass and the crowned elders seated around it',
        caption: 'The court in session — the throne, the four living creatures, the seven lamps of fire before it, and the four and twenty elders seated around. Revelation 4:2–10 · Daniel 7:9–10'
    },
    'breaking-of-the-seals': {
        src: '/plates/breaking-of-the-seals.webp',
        width: 736,
        height: 1104,
        alt: "A lamb’s hoof breaking red wax seals, with horsemen riding out of the torn scroll",
        caption: "The Lamb opens the seals - Revelation 6:1"
    },
    'scroll-with-seven-seals': {
        src: '/plates/scroll-with-seven-seals.webp',
        width: 1120,
        height: 1400,
        alt: "A great hand holding out a scroll with seven seals while John weeps",
        caption: "A book sealed with seven seals - Revelation 5:1-4"
    },
    'christ-among-the-lampstands': {
        src: '/plates/christ-among-the-lampstands.webp',
        width: 736,
        height: 1104,
        alt: "Christ in shining white among golden lampstands, holding seven stars and keys, with John at his feet",
        caption: "Christ walking among the seven candlesticks - Revelation 1:12-18"
    },
    'new-jerusalem': {
        src: '/plates/new-jerusalem.webp',
        width: 600,
        height: 1066,
        alt: "A man with a staff looking up at a shining city coming down from the sky",
        caption: "The holy city, new Jerusalem - Revelation 21:2"
    },
    'the-little-book-opened': {
        src: '/plates/the-little-book-opened.webp',
        width: 1280,
        height: 720,
        alt: "Two scenes: a heavenly figure above a river speaking to Daniel, and the same figure under a rainbow holding an open scroll",
        caption: "Sealed in Daniel 12, open in Revelation 10"
    },
    'the-harvest': {
        src: '/plates/the-harvest.webp',
        width: 736,
        height: 1104,
        alt: "One like the Son of man on a cloud with a sickle above a ripe wheat field",
        caption: "The harvest of the earth - Revelation 14:14-16"
    },
    'great-image': {
        src: '/plates/great-image.webp',
        width: 800,
        height: 1200,
        alt: "A colossal statue with a gold head, silver chest, bronze thighs and iron legs, standing before Babylon",
        caption: "The image of Daniel 2: gold, silver, brass and iron"
    },
    'stone-and-mountain': {
        src: '/plates/stone-and-mountain.webp',
        width: 1400,
        height: 788,
        alt: "A stone striking the feet of the great image, with a green mountain rising behind it",
        caption: "The stone strikes the feet and becomes a great mountain - Daniel 2:34-35"
    },
    'four-beasts': {
        src: '/Daniel’s Four Beasts Amidst the Storm.webp',
        width: 1672,
        height: 941,
        alt: "A winged lion, a bear, a four-headed leopard and a ten-horned beast coming up out of a stormy sea",
        caption: "The four beasts of Daniel 7:3-7"
    },
    'books-opened': {
        src: '/plates/books-opened.webp',
        width: 1400,
        height: 788,
        alt: "The Ancient of Days on a fiery throne, with great books open before him and rows of angels standing",
        caption: "The judgment was set, and the books were opened - Daniel 7:9-10"
    },
    'ram-and-goat': {
        src: '/plates/ram-and-goat.webp',
        width: 1400,
        height: 788,
        alt: "A one-horned goat leaping through the air at a ram with two uneven horns beside a river",
        caption: "The goat charges the ram - Daniel 8:5-7"
    },
    'daniel-seals-the-book': {
        src: '/plates/daniel-seals-the-book.webp',
        width: 1400,
        height: 1121,
        alt: "Daniel sealing a scroll beside a river while an angel speaks to him",
        caption: "Daniel is told to seal the book - Daniel 12:4"
    },
    'michael-stands-up': {
        src: '/plates/michael-stands-up.webp',
        width: 1400,
        height: 789,
        alt: "Christ as king in the clouds above a burning city, with people looking up in hope",
        caption: "Michael stands up, and his people are delivered - Daniel 12:1"
    },
    'two-beasts': {
        src: '/plates/two-beasts.webp',
        width: 1400,
        height: 700,
        alt: "A seven-headed beast coming out of the sea, and a beast with two lamb-like horns standing on land",
        caption: "One beast from the sea, one from the earth - Revelation 13:1 and Revelation 13:11"
    },
    'lamb-that-speaks': {
        src: '/plates/lamb-that-speaks.webp',
        width: 1400,
        height: 788,
        alt: "A white beast with two horns like a lamb, showing sharp teeth and a forked tongue",
        caption: "It looks like a lamb and speaks as a dragon - Revelation 13:11"
    },
    'dragon-and-two-beasts': {
        src: '/plates/dragon-and-two-beasts.webp',
        width: 1400,
        height: 788,
        alt: "A red dragon above two beasts, with arrows running from the dragon to both, and from the second beast to the first",
        caption: "The dragon stands behind both beasts, and the second points the world to the first"
    },
    'fire-from-heaven': {
        src: '/plates/fire-from-heaven.webp',
        width: 1400,
        height: 789,
        alt: "Elijah with raised arms as fire falls from heaven on the altar at Mount Carmel",
        caption: "Fire falls on Elijah’s altar - 1 Kings 18:38. This is the sign the second beast imitates"
    },
    'image-of-the-beast': {
        src: '/plates/image-of-the-beast.webp',
        width: 1400,
        height: 789,
        alt: "A crowd bowing before a great statue of the first beast, with the second beast standing beside it",
        caption: "An image to the beast - Revelation 13:14"
    },
    'war-in-heaven': {
        src: '/plates/war-in-heaven.webp',
        width: 1400,
        height: 934,
        alt: "Michael and his angels driving a seven-headed red dragon and his angels down towards the earth",
        caption: "Michael and his angels fight the dragon - Revelation 12:7-9"
    },
    'the-accuser': {
        src: '/plates/the-accuser.webp',
        width: 1400,
        height: 934,
        alt: "Satan pointing in accusation at a kneeling man before the throne of God, while Christ stands beside the man",
        caption: "The accuser of our brethren - Revelation 12:10"
    },
    'serpent-crushed': {
        src: '/plates/serpent-crushed.webp',
        width: 1400,
        height: 934,
        alt: "Christ on the cross, with the serpent crushed beneath it",
        caption: "The serpent defeated at the cross - Genesis 3:15"
    },
    'into-the-wilderness': {
        src: '/plates/into-the-wilderness.webp',
        width: 1400,
        height: 788,
        alt: "A woman crowned with stars, carried on wings over mountains and valleys",
        caption: "The woman carried into the wilderness - Revelation 12:14"
    },
    'flood-swallowed': {
        src: '/plates/flood-swallowed.webp',
        width: 1400,
        height: 788,
        alt: "The dragon pouring a flood from its mouths, and the ground opening to swallow the water",
        caption: "The earth opens and swallows the flood - Revelation 12:15-16"
    },
    'olive-trees-and-lampstand': {
        src: '/plates/olive-trees-and-lampstand.webp',
        width: 1400,
        height: 789,
        alt: "Two olive trees feeding oil into a golden seven-branched lampstand, with the words of Zechariah 4:6",
        caption: "The two olive trees and the lampstand - Zechariah 4:2-6"
    },
    'moses-and-elijah': {
        src: '/plates/moses-and-elijah.webp',
        width: 1400,
        height: 788,
        alt: "Moses holding the tablets of the law, and Elijah beside a burning altar",
        caption: "Moses and Elijah - the Word and the Spirit of God"
    },
    'world-rejoices': {
        src: '/plates/world-rejoices.webp',
        width: 1400,
        height: 790,
        alt: "A crowd celebrating behind an open Bible and a fallen lamp lying on the ground",
        caption: "The world rejoices over the two witnesses - Revelation 11:10"
    },
    'four-winds-held': {
        src: '/plates/four-winds-held.webp',
        width: 1400,
        height: 788,
        alt: "Four angels around the earth, holding back dark storm winds on every side",
        caption: "Four angels hold back the four winds - Revelation 7:1"
    },
    'heard-and-saw': {
        src: '/plates/heard-and-saw.webp',
        width: 1400,
        height: 789,
        alt: "On the left John hears the number 144,000; on the right he sees a great multitude with palm branches",
        caption: "John heard a number, then saw a multitude - Revelation 7:4 and Revelation 7:9"
    },
    'day-of-atonement': {
        src: '/plates/day-of-atonement.webp',
        width: 1400,
        height: 789,
        alt: "The high priest standing before the ark, with the people gathered outside",
        caption: "The Day of Atonement - Leviticus 16"
    },
    'sealed-book': {
        src: '/plates/sealed-book.webp',
        width: 1400,
        height: 1121,
        alt: "Daniel closing a sealed scroll by a river while an angel stands beside him",
        caption: "Daniel’s book is closed and sealed - Daniel 12:4"
    },
    'sweet-then-bitter': {
        src: '/plates/sweet-then-bitter.webp',
        width: 1400,
        height: 789,
        alt: "John tasting the little book with joy, and then holding his stomach in pain",
        caption: "Sweet as honey, then bitter - Revelation 10:10"
    },
    'censer-cast-down': {
        src: '/plates/censer-cast-to-earth.webp',
        width: 736,
        height: 1104,
        alt: 'An angel pouring fire from a golden censer beside the altar down onto the earth, as the prayers of the saints rise in the smoke',
        caption: 'The censer is cast to the earth - Revelation 8:5'
    },
    'seven-trumpets': {
        src: '/plates/seven-trumpets.webp',
        width: 1400,
        height: 784,
        alt: 'Seven angels holding trumpets, numbered one to seven, above a burning city',
        caption: 'Seven angels, given seven trumpets - Revelation 8:2'
    },
    'seven-sealed-scroll': {
        src: '/plates/seven-sealed-scroll.webp',
        width: 1359,
        height: 764,
        alt: 'A hand resting on a scroll closed with a row of red wax seals',
        caption: 'A book sealed with seven seals - Revelation 5:1'
    },
    'daniel-and-revelation': {
        src: '/plates/daniel-and-revelation.webp',
        width: 1400,
        height: 787,
        alt: 'Two great books standing side by side, one titled Daniel and one titled Revelation',
        caption: 'Daniel and Revelation tell one story'
    },
    'throne-judgment': {
        src: '/plates/throne-judgment.webp',
        width: 1400,
        height: 790,
        alt: 'The throne of God under a rainbow, with elders seated in a circle and angels in ranks',
        caption: 'The court is seated - Revelation 4'
    },
    'studying-revelation': {
        src: '/plates/studying-revelation.webp',
        width: 1310,
        height: 733,
        alt: 'Hands holding a Bible open at Revelation under a lamp',
        caption: 'Blessed is he that readeth - Revelation 1:3'
    },
    'angelic-battle': {
        src: '/plates/angelic-battle.webp',
        width: 1400,
        height: 782,
        alt: 'An angel of light and a dark angel fighting with spears among storm clouds',
        caption: 'There was war in heaven - Revelation 12:7'
    },
    'composite-beast': {
        src: '/plates/composite-beast.webp',
        width: 1400,
        height: 788,
        alt: 'A many-headed beast with leopard, bear and lion features and ten crowned horns rising from a stormy sea',
        caption: 'The beast from the sea - Revelation 13:1-2'
    },
    'temple-in-heaven': {
        src: '/plates/temple-in-heaven.webp',
        width: 1275,
        height: 718,
        alt: 'Golden temple doors standing open on the ark of the covenant',
        caption: 'The temple of God opened in heaven - Revelation 11:19'
    },
    'servants-sealed': {
        src: '/plates/servants-sealed.webp',
        width: 1308,
        height: 731,
        alt: 'People of many nations in white, each marked on the forehead, standing amid a ruined city',
        caption: 'The servants of God, sealed in their foreheads - Revelation 7:3'
    }
};
