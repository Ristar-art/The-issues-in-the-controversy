<script>
    import SearchBar from '$lib/components/SearchBar.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import { SITE_URL, SITE_NAME, SITE_ALTERNATE_NAME, SITE_DESCRIPTION, absolute } from '$lib/seo';
    import { getVideoId, getThumbnailUrl, episodeLabel } from '$lib/data/videos.js';
    import { SEALS, SEALS_TITLE, SEALS_SUBTITLE } from '$lib/data/seals.js';

    const { data } = $props();

    // CMS copy for the hero search bar arrives as a streamed promise. The bar
    // renders at once with its built-in defaults and picks this up when it
    // lands, so nothing on the page waits for Firestore.
    let searchBarConfig = $state(null);
    $effect(() => {
        let stale = false;
        Promise.resolve(data.searchBar).then((config) => {
            if (!stale) searchBarConfig = config ?? null;
        });
        return () => { stale = true; };
    });

    const hero = '/thetrhoneroom.jpg';

    // Extruded side of the "Heaven" wordmark: one real text copy per step,
    // listed back-to-front (deepest and darkest first, so it paints lowest).
    // `step` is how many 0.004em steps the copy is pushed down-right.
    const heavenDepth = [
        { step: 18, color: '#4d2a09' },
        { step: 17, color: '#57330e' },
        { step: 16, color: '#603c13' },
        { step: 15, color: '#6a4518' },
        { step: 14, color: '#744e1d' },
        { step: 13, color: '#7e5723' },
        { step: 12, color: '#876028' },
        { step: 11, color: '#91692d' },
        { step: 10, color: '#9b7232' },
        { step: 9, color: '#a47a37' },
        { step: 8, color: '#ae833c' },
        { step: 7, color: '#b88c41' },
        { step: 6, color: '#c19546' },
        { step: 5, color: '#cb9e4c' },
        { step: 4, color: '#d5a751' },
        { step: 3, color: '#dfb056' },
        { step: 2, color: '#e8b95b' },
        { step: 1, color: '#f2c260' },
    ];

    // ----- Hero content -----
    const heroCta = { label: 'Begin the Study', href: '/faoundations' };
    const heroCtaSecondary = { label: 'Watch the Series', href: '/videos' };


    // ----- Chapters (Key Topics) -----
    const chapters = [
        
        {
            title: 'The Overview of Daniel and Revelation',
            description: 'A panoramic view of the prophecies in the books of Daniel and Revelation.',
            href: 'the-overview-of-daniel-and-revelation'
        },
        {
            title: 'Analysis of the Judgment of the Kingdoms',
            description: 'Understanding the nature of the judgement in Daniel 7 and Revelation 4.',
            href: 'analysis-of-the-judgment-of-the-kingdoms'
        },
        {
            title: 'The Character of God',
            description: 'A deep dive into understanding the kind of person our Father is.',
            href: 'the-character-of-god'
        },
        {
            title: 'The Kingdom of God',
            description: 'This gospel of the kingdom will be preached in the whole world. - Matthew 24:14.',
            href: 'the-kingdom'
        }
    ];

    // ----- The Seven Seals (Progress) -----
    // The full treatment lives at /seals; this strip is the teaser for it.
    const progressTitle = SEALS_TITLE;
    const progressEyebrow = SEALS_SUBTITLE;
    const progressDefaults = SEALS;

    let timelineScroller;
    function scrollTimelineBy(dx) {
        if (timelineScroller) timelineScroller.scrollBy({ left: dx, behavior: 'smooth' });
    }

    // ----- Featured Videos (Screening Room) -----
    // Pulled from the YouTube playlist server-side; see $lib/server/youtube.js.
    // `data.videos` is the list itself when the server had it cached, or a
    // streamed promise when it had to ask YouTube; the markup awaits it and
    // shows a skeleton in the meantime.
    let selectedVideo = $state(null);

    function openModal(video) { selectedVideo = video; }
    function closeModal() { selectedVideo = null; }

    // ----- Scroll reveal -----
    function reveal(node) {
        if (typeof window === 'undefined') return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { node.classList.add('is-in'); return; }
        const io = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            }
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
        io.observe(node);
        return { destroy() { io.disconnect(); } };
    }

    // ----- SEO -----
    // The site and the film series share a home page, so the structured data
    // names both: the site as the WebSite, the fellowship as its publisher.
    const homeJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_NAME,
                alternateName: SITE_ALTERNATE_NAME,
                description: SITE_DESCRIPTION,
                inLanguage: 'en',
                publisher: { '@id': `${SITE_URL}/#organization` }
            },
            {
                '@type': 'Organization',
                '@id': `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: `${SITE_URL}/`,
                logo: absolute('/logoimage.jpg')
            }
        ]
    };
</script>

<Seo
    title="The Endgame of Heaven — Daniel & Revelation Prophecy"
    description="A documentary journey through the prophecies of Daniel and Revelation — the seven seals, the seven churches, the beast, the 144,000, the character of God, and the great controversy unfolding to its end."
    keywords="biblical prophecy, book of daniel, book of revelation, seven seals, seven churches, the 144000, mark of the beast, character of god, prophetic symbols, kingdom of god, great controversy"
    path="/"
    jsonld={homeJsonLd}
/>

<div class="doc-root">
    <div class="doc-grain" aria-hidden="true"></div>

    <main>
        <!-- ======================================================== -->
        <!-- TITLE CARD — Hero                                          -->
        <!-- ======================================================== -->
        <section class="doc-hero">
            <div class="doc-hero__media" aria-hidden="true">
                <img src={hero} alt="" class="doc-hero__img" />
            </div>
            <div class="doc-hero__scrim" aria-hidden="true"></div>
            <div class="doc-letterbox doc-letterbox--top" aria-hidden="true"></div>
            <div class="doc-letterbox doc-letterbox--bottom" aria-hidden="true"></div>

            <!-- <div class="doc-hero__rail" aria-hidden="true">
                <span class="doc-tc">REC ●</span>
                <span class="doc-tc">00:00:01:14</span>
            </div> -->

            <div class="doc-hero__content">
                <!-- <p class="doc-kicker">A Documentary in Seven Seals</p> -->
                <!-- Title lockup: "Heaven" is the heavy extruded purple wordmark,
                     "The Endgame of" the wide-tracked gold line. The stacked
                     copies are paint layers only; the last one carries the text. -->
                <h1 class="doc-hero__title eg-title" aria-label="The Endgame of Heaven">
                    <span class="eg-endgame" aria-hidden="true">The Endgame of</span>
                    <span class="eg-heaven" aria-hidden="true">
                        {#each heavenDepth as slice (slice.step)}
                            <span class="eg-heaven__depth" style="--step:{slice.step}; --c:{slice.color}">Heaven</span>
                        {/each}
                        <span class="eg-heaven__gold">Heaven</span>
                        <span class="eg-heaven__face">Heaven</span>
                    </span>
                </h1>

                <p class="doc-hero__logline">
                    Revelation, Made Clear
                    <!-- <span class="doc-cite">— Daniel 7:9–10</span> -->
                </p>
                <div class="doc-hero__cta">
                    <a href={heroCta.href} class="doc-btn doc-btn--solid doc-btn--gold">
                        {heroCta.label}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>
                    </a>
                    <a href={heroCtaSecondary.href} class="doc-btn doc-btn--ghost">{heroCtaSecondary.label}</a>
                    <div class="doc-hero__search">
                        <SearchBar config={searchBarConfig} compact />
                    </div>
                </div>
            </div>

            <div class="doc-scrollcue" aria-hidden="true">
                <span>Scroll</span>
                <span class="doc-scrollcue__line"></span>
            </div>
        </section>

        <!-- ======================================================== -->
        <!-- COLD OPEN — Logline                                        -->
        <!-- ======================================================== -->
        <section class="doc-coldopen" use:reveal>
            <!-- <p class="doc-act">Prologue</p> -->
            <p class="doc-coldopen__lede">
                Many will be purified, made spotless and refined, but the wicked will continue to be wicked. None of the wicked will understand, <span class="doc-em">but those who are wise will understand.</span>       
            </p>
            <p class="doc-coldopen__sub">
                Blessed is the one who reads aloud the words of this prophecy, and blessed are those who hear it and take to heart what is written in it, because the time is near.            </p>
                    <p class="doc-act">Daniel and Revelation</p>

            </section>

        <!-- ======================================================== -->
        <!-- CHAPTERS — Key Topics                                      -->
        <!-- ======================================================== -->
        <!-- <section id="chapters" class="doc-chapters" use:reveal>
            <header class="doc-section-head">
                <p class="doc-act">Act I · The Foundations</p>
                <h2 class="doc-section-title">Chapters</h2>
            </header>

            <ol class="doc-chapter-list">
                {#each chapters as ch, i}
                    <li>
                        <a href={`/${ch.href}`} class="doc-chapter">
                            <span class="doc-chapter__num">{String(i + 1).padStart(2, '0')}</span>
                            <span class="doc-chapter__body">
                                <span class="doc-chapter__title">{ch.title}</span>
                                <span class="doc-chapter__desc">{ch.description}</span>
                            </span>
                            <span class="doc-chapter__go" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>
                            </span>
                        </a>
                    </li>
                {/each}
            </ol>
        </section> -->

        <!-- ======================================================== -->
        <!-- THE SEVEN SEALS — Filmstrip                                -->
        <!-- ======================================================== -->
        <section class="doc-seals" use:reveal>
            <header class="doc-section-head doc-section-head--split">
                <div>
                    <p class="doc-act">Introduction to the Judgment of the Kingdoms</p>
                    <h2 class="doc-section-title">{progressTitle}</h2>
                    <p class="doc-section-sub">{progressEyebrow}</p>
                </div>
                <div class="doc-seals__nav">
                    <button type="button" class="doc-round" aria-label="Scroll left" onclick={() => scrollTimelineBy(-440)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 19l-7-7 7-7"/></svg>
                    </button>
                    <button type="button" class="doc-round" aria-label="Scroll right" onclick={() => scrollTimelineBy(440)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5l7 7-7 7"/></svg>
                    </button>
                </div>
            </header>

            <div bind:this={timelineScroller} class="doc-filmstrip no-scrollbar">
                {#each progressDefaults as e, i}
                    <!-- The whole still is the link — each one opens that
                         seal's own study rather than the index. -->
                    <a class="doc-still" href={e.href}>
                        <div class="doc-still__frame">
                            <img src={e.img} alt={e.alt} class="doc-still__img" loading="lazy" />
                            <span class="doc-still__tc">SEAL {String(i + 1).padStart(2, '0')} / 07</span>
                        </div>
                        <h3 class="doc-still__title">
                            {e.title}
                            <svg class="doc-still__go" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                            </svg>
                        </h3>
                        <p class="doc-still__body">{e.body}</p>
                    </a>
                {/each}
            </div>

            <a href="/seals" class="doc-btn doc-btn--ghost doc-seals__more">Open the Seven Seals</a>
        </section>

        <!-- ======================================================== -->
        <!-- SCREENING ROOM — Featured Videos                           -->
        <!-- ======================================================== -->
        <section class="doc-screening" use:reveal>
            <header class="doc-section-head">
                <p class="doc-act">The pre-advent judgment</p>
                <h2 class="doc-section-title">Revelation, Made Clear</h2>
            </header>

            <div class="doc-screening__grid">
                {#await data.videos}
                    <!-- Loader: same boxes as the real player and playlist, so
                         nothing shifts when the videos arrive. -->
                    <div class="doc-player doc-skel" aria-hidden="true"></div>
                    <div class="doc-playlist" role="status" aria-label="Loading episodes">
                        <p class="doc-playlist__intro">An immersive walkthrough of the Endgame of Heaven - the series, episode by episode.</p>
                        <ul aria-hidden="true">
                            {#each [0, 1, 2] as i (i)}
                                <li>
                                    <div class="doc-track doc-track--skel">
                                        <span class="doc-track__thumb doc-skel"></span>
                                        <span class="doc-track__text">
                                            <span class="doc-skel doc-skel--line" style="width: 5rem"></span>
                                            <span class="doc-skel doc-skel--line" style="width: 12rem"></span>
                                        </span>
                                    </div>
                                </li>
                            {/each}
                        </ul>
                        <a href="/videos" class="doc-btn doc-btn--ghost">View All Episodes</a>
                    </div>
                {:then videoList}
                    {@const videos = videoList ?? []}
                    {@const featureVideo = videos[0] ?? null}
                    <!-- The landing page stays a curated teaser; /videos carries the full list. -->
                    {@const sideVideos = videos.slice(1, 4)}
                    {#if featureVideo}
                        {@const fId = getVideoId(featureVideo.embedUrl)}
                        <button type="button" class="doc-player" onclick={() => openModal(featureVideo)} aria-label={`Play ${featureVideo.title}`}>
                            {#if fId}<img src={getThumbnailUrl(fId)} alt={featureVideo.title} class="doc-player__img" loading="lazy" />{/if}
                            <span class="doc-player__veil" aria-hidden="true"></span>
                            <span class="doc-play" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                            </span>
                            <span class="doc-player__meta">
                                <span class="doc-tc">Series 01 · {episodeLabel(featureVideo)}</span>
                                <span class="doc-player__name">{featureVideo.title}</span>
                            </span>
                        </button>
                    {/if}

                    <div class="doc-playlist">
                        <p class="doc-playlist__intro">An immersive walkthrough of the Endgame of Heaven - the series, episode by episode.</p>
                        <ul>
                            {#each sideVideos as video}
                                {@const vId = getVideoId(video.embedUrl)}
                                <li>
                                    <button type="button" class="doc-track" onclick={() => openModal(video)}>
                                        <span class="doc-track__thumb">
                                            {#if vId}<img src={getThumbnailUrl(vId)} alt="" loading="lazy" />{/if}
                                            <span class="doc-track__play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
                                        </span>
                                        <span class="doc-track__text">
                                            <span class="doc-tc">{episodeLabel(video)}</span>
                                            <span class="doc-track__name">{video.title}</span>
                                        </span>
                                    </button>
                                </li>
                            {/each}
                        </ul>
                        <a href="/videos" class="doc-btn doc-btn--ghost">View All Episodes</a>
                    </div>
                {/await}
            </div>
        </section>

        <!-- ======================================================== -->
        <!-- END CARD                                                   -->
        <!-- ======================================================== -->
        <section class="doc-endcard" use:reveal>
            <p class="doc-kicker">The Battle For The Kingdom</p>
            <h2 class="doc-endcard__title">Be A Part Of It!</h2>
            <a href="/topics" class="doc-btn doc-btn--solid doc-btn--gold">Explore Every Topic</a>
        </section>
    </main>

    <!-- ======================================================== -->
    <!-- VIDEO MODAL                                                -->
    <!-- ======================================================== -->
    {#if selectedVideo}
        <div class="doc-modal" role="dialog" aria-modal="true" aria-label={selectedVideo.title}>
            <button type="button" class="doc-modal__backdrop" aria-label="Close" onclick={closeModal}></button>
            <div class="doc-modal__inner">
                <button type="button" class="doc-modal__close" onclick={closeModal}>Close ✕</button>
                <div class="doc-modal__frame">
                    <iframe src={selectedVideo.embedUrl} title={selectedVideo.title} allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
                </div>
                <h3 class="doc-modal__title">{selectedVideo.title}</h3>
            </div>
        </div>
    {/if}
</div>

<style>
    /* ============================================================
       THE ENDGAME OF HEAVEN — Documentary / Storytelling theme
       Cinematic, dark, film-grain. Newsreader display + JetBrains
       Mono timecodes + Public Sans body. Landing page only.
       ============================================================ */
    .doc-root {
        /* Short aliases inherit the themeable global palette (dark/light) */
        /* TEST: tinted section grounds. Purple in the dark theme, gold in the
           light theme (override below). --sec-light is the ground of the
           lighter sections, --sec-dark of the darker ones; sections blend
           into each other with a gradient instead of meeting at a hard edge.
           To undo, restore the three lines commented out here, delete the
           light-theme block under this rule, and put back the plain
           backgrounds on .doc-seals and .doc-endcard. */
        /* --bg: var(--doc-bg);
        --bg-2: var(--doc-bg-2);
        --bg-3: var(--doc-bg-3); */
        /* Edge under the body text, to lift it off the tinted ground. It has
           to oppose the text colour: light text on purple gets a dark edge
           here; dark text on gold gets the pale-gold highlight of the hero
           button in the light-theme block below. */
        --text-lift: 0 1px 0 rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.35);
        --sec-light: #2a1670;
        --sec-dark: #140836;
        /* Height of the fade between a lighter and a darker section. The fade
           straddles the boundary: half is painted at the edge of the lighter
           section, half at the edge of the darker one (--sec-half each). */
        --sec-blend: clamp(11rem, 42vh, 26rem);
        --sec-half: calc(var(--sec-blend) / 2);
        --bg: var(--sec-light);
        --bg-2: var(--sec-dark);
        --bg-3: #1e0e50;
        --ink: var(--doc-ink);
        --muted: var(--doc-muted);
        --dim: var(--doc-dim);
        --ember: var(--doc-ember);
        --ember-soft: var(--doc-ember-soft);
        --line: var(--doc-line);
        --line-soft: var(--doc-line-soft);

        --nav-h: 5.2rem;

        position: relative;
        /* No top padding: the hero runs up under the fixed header to the top
           of the screen, and clears the bar itself (see .doc-hero). */
        background: var(--bg);
        color: var(--ink);
        font-family: 'Public Sans', sans-serif;
        overflow-x: clip;
        transition: background 0.4s ease, color 0.4s ease;
    }

    /* TEST (light theme): the gold of the hero button. The text colours are
       darkened too, because the stock muted and ember tones wash out on gold. */
    :global(:root[data-doc-theme='light']) .doc-root {
        --text-lift: 0 1px 0 rgba(255, 244, 200, 0.7);
        --sec-light: #f3cf7a;
        --sec-dark: #c08a2c;
        --bg-3: #d9a94a;
        --ink: #1f1608;
        --muted: #3f3420;
        --dim: #5c4a26;
        --ember: #7a3410;
        --ember-soft: #6a2c0c;
        --line: rgba(31, 22, 8, 0.28);
        --line-soft: rgba(31, 22, 8, 0.16);
    }


    /* The hero sits on a dark cinematic photo — keep its text light in both
       themes by pinning the palette to the dark context locally. */
    .doc-hero {
        --bg: #0b0b0d;
        --ink: #f1ebe0;
        --muted: #cfc7ba;
        --dim: #9a9384;
        --ember: #d97a43;
        --ember-soft: #e7b083;
        --line: rgba(241, 235, 224, 0.18);
    }

    /* Film grain overlay */
    .doc-grain {
        position: fixed;
        inset: 0;
        z-index: 60;
        pointer-events: none;
        opacity: 0.05;
        mix-blend-mode: overlay;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    .doc-root :where(h1, h2, h3) {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        color: var(--ink);
        letter-spacing: -0.018em;
        line-height: 1.02;
        margin: 0;
    }
    .doc-root :where(p) { margin: 0; color: var(--muted); }

    .doc-em { font-style: italic; font-weight: 300; color: var(--ember-soft); }

    /* Timecode / mono labels */
    .doc-tc {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--dim);
    }
    .doc-kicker {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.42em;
        text-transform: uppercase;
        color: var(--ember);
    }
    .doc-act {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.34em;
        text-transform: uppercase;
        color: var(--ember);
        display: inline-flex;
        align-items: center;
        gap: 0.85rem;
    }
    .doc-act::before {
        content: '';
        width: 28px;
        height: 1px;
        background: var(--ember);
        opacity: 0.7;
    }

    /* ---------- Buttons ---------- */
    .doc-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        font-weight: 500;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        text-decoration: none;
        padding: 1rem 1.6rem;
        border-radius: 2px;
        transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }
    .doc-btn svg { width: 1rem; height: 1rem; }
    .doc-btn--solid { background: var(--ember); color: #160d07; text-shadow: none; }
    .doc-btn--solid:hover { background: var(--ember-soft); transform: translateY(-2px); }
    /* Polished-gold variant for the hero CTA: the same bright-gold to
       dark-bronze ramp as the side of the "Heaven" wordmark, as one smooth
       blend with no hard stops. The shine is a second layer: a soft diagonal
       band of light resting on the left, which glides across on hover. */
    .doc-btn--gold {
        background:
            linear-gradient(115deg,
                rgba(255, 249, 220, 0) 30%,
                rgba(255, 249, 220, 0.6) 50%,
                rgba(255, 249, 220, 0) 70%) 85% 0 / 250% 100% no-repeat,
            linear-gradient(180deg, #fbe6a2 0%, #f2c260 32%, #c9902f 66%, #8a5a18 100%);
        color: #1a0f05;
        font-weight: 700;
        text-shadow: 0 1px 0 rgba(255, 236, 170, 0.55);
        box-shadow:
            inset 0 1px 0 rgba(255, 250, 225, 0.7),
            inset 0 -1px 0 rgba(77, 42, 9, 0.5),
            0 2px 0 #4d2a09,
            0 6px 18px rgba(0, 0, 0, 0.45);
        transition: transform 0.3s ease, background-position 0.8s ease, box-shadow 0.3s ease;
    }
    .doc-btn--gold:hover {
        background:
            linear-gradient(115deg,
                rgba(255, 249, 220, 0) 30%,
                rgba(255, 249, 220, 0.6) 50%,
                rgba(255, 249, 220, 0) 70%) 15% 0 / 250% 100% no-repeat,
            linear-gradient(180deg, #fbe6a2 0%, #f2c260 32%, #c9902f 66%, #8a5a18 100%);
        box-shadow:
            inset 0 1px 0 rgba(255, 250, 225, 0.8),
            inset 0 -1px 0 rgba(77, 42, 9, 0.5),
            0 2px 0 #4d2a09,
            0 8px 22px rgba(0, 0, 0, 0.5),
            0 0 18px rgba(242, 194, 96, 0.4);
    }
    .doc-btn--ghost { color: var(--ink); border: 1px solid var(--line); }
    .doc-btn--ghost:hover { border-color: var(--ember); color: var(--ember-soft); }

    /* ---------- Section scaffolding ---------- */
    main > section { padding-inline: clamp(1.5rem, 6vw, 7rem); }
    /* The hero is left out: its text sits on the photo and has its own
       treatment. */
    main > section:not(.doc-hero) { text-shadow: var(--text-lift); }
    /* Text that sits on a photo is light in both themes, so it always takes
       a dark edge, never the pale light-theme one. */
    .doc-still__tc, .doc-player__meta, .doc-play { text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7); }

    .doc-section-head { margin-bottom: clamp(2.5rem, 5vw, 4.5rem); }
    .doc-section-head--split {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 2rem;
        flex-wrap: wrap;
    }
    .doc-section-title { margin-top: 1.1rem; }

    /* Section headings set like "The Endgame of" in the hero (.eg-endgame):
       wide-tracked Cinzel caps, slanted, gold sinking through silver to
       gunmetal, thin bright rim. Unlike the hero line these may wrap, so
       the gradient is tiled once per line (background-size is one line
       box tall) instead of being stretched over the whole block, and the
       tracking is eased from 0.55em so the longer titles fit. */
    .doc-section-title,
    .doc-endcard__title {
        --eg-line: 1.3;
        font-family: 'Cinzel', 'Trajan Pro', Georgia, serif;
        font-weight: 700;
        font-size: clamp(1.35rem, 3.4vw, 2.75rem);
        line-height: var(--eg-line);
        letter-spacing: 0.32em;
        text-transform: uppercase;
        transform: skewX(-11deg) scaleY(0.86);
        transform-origin: left bottom;
        background-image: linear-gradient(180deg,
            #ffd98a 0%, #ffb640 16%, #ee9f38 32%,
            #d9c3a4 44%, #c4c6cf 54%, #8e9099 66%,
            #4b4d55 80%, #1d1e23 100%);
        background-size: 100% calc(var(--eg-line) * 1em);
        background-repeat: repeat-y;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        -webkit-text-stroke: 0.022em rgba(232, 235, 245, 0.7);
        filter:
            drop-shadow(0 1px 0 rgba(10, 10, 14, 0.9))
            drop-shadow(0 0 10px rgba(249, 184, 69, 0.25));
    }
    /* On the gold light theme the gold-and-silver face vanishes into the
       ground, so the same metal is struck darker: bronze down to black. */
    :global(:root[data-doc-theme='light']) .doc-section-title,
    :global(:root[data-doc-theme='light']) .doc-endcard__title {
        background-image: linear-gradient(180deg,
            #8a5410 0%, #6f3f0c 24%, #55402c 44%,
            #3c3d45 62%, #1d1e23 82%, #0b0b0e 100%);
        -webkit-text-stroke: 0.014em rgba(30, 20, 6, 0.55);
        filter: drop-shadow(0 1px 0 rgba(255, 244, 200, 0.6));
    }
    /* "Revelation, Made Clear" and "Be A Part Of It.": no pale edge at all -
       neither the drop shadow above nor the section's inherited text
       highlight, which shows through the transparent letter fill. */
    :global(:root[data-doc-theme='light']) .doc-screening .doc-section-title,
    :global(:root[data-doc-theme='light']) .doc-endcard .doc-endcard__title {
        filter: none;
        text-shadow: none;
    }
    .doc-section-sub { margin-top: 1rem; color: var(--muted); max-width: 40ch; }

    /* Reveal animation */
    .doc-coldopen, .doc-chapters, .doc-seals, .doc-screening, .doc-endcard {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .doc-coldopen:global(.is-in), .doc-chapters:global(.is-in), .doc-seals:global(.is-in),
    .doc-screening:global(.is-in), .doc-endcard:global(.is-in) {
        opacity: 1;
        transform: none;
    }

    /* ============================================================
       HERO / TITLE CARD
       ============================================================ */
    .doc-hero {
        position: relative;
        /* Height alone tracks the hero photo's proportions (2554 × 1659), so
           `cover` has almost nothing to trim off the top and bottom. Driving
           this off the width via `height` rather than `aspect-ratio` is
           deliberate: an aspect-ratio box whose height gets clamped resolves
           its *width* from the ratio too, which pulls the section in from the
           edge of the screen. Capped at the viewport so wide monitors don't
           get a runaway hero; floored so it always covers the fold. */
        height: min(calc(100vw * 1659 / 2554), 100svh);
        min-height: 100svh;
        /* The photo starts at the very top, behind the header; this padding
           keeps the title and buttons centred in the space below the bar. */
        padding-top: var(--nav-h);
        display: flex;
        align-items: center;
        padding-inline: clamp(1.5rem, 6vw, 7rem) !important;
        /* Clip sideways only, so the hero search's results dropdown can drop
           below the hero. The zooming photo is clipped by its own frame. */
        overflow-x: clip;
    }
    .doc-hero__media {
        position: absolute;
        inset: 0;
        overflow: hidden;
    }
    .doc-hero__img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        filter: saturate(0.88) contrast(1.04) brightness(1);
        transform: scale(1.06);
        animation: docKenBurns 24s ease-out forwards;
    }
    /* Settle on the full frame rather than pushing past it, so the drift
       never eats the edges of the photo. */
    @keyframes docKenBurns {
        to { transform: scale(1); }
    }
    .doc-hero__scrim {
        position: absolute;
        inset: 0;
        background:
            linear-gradient(to top, var(--bg) 2%, rgba(11,11,13,0.12) 45%, rgba(11,11,13,0.22) 100%),
            radial-gradient(110% 90% at 12% 72%, rgba(11,11,13,0.62), transparent 58%);
    }
    /* Cinematic framing without an opaque band clipping the photo: the bars
       fade out instead of cutting a hard edge. */
    .doc-letterbox {
        position: absolute;
        left: 0;
        right: 0;
        height: clamp(28px, 6vh, 64px);
        z-index: 3;
        pointer-events: none;
    }
    .doc-letterbox--top {
        top: 0;
        background: linear-gradient(to bottom, rgba(11,11,13,0.55), rgba(11,11,13,0));
    }
    .doc-letterbox--bottom {
        bottom: 0;
        background: linear-gradient(to top, rgba(11,11,13,0.55), rgba(11,11,13,0));
    }

    .doc-hero__rail {
        position: absolute;
        top: clamp(28px, 6vh, 64px);
        left: 0;
        right: 0;
        display: flex;
        justify-content: space-between;
        padding: 1.25rem clamp(1.5rem, 6vw, 7rem);
        z-index: 4;
    }
    .doc-hero__rail .doc-tc:first-child { color: var(--ember); }

    /* Full hero width so the CTA row can reach the right edge; the title and
       logline carry their own widths, so they stay put on the left. */
    .doc-hero__content { position: relative; z-index: 4; flex: 1; min-width: 0; }
    .doc-hero__title {
        font-size: clamp(3rem, 11vw, 9rem);
        line-height: 0.92;
        margin: 1.2rem 0;
        text-shadow: 0 2px 30px rgba(0,0,0,0.4);
    }

    /* ---------- Title lockup ----------
       --eg is the size of the big word; the silver line is sized off it so
       the two stay the same width at every breakpoint. */
    .eg-title {
        --eg: clamp(4.5rem, 19vw, 13rem);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: calc(var(--eg) * 0.07);
        font-size: var(--eg);
        letter-spacing: 0;
        line-height: 1;
        text-shadow: none;
        text-transform: uppercase;
    }

    /* Wide-tracked metallic serif, modelled on ENDGAME in
       static/endgame-theem.jpg: warm gold across the top of the letters,
       cooling to silver through the middle and sinking to a near-black gunmetal
       at the foot, slanted like the wordmark under it. The thin bright
       silver rim is what keeps the dark lower half of each letter readable
       against the dark hero photo - without it the feet disappear. */
    .eg-endgame {
        font-family: 'Cinzel', 'Trajan Pro', Georgia, serif;
        font-weight: 700;
        font-size: calc(var(--eg) * 0.19);
        letter-spacing: 0.55em;
        white-space: nowrap;
        padding-left: 0.2em;
        transform: skewX(-11deg) scaleY(0.86);
        transform-origin: left bottom;
        background: linear-gradient(180deg,
            #ffd98a 0%, #ffb640 16%, #ee9f38 32%,
            #d9c3a4 44%, #c4c6cf 54%, #8e9099 66%,
            #4b4d55 80%, #1d1e23 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        -webkit-text-stroke: 0.022em rgba(232, 235, 245, 0.7);
        filter:
            drop-shadow(0 1px 0 rgba(10, 10, 14, 0.9))
            drop-shadow(0 0 10px rgba(249, 184, 69, 0.25));
    }

    /* Heavy slanted wordmark: extruded depth, gold rim, purple face */
    .eg-heaven {
        display: inline-grid;
        font-family: 'Avengers', 'Anton', 'Impact', 'Haettenschweiler', sans-serif;
        font-weight: 400;
        /* In the Avengers face every CAPITAL carries the ring-and-arrow
           emblem; the lowercase glyphs are the same letterforms as plain
           small caps. So the word is left in its source case ("Heaven"):
           only the H gets the ring. Do not uppercase it. Set this way the
           word is ~2.7em wide, so it needs no shrinking or stretching. */
        text-transform: none;
        letter-spacing: 0.015em;
        line-height: 1.05;
        transform: skewX(-11deg);
        transform-origin: left bottom;
        filter:
            drop-shadow(0 0.04em 0.05em rgba(0, 0, 0, 0.55))
            drop-shadow(0 0 0.22em rgba(110, 70, 255, 0.45));
    }
    /* position: relative on all three keeps them stacking in DOM order
       (depth, gold, face). Without it the depth span's filter lifts it into
       its own layer, which paints over the unpositioned gold and face. */
    .eg-heaven > span {
        grid-area: 1 / 1;
        position: relative;
        /* The gold and face are backgrounds clipped to the text, and a
           background only exists inside the span's own box. The Avengers
           glyphs draw well outside the line box - the tall H and its ring
           above and below, the slanted N past the right edge - so the box
           is padded out to cover that ink, or those parts paint empty.
           The negative margin takes the extra back, leaving the lockup's
           layout as if the padding were 0 0.12em 0.16em 0.08em. */
        padding: 0.25em 0.32em 0.36em 0.2em;
        margin: -0.25em -0.2em -0.2em -0.12em;
    }

    /* The extruded side: 18 real copies of the word, each carrying the same
       0.05em stroke as the gold rim (so the side is rim-sized) and stepped
       0.004em down-right - under a pixel even at the largest size - in a
       ramp from bright gold to dark bronze.
       These are plain text paints on purpose. The side used to be a chain of
       19 drop-shadow filters, which the browser had to re-run over the whole
       wordmark on every frame the hero photo animated behind it; that is
       what made the page stall. Do not move this back to `filter`, and
       text-shadow is no substitute either: it ignores the stroke, so the
       side comes out face-sized and the gold rim overhangs it. */
    .eg-heaven__depth {
        color: var(--c);
        -webkit-text-stroke: 0.05em var(--c);
        translate: calc(var(--step) * 0.004em) calc(var(--step) * 0.004em);
    }
    .eg-heaven__gold {
        -webkit-text-stroke: 0.05em transparent;
        background: linear-gradient(180deg,
            #fff3ff 0%, #ffecdf 12%, #e57523 30%, #b15311 46%, #7c4314 56%, #db812d 72%, #ffebd2 86%, #d45a23 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }
    .eg-heaven__face {
        background:
            /* glancing highlight across the upper half */
            linear-gradient(168deg, rgba(254, 243, 255, 0.6) 0%, rgba(171, 181, 252, 0.25) 36%, transparent 50%),
            /* violet body, warming to red light at the foot */
            linear-gradient(180deg,
                #7084fc 0%, #5e68f1 28%, #4453e2 50%, #5c2ba0 66%, #380f85 82%, #48103d 93%, #d8191e 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }
    .doc-hero__logline {
        /* Same condensed caps as the cold-open quote (poster cast names). */
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        font-style: normal;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        font-size: clamp(1.15rem, 2.4vw, 1.8rem);
        color: var(--ink);
        max-width: 34ch;
        line-height: 1.3;
        margin-bottom: 2.5rem;
    }
    .doc-cite {
        display: block;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-style: normal;
        font-size: 0.7rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--ember);
        margin-top: 1rem;
    }
    .doc-hero__cta { display: flex; flex-wrap: wrap; gap: 1rem; }
    /* Pushed to the far right of the hero, level with the buttons, so the
       left side stays uncluttered. Wraps under them on narrow screens. */
    .doc-hero__search { flex: 0 1 24rem; margin-left: auto; }

    .doc-scrollcue {
        position: absolute;
        bottom: clamp(40px, 9vh, 90px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 4;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.6rem;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: var(--muted);
    }
    .doc-scrollcue__line {
        width: 1px;
        height: 46px;
        background: linear-gradient(to bottom, var(--ember), transparent);
        animation: docPulse 2.2s ease-in-out infinite;
    }
    @keyframes docPulse { 0%,100% { opacity: 0.35; } 50% { opacity: 1; } }

    /* ============================================================
       COLD OPEN
       ============================================================ */
    .doc-coldopen {
        padding-block: clamp(6rem, 14vh, 12rem);
        /* Full-width box (its background has to reach the screen edges) with
           the text still held to a 64rem column by the side padding. */
        padding-inline: max(clamp(1.5rem, 6vw, 7rem), calc(50% - 32rem));
        text-align: center;
        /* First half of the fade into the darker section below. */
        background: linear-gradient(180deg,
            var(--sec-light) calc(100% - var(--sec-half) + var(--sec-half) * 0),
            color-mix(in oklab, var(--sec-dark) 4%, var(--sec-light)) calc(100% - var(--sec-half) + var(--sec-half) * 0.24),
            color-mix(in oklab, var(--sec-dark) 13%, var(--sec-light)) calc(100% - var(--sec-half) + var(--sec-half) * 0.5),
            color-mix(in oklab, var(--sec-dark) 28%, var(--sec-light)) calc(100% - var(--sec-half) + var(--sec-half) * 0.76),
            color-mix(in oklab, var(--sec-dark) 50%, var(--sec-light)) calc(100% - var(--sec-half) + var(--sec-half) * 1));
    }
    .doc-coldopen__lede {
        /* Tall condensed caps, modelled on the cast names across the top of
           static/endgame-theem.jpg. */
        font-family: 'Antonio', 'Bebas Neue', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        text-transform: uppercase;
        font-size: clamp(1.9rem, 4.6vw, 3.6rem);
        line-height: 1.12;
        color: var(--ink);
        margin: 2rem 0 1.8rem;
        letter-spacing: 0.03em;
    }
    /* Antonio has no italic cut - keep the emphasis to colour
       so the browser does not fake a slant. */
    .doc-coldopen__lede .doc-em { font-style: normal; font-weight: 400; }
    /* Matches .doc-nav__link in Navigation.svelte (1.125rem). */
    .doc-coldopen__sub {
        font-size: 1.125rem;
        line-height: 1.6;
        max-width: 52ch;
        margin-inline: auto;
    }


    /* ============================================================
       CHAPTERS
       ============================================================ */
    .doc-chapters { padding-block: clamp(4rem, 9vh, 8rem); border-top: 1px solid var(--line-soft); }
    .doc-chapter-list { list-style: none; margin: 0; padding: 0; }
    .doc-chapter-list li { border-top: 1px solid var(--line); }
    .doc-chapter-list li:last-child { border-bottom: 1px solid var(--line); }

    .doc-chapter {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: clamp(1.25rem, 4vw, 3.5rem);
        padding: clamp(1.5rem, 3.5vw, 2.6rem) 0;
        text-decoration: none;
        transition: padding-left 0.4s cubic-bezier(0.22,1,0.36,1);
    }
    .doc-chapter:hover { padding-left: clamp(0.5rem, 2vw, 1.75rem); }
    .doc-chapter__num {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.875rem;
        color: var(--ember);
        letter-spacing: 0.1em;
    }
    .doc-chapter__title {
        display: block;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.5rem, 3.4vw, 2.6rem);
        color: var(--ink);
        line-height: 1.1;
        transition: color 0.3s ease;
    }
    .doc-chapter:hover .doc-chapter__title { color: var(--ember-soft); }
    .doc-chapter__desc { display: block; color: var(--dim); font-size: 0.95rem; margin-top: 0.5rem; max-width: 60ch; }
    .doc-chapter__go {
        color: var(--dim);
        transition: transform 0.35s ease, color 0.3s ease;
    }
    .doc-chapter__go svg { width: 1.5rem; height: 1.5rem; }
    .doc-chapter:hover .doc-chapter__go { color: var(--ember); transform: translateX(8px); }

    /* ============================================================
       SEVEN SEALS — Filmstrip
       ============================================================ */
    /* Darker section. The light-to-dark fade is an eased S-curve split at its
       midpoint across the section boundary: the lighter neighbour paints the
       first half over its own closing padding, this section paints the second
       half over its opening padding (and the mirror image at the bottom).
       That keeps the long, seamless fade without adding any space between
       sections. If a neighbour changes, its half of the fade has to move
       with it - see .doc-coldopen and .doc-screening. */
    .doc-seals {
        padding-block: clamp(4rem, 9vh, 8rem);
        background: linear-gradient(180deg,
            color-mix(in oklab, var(--sec-dark) 50%, var(--sec-light)) calc(var(--sec-half) * 0),
            color-mix(in oklab, var(--sec-dark) 72%, var(--sec-light)) calc(var(--sec-half) * 0.24),
            color-mix(in oklab, var(--sec-dark) 87%, var(--sec-light)) calc(var(--sec-half) * 0.5),
            color-mix(in oklab, var(--sec-dark) 96%, var(--sec-light)) calc(var(--sec-half) * 0.76),
            var(--sec-dark) calc(var(--sec-half) * 1),
            var(--sec-dark) calc(100% - var(--sec-half) * 1),
            color-mix(in oklab, var(--sec-dark) 96%, var(--sec-light)) calc(100% - var(--sec-half) * 0.76),
            color-mix(in oklab, var(--sec-dark) 87%, var(--sec-light)) calc(100% - var(--sec-half) * 0.5),
            color-mix(in oklab, var(--sec-dark) 72%, var(--sec-light)) calc(100% - var(--sec-half) * 0.24),
            color-mix(in oklab, var(--sec-dark) 50%, var(--sec-light)) calc(100% - var(--sec-half) * 0));
    }
    /* Light theme: this section sits on the darker gold, where the brown
       text tones lose their contrast - pin every text colour here to black.
       The title is unaffected: it paints its own metallic gradient. */
    :global(:root[data-doc-theme='light']) .doc-seals {
        /* No pale highlight under the letters - it blurs black on gold. */
        --text-lift: none;
        text-shadow: none;
        --ink: #000;
        --muted: #000;
        --dim: #000;
        --ember: #000;
        --ember-soft: #000;
        --line: rgba(0, 0, 0, 0.45);
        --line-soft: rgba(0, 0, 0, 0.25);
    }
    .doc-seals__nav { display: flex; gap: 0.75rem; }
    .doc-round {
        width: 3rem; height: 3rem; border-radius: 999px;
        border: 1px solid var(--line);
        background: transparent; color: var(--ink);
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; transition: border-color 0.3s, color 0.3s, background 0.3s;
    }
    .doc-round svg { width: 1.1rem; height: 1.1rem; }
    .doc-round:hover { border-color: var(--ember); color: var(--ember); }

    .doc-filmstrip {
        display: flex;
        gap: clamp(1rem, 2.5vw, 2rem);
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding-bottom: 1.5rem;
        /* The strip bleeds to both screen edges, then re-creates the section
           gutter with its own padding so the first card lines up with the
           headings above it. Mandatory snapping measures from the padding-box
           edge, so without a matching scroll-padding it snaps the first card
           flush to the screen and swallows that left gutter on load. */
        margin-inline: calc(-1 * clamp(1.5rem, 6vw, 7rem));
        padding-inline: clamp(1.5rem, 6vw, 7rem);
        scroll-padding-inline: clamp(1.5rem, 6vw, 7rem);
    }
    .doc-still {
        flex: 0 0 auto;
        display: block;
        width: clamp(260px, 70vw, 400px);
        scroll-snap-align: start;
        text-decoration: none;
        color: inherit;
    }
    /* The strip scrolls, so a card reached by keyboard has to bring itself
       into view with room to spare rather than sitting half-clipped. */
    .doc-still:focus-visible {
        outline: 2px solid var(--ember);
        outline-offset: 6px;
    }
    .doc-still__frame {
        position: relative;
        aspect-ratio: 4 / 3;
        overflow: hidden;
        border: 1px solid var(--line);
        margin-bottom: 1.4rem;
    }
    .doc-still__img {
        width: 100%; height: 100%; object-fit: cover;
        filter: grayscale(0.55) contrast(1.06) brightness(0.85);
        transition: filter 0.6s ease, transform 0.9s ease;
    }
    .doc-still:hover .doc-still__img { filter: grayscale(0) contrast(1.05) brightness(1); transform: scale(1.04); }
    /* The timecode sits on the photo, over its own dark scrim, so its text
       stays light in both themes rather than following --ink. */
    .doc-still__tc {
        position: absolute;
        left: 0.85rem; bottom: 0.7rem;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.625rem; letter-spacing: 0.2em;
        color: #f1ebe0;
        background: rgba(11,11,13,0.78);
        padding: 0.3rem 0.55rem;
        backdrop-filter: blur(4px);
    }
    .doc-still__title {
        display: flex;
        align-items: baseline;
        gap: 0.6rem;
        /* Same condensed caps as the hero logline (.doc-hero__logline). */
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        line-height: 1.2;
        font-size: clamp(1.4rem, 2.5vw, 1.9rem);
        margin-bottom: 0.7rem;
        transition: color 0.3s ease;
    }
    .doc-still:hover .doc-still__title { color: var(--ember); }
    /* Holds its place when hidden, so the title does not shift on hover. */
    .doc-still__go {
        flex: none;
        width: 1rem;
        height: 1rem;
        opacity: 0;
        transform: translateX(-4px);
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    .doc-still:hover .doc-still__go,
    .doc-still:focus-visible .doc-still__go { opacity: 1; transform: none; }
    .doc-still__body { font-size: 1.0625rem; line-height: 1.6; color: var(--muted); }
    /* The strip scrolls sideways, so the way onward sits under it rather than
       at its end, where it would be hidden until the last card is reached. */
    .doc-seals__more { margin-top: clamp(1.5rem, 3vw, 2.5rem); }

    /* ============================================================
       SCREENING ROOM
       ============================================================ */
    .doc-screening {
        padding-block: clamp(4rem, 9vh, 8rem);
        /* Second half of the fade out of the darker section above. */
        background: linear-gradient(180deg,
            color-mix(in oklab, var(--sec-dark) 50%, var(--sec-light)) calc(var(--sec-half) * 0.00),
            color-mix(in oklab, var(--sec-dark) 28%, var(--sec-light)) calc(var(--sec-half) * 0.24),
            color-mix(in oklab, var(--sec-dark) 13%, var(--sec-light)) calc(var(--sec-half) * 0.50),
            color-mix(in oklab, var(--sec-dark) 4%, var(--sec-light)) calc(var(--sec-half) * 0.76),
            var(--sec-light) calc(var(--sec-half) * 1.00));
    }
    .doc-screening__grid {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        gap: clamp(2rem, 4vw, 4rem);
        align-items: start;
    }
    .doc-player {
        position: relative;
        display: block; width: 100%;
        aspect-ratio: 16 / 9;
        border: 1px solid var(--line);
        overflow: hidden;
        cursor: pointer;
        padding: 0; background: var(--bg-2);
    }
    .doc-player__img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.7) saturate(0.85); transition: transform 0.9s ease, filter 0.5s ease; }
    .doc-player:hover .doc-player__img { transform: scale(1.04); filter: brightness(0.55); }
    .doc-player__veil { position: absolute; inset: 0; background: linear-gradient(to top, rgba(11,11,13,0.85), transparent 60%); }
    .doc-play {
        position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
        width: 5rem; height: 5rem; border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.4);
        background: rgba(255,255,255,0.08);
        backdrop-filter: blur(6px);
        display: flex; align-items: center; justify-content: center;
        color: #fff; transition: transform 0.4s ease, background 0.4s ease;
    }
    .doc-play svg { width: 2rem; height: 2rem; margin-left: 0.2rem; }
    .doc-player:hover .doc-play { transform: translate(-50%,-50%) scale(1.1); background: var(--ember); border-color: var(--ember); color: #160d07; }
    .doc-player__meta { position: absolute; left: 1.5rem; bottom: 1.4rem; text-align: left; display: flex; flex-direction: column; gap: 0.5rem; }
    .doc-player__name { font-family: 'Newsreader', serif; font-size: 1.6rem; color: #fff; }

    .doc-playlist { display: flex; flex-direction: column; gap: 1.5rem; }
    .doc-playlist__intro { font-family: 'Newsreader', serif; font-style: italic; font-size: 1.2rem; color: var(--ink); line-height: 1.5; }
    .doc-playlist ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
    .doc-playlist li { border-top: 1px solid var(--line); }
    .doc-track {
        display: flex; align-items: center; gap: 1rem; width: 100%;
        padding: 0.9rem 0; background: transparent; border: none; cursor: pointer; text-align: left;
        transition: padding-left 0.35s ease;
    }
    .doc-track:hover { padding-left: 0.6rem; }
    .doc-track__thumb { position: relative; flex: 0 0 auto; width: 6rem; height: 3.6rem; overflow: hidden; background: var(--bg-3); }
    .doc-track__thumb img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.75); transition: filter 0.4s; }
    .doc-track:hover .doc-track__thumb img { filter: brightness(1); }
    .doc-track__play { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s; color: #fff; }
    .doc-track__play svg { width: 1.2rem; height: 1.2rem; }
    .doc-track:hover .doc-track__play { opacity: 1; }
    .doc-track__text { display: flex; flex-direction: column; gap: 0.3rem; }
    .doc-track__name { font-family: 'Newsreader', serif; font-size: 1.1rem; color: var(--ink); transition: color 0.3s; }
    .doc-track:hover .doc-track__name { color: var(--ember-soft); }

    /* ============================================================
       END CARD
       ============================================================ */
    .doc-endcard {
        padding-block: clamp(6rem, 14vh, 11rem);
        /* Last section: melts into the footer's ground rather than stopping
           against it. */
        background: linear-gradient(180deg,
            var(--sec-light) calc(100% - var(--sec-blend)),
            color-mix(in oklab, var(--doc-bg-2) 4%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.12),
            color-mix(in oklab, var(--doc-bg-2) 13%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.25),
            color-mix(in oklab, var(--doc-bg-2) 28%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.38),
            color-mix(in oklab, var(--doc-bg-2) 50%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.5),
            color-mix(in oklab, var(--doc-bg-2) 72%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.62),
            color-mix(in oklab, var(--doc-bg-2) 87%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.75),
            color-mix(in oklab, var(--doc-bg-2) 96%, var(--sec-light)) calc(100% - var(--sec-blend) + var(--sec-blend) * 0.88),
            var(--doc-bg-2) 100%);
        text-align: center;
        display: flex; flex-direction: column; align-items: center; gap: 1.6rem;
    }
    /* Centred: slant about the middle, and pad the left by one tracking
       step to cancel the trailing letter-space that pulls it off-centre. */
    .doc-endcard__title {
        margin: 0.5rem 0 0.5rem;
        padding-left: 0.32em;
        transform-origin: center bottom;
    }

    /* ============================================================
       MODAL
       ============================================================ */
    .doc-modal { position: fixed; inset: 0; z-index: 80; display: flex; align-items: center; justify-content: center; padding: 1.5rem; }
    .doc-modal__backdrop { position: absolute; inset: 0; background: rgba(5,5,7,0.94); backdrop-filter: blur(8px); border: none; cursor: pointer; }
    .doc-modal__inner { position: relative; z-index: 1; width: 100%; max-width: 64rem; }
    .doc-modal__close {
        position: absolute; top: -2.6rem; right: 0;
        background: none; border: none; cursor: pointer;
        font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
        color: var(--ink); transition: color 0.3s;
    }
    .doc-modal__close:hover { color: var(--ember); }
    .doc-modal__frame { aspect-ratio: 16 / 9; background: #000; overflow: hidden; border: 1px solid var(--line); }
    .doc-modal__frame iframe { width: 100%; height: 100%; border: 0; }
    .doc-modal__title { margin-top: 1rem; font-size: 1.2rem; color: var(--ink); }

    .no-scrollbar::-webkit-scrollbar { height: 4px; }
    .no-scrollbar::-webkit-scrollbar-thumb { background: var(--line); border-radius: 3px; }
    .no-scrollbar { scrollbar-width: thin; scrollbar-color: var(--line) transparent; }

    /* ============================================================
       RESPONSIVE
       ============================================================ */
    @media (max-width: 900px) {
        .doc-screening__grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
        .doc-chapter { grid-template-columns: auto 1fr; }
        .doc-chapter__go { display: none; }
    }
    /* ---------- Loading skeleton (screening room) ---------- */
    .doc-skel {
        background: var(--bg-3);
        animation: docSkel 1.4s ease-in-out infinite;
    }
    .doc-skel--line { display: block; height: 0.7rem; max-width: 100%; border-radius: 2px; }
    .doc-track--skel { cursor: default; }
    .doc-track--skel:hover { padding-left: 0; }
    @keyframes docSkel { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }

    @media (prefers-reduced-motion: reduce) {
        .doc-skel { animation: none; }
        .doc-hero__img { animation: none; transform: none; }
        .doc-scrollcue__line { animation: none; }
        /* The arrow still appears on hover — it just stops sliding in. */
        .doc-still__go { transition: none; transform: none; }
        .doc-still__img { transition: none; }
        .doc-still:hover .doc-still__img { transform: none; }
    }
</style>
