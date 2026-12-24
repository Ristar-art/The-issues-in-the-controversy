<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import { CHARGES } from '$lib/data/foundations.js';
    import { PARABLES } from '$lib/data/kingdom-parables.js';

    // Names, passages and answered/open status come from the Foundations study,
    // so the two pages cannot disagree. Only the one-line summary is local.
    /** @type {Record<string, string>} */
    const CHARGE_LINES = {
        character: 'That God is a liar, and does not mean His creatures well.',
        government: 'That His way of ruling does not work, and another would be better.',
        justice: 'That He is unfair, and the loyalty He receives has been bought.'
    };

    // The studies, set out as the site itself divides them: two kingdoms, each
    // in reading order. Keep in step with Navigation.svelte and the sitemap.
    const KINGDOMS = [
        {
            id: 'christ',
            title: 'The kingdom of Christ',
            intro: 'What it is, how it grows, and the people through whom it is vindicated.',
            studies: [
                { href: '/the-kingdom', label: 'The Kingdom of God', ref: 'Luke 17', note: `Established at Pentecost, in people rather than in territory. Includes ${PARABLES.length} parables of the kingdom.` },
                { href: '/churches', label: 'The Seven Churches', ref: 'Revelation 2-3', note: 'Seven conditions of one church, all of them standing together now.' },
                { href: '/seals', label: 'The Seven Seals', ref: 'Revelation 6', note: 'The state of the church from its beginning until its perfection.' },
                { href: '/the-144000', label: 'The 144,000', ref: 'Revelation 7', note: 'The answer to the question chapter 6 ends on: who shall be able to stand?' },
                { href: '/seventh-seal', label: 'The Seventh Seal', ref: 'Revelation 8', note: 'The seal that opens into the seven trumpets, studied one by one.' },
                { href: '/the-little-book', label: 'The Little Book', ref: 'Revelation 10', note: 'The book of Daniel, once sealed and now open in the angel’s hand.' },
                { href: '/temple-measured', label: 'The Temple Measured', ref: 'Revelation 11:1-2', note: 'The church is measured, and the government of God is what is on trial.' },
                { href: '/the-two-witnesses', label: 'The Two Witnesses', ref: 'Revelation 11', note: 'The word of God and the Spirit of God, speaking through a people.' }
            ]
        },
        {
            id: 'beast',
            title: 'The kingdom of the beast',
            intro: 'Who stands behind it, the powers it works through, and how it ends.',
            studies: [
                { href: '/the-dragon', label: 'The Dragon', ref: 'Revelation 12', note: 'The woman, the child and the war in heaven: the judgment of Satan’s kingdom opens.' },
                { href: '/the-beast', label: 'The Beast', ref: 'Revelation 13:1-10', note: 'Seven heads read as seven empires, and the woman of Revelation 17 who rides them.' },
                { href: '/the-false-prophet', label: 'The False Prophet', ref: 'Revelation 13:11-15', note: 'A second power, with the face of a lamb, that turns the world towards the first.' }
            ]
        }
    ];

    const TOOLS = [
        { href: '/the-bigger-picture', label: 'Daniel beside Revelation', note: 'Four prophecies laid over one timeline.' },
        { href: '/the-bigger-picture/daniel', label: 'The visions of Daniel', note: 'The image, the four beasts, the ram and goat, and the kings of north and south.' },
        { href: '/the-bigger-picture/revelation', label: 'The shape of Revelation', note: 'The whole book on one chart.' },
        { href: '/flashbacks', label: 'The flashbacks', note: 'Where the order of the visions is not the order of events.' },
        { href: '/scene/revelation-4', label: 'The throne room', note: 'Revelation 4 as a scene you can move through.' },
        { href: '/symbols', label: 'The symbols', note: 'Each one with the passage that defines it.' }
    ];

    const STARTS = [
        { need: 'I am new to Revelation', href: '/faoundations', label: 'Read the Foundations' },
        { need: 'I want to see the whole picture', href: '/the-bigger-picture', label: 'See the bigger picture' },
        { need: 'I would rather watch', href: '/videos', label: 'Watch the series' },
        { need: 'I have a question', href: '/community', label: 'Ask the community' }
    ];
</script>

<Seo
    title="About"
    description="What The Endgame of Heaven is, how its studies of Daniel and Revelation are made, where to begin, and who is behind it: a study of two kingdoms, and of the three charges laid against God."
    keywords="about, open face fellowship, great controversy, daniel and revelation study, character of god, government of god, kingdom of christ, kingdom of the beast, bible prophecy"
    image="/courtroom.jpg"
/>

