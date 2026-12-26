// The site's menu, shared by the top bar and the footer so the two cannot drift.
// A dropdown is a set of titled columns rather than one flat list, so the
// destinations read as collections instead of equal siblings.

/** @typedef {{ href: string, label: string }} NavChild */
/** @typedef {{ title: string, items: NavChild[] }} NavSection */

/** @type {{ href: string, label: string, sections?: NavSection[] }[]} */
export const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/start-here', label: 'Start Here' },
    {
        href: '/topics',
        label: 'Explore',
        sections: [
            {
                title: 'Studies',
                items: [
                    { href: '/foundations', label: 'Foundations' },
                    { href: '/book', label: 'The Book' },
                    { href: '/the-kingdom', label: 'The Kingdom' },
                    { href: '/the-bigger-picture', label: 'The Bigger Picture' },
                    { href: '/symbols', label: 'Symbols' },
                    // { href: '/scene/revelation-4', label: 'Throne Room' },
                    { href: '/churches', label: 'The 7 Churches' }
                ]
            },
            {
                title: "Christ's Kingdom",
                items: [
                    { href: '/seals', label: 'The 7 Seals' },
                    { href: '/seventh-seal', label: 'The 7th Seal' },
                    { href: '/flashbacks', label: 'Flashbacks' },
                    { href: '/the-144000', label: 'The 144,000' },
                    { href: '/the-little-book', label: 'The Little Book' },
                    { href: '/temple-measured', label: 'The Temple Measured' },
                    { href: '/the-two-witnesses', label: 'The Two Witnesses' },
                ]
            },
            {
                title: "Beast's Kingdom",
                items: [
                    { href: '/the-dragon', label: 'The Dragon' },
                    { href: '/the-beast', label: 'The Beast' },
                    { href: '/the-false-prophet', label: 'The False Prophet'},
                    // { href: '/666', label: '666'}

                ]
            }
        ]
    },
    { href: '/videos', label: 'Videos' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
            { href: '/community', label: 'Community' }

];