<div class="ab">
    <!-- ============================== OPENING ============================== -->
    <section class="ab__open">
        <div class="ab__open-text">
            <TitleLockup lead="The Endgame of" word="Heaven" />
            <p class="ab__statement">
                Daniel and Revelation are about a trial, and the one on trial is God.
            </p>
            <p class="ab__p">
                Most people come to these books to find out who the beast is and when the end will come.
                Those questions matter, and they are studied here. But underneath them is a
                larger one: is God who He says He is, and does He deserve to rule? This site follows
                that question through both books, passage by passage.
            </p>
            <a href="/faoundations" class="ab__btn">Start with the Foundations</a>
        </div>
        <figure class="ab__open-figure">
            <img
                src="/Clouds of heaven.jpg"
                width="736"
                height="1104"
                alt="The court of Daniel 7: the Ancient of days on a throne of fire, the books lying open, the Son of man coming on the clouds, and the beast given to the flames"
            />
            <figcaption>
                <LinkedText text="Daniel 7:9-14" />. The court sits, the books are opened, one kingdom
                is ended and another is given.
            </figcaption>
        </figure>
    </section>

    <!-- ============================== CHARGES ============================== -->
    <section class="ab__band ab__band--alt">
        <h2 class="ab__h2">The three charges against God</h2>
        <p class="ab__p ab__intro">
            The war in heaven is fought with accusations rather than weapons. God does not rule by
            force, so He does not answer by force. He answers with evidence, and part of that evidence
            is still being given.
        </p>
        <dl class="ab__charges">
            {#each CHARGES as charge (charge.id)}
                <div class="ab__charge" class:is-answered={charge.answered}>
                    <dt>{charge.name}</dt>
                    <dd>
                        <p class="ab__p">{CHARGE_LINES[charge.id]}</p>
                        <p class="ab__status">{charge.status}</p>
                        <p class="ab__ref"><LinkedText text={charge.refs} /></p>
                    </dd>
                </div>
            {/each}
        </dl>
    </section>

    <!-- ============================== KINGDOMS ============================== -->
    <section class="ab__band">
        <h2 class="ab__h2">Two kingdoms, side by side</h2>
        <p class="ab__p ab__intro">
            Revelation sets two kingdoms against each other and lets each show what it is. The studies
            are divided the same way. Within each kingdom they follow the order of the book.
        </p>
        <div class="ab__kingdoms">
            {#each KINGDOMS as kingdom (kingdom.id)}
                <div class="ab__kingdom ab__kingdom--{kingdom.id}">
                    <h3 class="ab__h3">{kingdom.title}</h3>
                    <p class="ab__p">{kingdom.intro}</p>
                    <ul class="ab__studies">
                        {#each kingdom.studies as study (study.href)}
                            <li>
                                <a href={study.href} class="ab__study">
                                    <span class="ab__study-name">{study.label}</span>
                                    <span class="ab__study-ref">{study.ref}</span>
                                    <span class="ab__study-note">{study.note}</span>
                                </a>
                            </li>
                        {/each}
                    </ul>
                </div>
            {/each}
        </div>

        <h3 class="ab__h3 ab__tools-title">Charts and tools for both</h3>
        <ul class="ab__tools">
            {#each TOOLS as tool (tool.href)}
                <li>
                    <a href={tool.href} class="ab__study">
                        <span class="ab__study-name">{tool.label}</span>
                        <span class="ab__study-note">{tool.note}</span>
                    </a>
                </li>
            {/each}
        </ul>
    </section>

    <!-- =============================== METHOD =============================== -->
    <section class="ab__band ab__band--alt ab__method">
        <h2 class="ab__h2">How we read</h2>
        <div class="ab__rules">
            <div>
                <h3 class="ab__h3">The Bible explains its own symbols</h3>
                <p class="ab__p">
                    A beast is a kingdom because <LinkedText text="Daniel 7:23" /> says so. Meanings are
                    taken from Scripture, not from the news, and collected in
                    <a class="ab__link" href="/symbols">the symbols</a>.
                </p>
            </div>
            <div>
                <h3 class="ab__h3">You can check the work</h3>
                <p class="ab__p">
                    Passages are named beside the claims that rest on them, and the references are
                    links. Open them, read the context, and judge the study by the text.
                </p>
            </div>
            <div>
                <h3 class="ab__h3">Other readings get a hearing</h3>
                <p class="ab__p">
                    Where we turn down a common view, we say which one and why. The studies of
                    <a class="ab__link" href="/the-beast/what-it-is-not">the beast</a> and
                    <a class="ab__link" href="/the-false-prophet/what-it-is-not">the false prophet</a>
                    each end with a list.
                </p>
            </div>
            <div>
                <h3 class="ab__h3">Unanswered questions stay unanswered</h3>
                <p class="ab__p">
                    We do not yet know what
                    <a class="ab__link" href="/the-false-prophet/lamb-and-dragon#the-two-horns">the two horns of the lamb-like beast</a>
                    stand for, so that study says so. An honest gap is better than a forced answer.
                </p>
            </div>
        </div>
    </section>

    <!-- =============================== START =============================== -->
    <section class="ab__band">
        <h2 class="ab__h2">Where to begin</h2>
        <ul class="ab__starts">
            {#each STARTS as start (start.href)}
                <li>
                    <a href={start.href} class="ab__start">
                        <span class="ab__start-need">{start.need}</span>
                        <span class="ab__start-go">
                            {start.label}
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                            </svg>
                        </span>
                    </a>
                </li>
            {/each}
        </ul>
    </section>

    <!-- ================================ WHO ================================ -->
    <!-- Where the fellowship meets, its history and who teaches belong here.
         Left general rather than invented. -->
    <section class="ab__band ab__band--alt ab__who">
        <img src="/openface.jpg" alt="Open Face Fellowship logo" width="160" height="160" loading="lazy" />
        <div class="ab__who-text">
            <h2 class="ab__h2">Open Face Fellowship</h2>
            <p class="ab__p">
                This site is the work of Open Face Fellowship. We are a fellowship rather than an
                institution, and these studies are what we have found in the text so far. Our name
                comes from <LinkedText text="2 Corinthians 3:18" />: “we all, with open face beholding
                as in a glass the glory of the Lord, are changed into the same image.”
            </p>
            <p class="ab__p">
                We are still learning. If you think we have a passage wrong, show us from the text.
                Corrections are welcome.
            </p>
            <a href="/contact" class="ab__btn">Write to us</a>
        </div>
    </section>
</div>

<style>
    .ab {
        --nav-h: 5.2rem;
        --gutter: clamp(1.5rem, 6vw, 7rem);
        /* Landing-page palette: purple in the dark theme, gold in the light. */
        --doc-bg: #2a1670;
        --doc-bg-2: #140836;
        --doc-muted: #cbc3d9;
        --doc-line: rgba(241, 235, 224, 0.2);
        --christ: #f9c65a;
        --beast: #ff8d6b;
        min-height: 100vh;
        padding-top: var(--nav-h);
        background: var(--doc-bg);
        color: var(--doc-ink);
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
    }
    :global(:root[data-doc-theme='light']) .ab {
        --doc-bg: #f3cf7a;
        --doc-bg-2: #e6ba5c;
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-line: rgba(31, 22, 8, 0.32);
        --christ: #4a2a8c;
        --beast: #8a1f10;
    }

    /* Type */
    .ab :where(h2, h3) {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        line-height: 1.18;
        color: var(--doc-ink);
        margin: 0;
        text-wrap: balance;
    }
    .ab__h2 { font-size: clamp(1.8rem, 4vw, 2.8rem); }
    .ab__h3 { font-size: 1.3rem; }
    .ab__p {
        font-size: 1.02rem;
        line-height: 1.75;
        color: var(--doc-muted);
        margin: 0;
    }
    .ab__intro { max-width: 42rem; margin-top: 1.25rem; }
    .ab__link {
        color: var(--doc-ink);
        text-decoration: underline;
        text-decoration-color: var(--christ);
        text-underline-offset: 0.2em;
    }
    .ab__link:hover { color: var(--christ); }
    .ab a:focus-visible { outline: 2px solid var(--christ); outline-offset: 4px; }

    .ab__band {
        padding: clamp(3.5rem, 7vw, 6rem) var(--gutter);
    }
    .ab__band--alt { background: var(--doc-bg-2); }

    .ab__btn {
        display: inline-block;
        margin-top: 2rem;
        padding: 0.95rem 1.6rem;
        border: 1px solid var(--christ);
        border-radius: 2px;
        color: var(--doc-ink);
        font-weight: 600;
        text-decoration: none;
        transition: background 0.25s ease, color 0.25s ease;
    }
    .ab__btn:hover { background: var(--christ); color: var(--doc-bg-2); }

    /* Opening */
    .ab__open {
        display: grid;
        gap: clamp(2.5rem, 5vw, 5rem);
        align-items: center;
        padding: clamp(2.5rem, 5vw, 4.5rem) var(--gutter) clamp(3.5rem, 7vw, 6rem);
    }
    .ab__open-text { min-width: 0; }
    .ab__open-text .ab__p { max-width: 38rem; }
    .ab__statement {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.6rem, 3vw, 2.4rem);
        line-height: 1.25;
        max-width: 24ch;
        margin: 0 0 1.5rem;
        text-wrap: balance;
    }
    .ab__open-figure { margin: 0; max-width: 28rem; }
    .ab__open-figure img { display: block; width: 100%; height: auto; }
    .ab__open-figure figcaption {
        margin-top: 0.9rem;
        font-size: 0.9rem;
        line-height: 1.6;
        color: var(--doc-muted);
    }
    @media (min-width: 960px) {
        .ab__open { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }
        /* The lockup is sized for a full-width page; here it has a column. */
        .ab__open-text :global(.lockup) { --eg: min(13.5vw, 10rem); }
        .ab__open-figure { justify-self: end; }
    }

    /* Charges */
    .ab__charges {
        display: grid;
        gap: 2.5rem clamp(2rem, 4vw, 3.5rem);
        margin: clamp(2rem, 4vw, 3rem) 0 0;
    }
    @media (min-width: 800px) { .ab__charges { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    .ab__charge dt {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.7rem, 2.6vw, 2.2rem);
        margin-bottom: 0.6rem;
    }
    .ab__charge dd { margin: 0; }
    .ab__status { margin: 1rem 0 0.25rem; font-weight: 600; color: var(--beast); }
    .is-answered .ab__status { color: var(--christ); }
    .ab__ref { margin: 0; font-size: 0.9rem; color: var(--doc-muted); }

    /* Kingdoms */
    .ab__kingdoms {
        display: grid;
        gap: clamp(3rem, 5vw, 5rem);
        align-items: start;
        margin-top: clamp(2.5rem, 5vw, 3.5rem);
    }
    @media (min-width: 900px) { .ab__kingdoms { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .ab__kingdom .ab__h3 { font-size: clamp(1.4rem, 2.4vw, 1.8rem); margin-bottom: 0.6rem; }
    .ab__kingdom--christ { --accent: var(--christ); }
    .ab__kingdom--beast { --accent: var(--beast); }
    .ab__kingdom .ab__h3 { color: var(--accent); }
    .ab__studies, .ab__tools, .ab__starts { list-style: none; margin: 0; padding: 0; }
    .ab__studies { margin-top: 1.5rem; }
    .ab__studies li { border-top: 1px solid var(--doc-line); }
    .ab__study {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 0.3rem 1rem;
        align-items: baseline;
        padding: 1.1rem 0;
        color: var(--doc-ink);
        text-decoration: none;
    }
    .ab__study-name {
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1.35rem;
        text-decoration: underline transparent;
        text-underline-offset: 0.2em;
        transition: text-decoration-color 0.25s ease;
    }
    .ab__study:hover .ab__study-name { text-decoration-color: var(--accent, var(--christ)); }
    .ab__study-ref { font-size: 0.88rem; color: var(--doc-muted); }
    .ab__study-note {
        grid-column: 1 / -1;
        line-height: 1.6;
        color: var(--doc-muted);
    }

    .ab__tools-title { margin-top: clamp(3rem, 5vw, 4.5rem) !important; }
    .ab__tools {
        display: grid;
        gap: 0 clamp(2rem, 4vw, 3.5rem);
        margin-top: 0.75rem;
    }
    @media (min-width: 640px) { .ab__tools { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 1000px) { .ab__tools { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

    /* Method */
    .ab__rules {
        display: grid;
        gap: 2.5rem clamp(2.5rem, 6vw, 5rem);
        margin-top: clamp(2rem, 4vw, 3rem);
    }
    @media (min-width: 800px) { .ab__rules { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .ab__rules .ab__p { max-width: 34rem; margin-top: 0.75rem; }

    /* Where to begin */
    .ab__starts { margin-top: 2rem; border-bottom: 1px solid var(--doc-line); }
    .ab__start {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.4rem 2rem;
        padding: 1.4rem 0;
        border-top: 1px solid var(--doc-line);
        color: var(--doc-ink);
        text-decoration: none;
    }
    .ab__start-need {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.35rem, 2.4vw, 1.8rem);
    }
    .ab__start-go { display: inline-flex; align-items: center; gap: 0.6rem; font-weight: 600; color: var(--christ); }
    .ab__start-go svg { width: 1.1rem; height: 1.1rem; transition: transform 0.25s ease; }
    .ab__start:hover .ab__start-go svg { transform: translateX(4px); }

    /* Who: the logo file is 160px square, so it is never drawn larger. */
    .ab__who { display: grid; gap: 2rem clamp(2rem, 5vw, 4rem); align-items: start; }
    @media (min-width: 720px) { .ab__who { grid-template-columns: 160px minmax(0, 40rem); } }
    .ab__who .ab__p { margin-top: 1.25rem; }

    @media (prefers-reduced-motion: reduce) {
        .ab, .ab :where(a, span, svg) { transition: none !important; }
    }
</style>
