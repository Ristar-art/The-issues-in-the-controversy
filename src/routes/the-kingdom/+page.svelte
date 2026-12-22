<script>
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import HeroExpand from '$lib/components/HeroExpand.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import VerseRefs from '$lib/components/VerseRefs.svelte';
    import { SITE_URL, absolute } from '$lib/seo';
    import { KINGDOM_STUDY, KINGDOM_HREF, GOSPEL_HREF, GOSPEL_OF_THE_KINGDOM } from '$lib/data/the-kingdom.js';
    import { ASPECTS, PARABLES, parablesFor } from '$lib/data/kingdom-parables.js';

    // The hub of the kingdom study, laid out like the Foundations page: the
    // argument for what the kingdom is and when it was established, then the
    // parables grouped by the aspect of the kingdom each one describes, then
    // the good news itself, which has its own page.
    const study = KINGDOM_STUDY;
    const sections = (study.sections ?? []).filter((s) => s.heading);

    /** @param {string} heading */
    function anchor(heading) {
        return heading
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    /** @param {number} i */
    const pad = (i) => String(i).padStart(2, '0');

    // Same reveal as the Foundations page, so the studies share one rhythm.
    /** @param {HTMLElement} node */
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
        }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
        io.observe(node);
        return { destroy() { io.disconnect(); } };
    }

    // Extruded side of the "Kingdom" wordmark - the same construction as
    // "Foundations" and the landing hero's "Heaven".
    const DEPTH_FROM = [0x4d, 0x2a, 0x09];
    const DEPTH_TO = [0xf2, 0xc2, 0x60];
    const titleDepth = Array.from({ length: 18 }, (_, i) => {
        const t = i / 17;
        const hex = DEPTH_FROM.map((from, c) =>
            Math.round(from + (DEPTH_TO[c] - from) * t).toString(16).padStart(2, '0')
        ).join('');
        return { step: 18 - i, color: `#${hex}` };
    });

    const jsonld = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: study.title,
                description: study.summary,
                image: absolute(study.hero.src),
                articleSection: "Christ's Kingdom",
                publisher: { '@id': `${SITE_URL}/#organization` },
                hasPart: PARABLES.map((p) => ({
                    '@type': 'Article',
                    headline: `The Parable of ${p.name.replace(/^The /, 'the ')}`,
                    url: absolute(`${KINGDOM_HREF}/${p.slug}`)
                }))
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
                    { '@type': 'ListItem', position: 2, name: 'The Kingdom', item: absolute(KINGDOM_HREF) }
                ]
            },
            {
                '@type': 'FAQPage',
                mainEntity: [
                    {
                        '@type': 'Question',
                        name: study.question,
                        acceptedAnswer: { '@type': 'Answer', text: study.answer }
                    }
                ]
            }
        ]
    };
</script>

<Seo
    title="The Kingdom of God — What It Is, and When It Was Established"
    description={study.answer}
    keywords={`${study.keywords}, parables of the kingdom, kingdom of heaven is like`}
    image={study.hero.src}
    type="article"
    {jsonld}
/>

<div class="doc-kd">
    <main>
        <!-- ============================== HERO ============================== -->
        <section class="doc-kd__hero">
            <img class="doc-kd__hero-img" src={study.hero.src} alt={study.hero.alt} fetchpriority="high" />
            <span class="doc-kd__hero-veil" aria-hidden="true"></span>

            <div class="doc-kd__hero-text">
                <p class="doc-kd__eyebrow"><LinkedText text={study.eyebrow} /></p>
                <h1 class="doc-kd__title" aria-label="The Kingdom">
                    <span class="doc-kd__title-the" aria-hidden="true">The</span>
                    <span class="doc-kd__wordmark" aria-hidden="true">
                        {#each titleDepth as slice (slice.step)}
                            <span class="doc-kd__wordmark-depth" style="--step:{slice.step}; --c:{slice.color}">Kingdom</span>
                        {/each}
                        <span class="doc-kd__wordmark-gold">Kingdom</span>
                        <span class="doc-kd__wordmark-face">Kingdom</span>
                    </span>
                </h1>
                <p class="doc-kd__lede"><LinkedText text={study.subtitle} /></p>
            </div>

            <HeroExpand src={study.hero.src} alt={study.hero.alt} caption={study.hero.caption} />
        </section>

        <InShort />

        <!-- =========================== THE QUESTION ========================== -->
        <section class="doc-kd__whole" use:reveal>
            <div>
                <p class="doc-kd__eyebrow">The question</p>
                <h2 class="doc-kd__h2"><LinkedText text={study.question} /></h2>
                <p class="doc-kd__body doc-kd__body--gap"><LinkedText text={study.summary} /></p>
                <ul class="doc-kd__chips" aria-label="What the kingdom has been mistaken for">
                    {#each study.misreadings ?? [] as item}
                        <li><LinkedText text={item} /></li>
                    {/each}
                </ul>
            </div>
            <div class="doc-kd__thesis">
                <p class="doc-kd__thesis-line"><LinkedText text={study.thesis} /></p>
                <p class="doc-kd__thesis-note"><LinkedText text={study.thesisNote} /></p>
            </div>
        </section>

        <!-- ====================== THE ANSWER + CONTENTS ====================== -->
        <section class="doc-kd__frame" use:reveal>
            <div class="doc-kd__frame-text">
                <p class="doc-kd__eyebrow">The answer Jesus gave</p>
                <blockquote class="doc-kd__quote">
                    <p>“<LinkedText text={study.passage} />”</p>
                    <cite><VerseRefs refs={study.passageCite} /></cite>
                </blockquote>
                <p class="doc-kd__body"><LinkedText text={study.answer} /></p>
            </div>

            <nav class="doc-kd__contents" aria-label="The study">
                <p class="doc-kd__label">The argument, step by step</p>
                <ol>
                    {#each sections as section, i}
                        <li>
                            <a href="#{anchor(section.heading)}">
                                <span class="doc-kd__qn">{pad(i + 1)}</span>
                                <span class="doc-kd__qt">{section.heading}</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m0 0l-6-6m6 6l6-6" />
                                </svg>
                            </a>
                        </li>
                    {/each}
                    <li>
                        <a href="#parables">
                            <span class="doc-kd__qn">→</span>
                            <span class="doc-kd__qt">The parables of the kingdom</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m0 0l-6-6m6 6l6-6" />
                            </svg>
                        </a>
                    </li>
                </ol>
            </nav>
        </section>

        <!-- ========================= THE ARGUMENT ========================== -->
        {#each sections as section, i}
            <section
                class="doc-kd__sec"
                class:doc-kd__sec--alt={i % 2 === 1}
                id={anchor(section.heading)}
                use:reveal
            >
                <header class="doc-kd__sec-head">
                    <p class="doc-kd__q">{pad(i + 1)} · The kingdom</p>
                    <h2 class="doc-kd__h2"><LinkedText text={section.heading} /></h2>
                </header>

                <div class:doc-kd__split={!!section.quote}>
                    <div class="doc-kd__stack">
                        {#if section.paragraphs?.length > 1}
                            <p class="doc-kd__body"><LinkedText text={section.paragraphs[0]} /></p>
                            <Fold about={section.heading ?? ''}>
                                <div class="doc-kd__stack">
                                    {#each section.paragraphs.slice(1) as paragraph}
                                        <p class="doc-kd__body"><LinkedText text={paragraph} /></p>
                                    {/each}
                                </div>
                            </Fold>
                        {:else}
                            {#each section.paragraphs ?? [] as paragraph}
                                <p class="doc-kd__body"><LinkedText text={paragraph} /></p>
                            {/each}
                        {/if}
                    </div>
                    {#if section.quote}
                        <blockquote class="doc-kd__pull">
                            <p>“<LinkedText text={section.quote.text} />”</p>
                            {#if section.quote.cite}
                                <cite><VerseRefs refs={section.quote.cite} /></cite>
                            {/if}
                        </blockquote>
                    {/if}
                </div>
                <span class="doc-kd__ghost" aria-hidden="true">{pad(i + 1)}</span>
            </section>
        {/each}

        <!-- ========================== THE PARABLES ========================== -->
        <section class="doc-kd__parables" id="parables" use:reveal>
            <header class="doc-kd__sec-head">
                <p class="doc-kd__eyebrow">In his own words</p>
                <h2 class="doc-kd__h2">The kingdom of heaven <span class="doc-kd__em">is like…</span></h2>
                <p class="doc-kd__lede doc-kd__lede--page">
                    Jesus never described the kingdom as a territory on a map. He told parables - and each one
                    opens a different side of the same kingdom. Choose one to read its study.
                </p>
            </header>

            {#each ASPECTS as aspect, a}
                <div class="doc-kd__aspect" id={aspect.id}>
                    <div class="doc-kd__aspect-head">
                        <span class="doc-kd__num">Aspect {pad(a + 1)}</span>
                        <h3 class="doc-kd__aspect-title"><LinkedText text={aspect.title} /></h3>
                        <p class="doc-kd__body"><LinkedText text={aspect.lede} /></p>
                    </div>
                    <ul class="doc-kd__cards">
                        {#each parablesFor(aspect.id) as parable}
                            <li>
                                <a class="doc-kd__card" href="{KINGDOM_HREF}/{parable.slug}">
                                    <span class="doc-kd__card-ref">{parable.reference.split(' · ')[0]}</span>
                                    <span class="doc-kd__card-title">{parable.name}</span>
                                    <span class="doc-kd__card-note">{parable.summary}</span>
                                    <span class="doc-kd__card-go">
                                        Read the parable
                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                                        </svg>
                                    </span>
                                </a>
                            </li>
                        {/each}
                    </ul>
                </div>
            {/each}
        </section>

        <!-- ====================== THE GOSPEL OF THE KINGDOM =================== -->
        <section class="doc-kd__gospel" use:reveal>
            <p class="doc-kd__eyebrow">The message before the end</p>
            <blockquote class="doc-kd__gospel-quote">
                <p>“<LinkedText text={GOSPEL_OF_THE_KINGDOM.passage} />”</p>
                <cite><VerseRefs refs={GOSPEL_OF_THE_KINGDOM.passageCite} /></cite>
            </blockquote>
            <p class="doc-kd__body">
                If the kingdom is the King ruling on the inside, what is the good news the world has to hear
                about it?
            </p>
            <a class="doc-kd__btn" href={GOSPEL_HREF}>
                {GOSPEL_OF_THE_KINGDOM.title}
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                </svg>
            </a>
        </section>

        <!-- ======================== CARRY FORWARD =========================== -->
        <section class="doc-kd__carry" use:reveal>
            <div>
                <p class="doc-kd__eyebrow">What the answer rests on</p>
                <h2 class="doc-kd__h2">The kingdom <span class="doc-kd__em">has come.</span></h2>
                {#if study.questions?.length}
                    <p class="doc-kd__label doc-kd__label--gap">Questions to carry further</p>
                    <ol class="doc-kd__questions">
                        {#each study.questions as question}
                            <li><LinkedText text={question} /></li>
                        {/each}
                    </ol>
                {/if}
            </div>

            <ol class="doc-kd__takeaways">
                {#each study.keyPoints ?? [] as point, i}
                    <li>
                        <span class="doc-kd__num">{pad(i + 1)}</span>
                        <span><LinkedText text={point} /></span>
                    </li>
                {/each}
            </ol>
        </section>

        <!-- ============================== NEXT ============================== -->
        <section class="doc-kd__next">
            <p class="doc-kd__eyebrow">Build on it</p>
            <ul class="doc-kd__nextlist">
                {#each study.related ?? [] as link}
                    <li>
                        <a href={link.href} class="doc-kd__nextlink">
                            <span class="doc-kd__next-label">
                                {link.label}
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                                </svg>
                            </span>
                            {#if link.note}<span class="doc-kd__next-note">{link.note}</span>{/if}
                        </a>
                    </li>
                {/each}
            </ul>
        </section>
    </main>
</div>

<style>
    /* Mirrors .doc-fd on the Foundations page - keep the two in step. */
    .doc-kd {
        --nav-h: 5.2rem;
        --gutter: clamp(1.5rem, 6vw, 7rem);
        --doc-bg: #2a1670;
        --doc-bg-2: #140836;
        --doc-bg-3: #1e0e50;
        min-height: 100vh;
        background: var(--doc-bg);
        color: var(--doc-ink);
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
        overflow-x: clip;
    }
    :global(:root[data-doc-theme='light']) .doc-kd {
        --doc-bg: #f3cf7a;
        --doc-bg-2: #e6ba5c;
        --doc-bg-3: #d9a94a;
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-dim: #4a3a1c;
        --doc-ember: #7a3410;
        --doc-ember-soft: #6a2c0c;
        --doc-line: rgba(31, 22, 8, 0.3);
        --doc-line-soft: rgba(31, 22, 8, 0.18);
    }
    .doc-kd :where(h1, h2, h3) {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        color: var(--doc-ink);
        letter-spacing: -0.018em;
        line-height: 1.05;
        margin: 0;
    }
    .doc-kd :where(h2, h3) {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        line-height: 1.18;
    }
    .doc-kd :where(h1, h2, h3) .doc-kd__em { font-style: normal; font-weight: inherit; }

    main > section { transition: opacity 0.8s ease, transform 0.8s ease; }
    main > section:not(.doc-kd__hero):not(.doc-kd__next):not(:global(.is-in)) {
        opacity: 0;
        transform: translateY(24px);
    }

    /* ------------------------------ Shared type ------------------------------ */
    .doc-kd__eyebrow {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.34em;
        text-transform: uppercase;
        color: var(--doc-ember);
        margin: 0 0 1.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.85rem;
    }
    .doc-kd__eyebrow::before {
        content: '';
        width: 28px;
        height: 1px;
        background: var(--doc-ember);
        opacity: 0.7;
    }
    .doc-kd__em { font-style: italic; font-weight: 300; color: var(--doc-ember-soft); }
    .doc-kd__h2 {
        font-size: clamp(1.9rem, 4.2vw, 3.1rem);
        line-height: 1.18 !important;
    }
    .doc-kd__lede {
        font-size: clamp(1rem, 1.6vw, 1.2rem);
        color: var(--doc-muted);
        max-width: 44rem;
        line-height: 1.7;
        margin: 0;
    }
    .doc-kd__lede--page { margin-top: 1.25rem; }
    .doc-kd__body {
        font-size: clamp(0.98rem, 1.4vw, 1.08rem);
        line-height: 1.8;
        color: var(--doc-muted);
        margin: 0;
        max-width: 40rem;
    }
    .doc-kd__body--gap { margin-top: 1.5rem; }
    .doc-kd__label {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin: 0 0 1.25rem;
    }
    .doc-kd__label--gap { margin-top: 2.5rem; }
    .doc-kd__num {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-ember);
        display: block;
    }
    .doc-kd cite {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        font-style: normal;
        color: var(--doc-dim);
    }
    .doc-kd__pull,
    .doc-kd__quote {
        margin: 0;
        padding-left: clamp(1rem, 2vw, 1.5rem);
        border-left: 3px solid var(--doc-ember);
        align-self: start;
    }
    .doc-kd__pull p,
    .doc-kd__quote p {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.1rem, 2.2vw, 1.45rem);
        line-height: 1.45;
        color: var(--doc-ink);
        margin: 0 0 0.75rem;
    }
    .doc-kd__quote p { font-size: clamp(1.2rem, 2.6vw, 1.75rem); line-height: 1.4; }

    /* --------------------------------- Hero --------------------------------- */
    .doc-kd__hero {
        position: relative;
        display: flex;
        align-items: center;
        min-height: 100svh;
        padding-top: var(--nav-h);
        overflow: hidden;
        border-bottom: 1px solid var(--doc-line);
    }
    .doc-kd__hero:hover :global(.hero-expand__hint) { opacity: 1; transform: none; }
    .doc-kd__hero-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: grayscale(0.35) contrast(1.06) brightness(0.62);
        z-index: 0;
    }
    .doc-kd__hero-veil { position: absolute; inset: 0; z-index: 1; background: none; }
    .doc-kd__hero-text {
        position: relative;
        z-index: 2;
        max-width: 48rem;
        padding: clamp(2.5rem, 7vw, 5rem) var(--gutter) clamp(3.5rem, 7vw, 5rem);
    }
    /* Title lockup - mirrors .doc-fd__title on the Foundations page. */
    .doc-kd__title {
        --eg: clamp(3rem, 17vw, 9.5rem);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: calc(var(--eg) * 0.09);
        font-size: var(--eg);
        letter-spacing: 0 !important;
        line-height: 1 !important;
        margin-bottom: 1.75rem !important;
    }
    .doc-kd__title-the {
        font-family: 'Cinzel', 'Trajan Pro', Georgia, serif;
        font-weight: 700;
        font-size: calc(var(--eg) * 0.24);
        letter-spacing: 0.55em;
        text-transform: uppercase;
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
    /* In the Avengers face only capitals carry the emblem - keep source case. */
    .doc-kd__wordmark {
        display: inline-grid;
        font-family: 'Avengers', 'Anton', 'Impact', 'Haettenschweiler', sans-serif;
        font-weight: 400;
        text-transform: none;
        letter-spacing: 0.015em;
        line-height: 1.05;
        white-space: nowrap;
        transform: skewX(-11deg);
        transform-origin: left bottom;
        filter:
            drop-shadow(0 0.04em 0.05em rgba(0, 0, 0, 0.55))
            drop-shadow(0 0 0.22em rgba(110, 70, 255, 0.45));
    }
    .doc-kd__wordmark > span {
        grid-area: 1 / 1;
        position: relative;
        padding: 0.25em 0.32em 0.36em 0.2em;
        margin: -0.25em -0.2em -0.2em -0.12em;
    }
    .doc-kd__wordmark-depth {
        color: var(--c);
        -webkit-text-stroke: 0.05em var(--c);
        translate: calc(var(--step) * 0.004em) calc(var(--step) * 0.004em);
    }
    .doc-kd__wordmark-gold {
        -webkit-text-stroke: 0.05em transparent;
        background: linear-gradient(180deg,
            #fff3ff 0%, #ffecdf 12%, #e57523 30%, #b15311 46%, #7c4314 56%, #db812d 72%, #ffebd2 86%, #d45a23 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }
    .doc-kd__wordmark-face {
        background:
            linear-gradient(168deg, rgba(254, 243, 255, 0.6) 0%, rgba(171, 181, 252, 0.25) 36%, transparent 50%),
            linear-gradient(180deg,
                #7084fc 0%, #5e68f1 28%, #4453e2 50%, #5c2ba0 66%, #380f85 82%, #48103d 93%, #d8191e 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }
    .doc-kd__hero-text .doc-kd__title { color: #f1ebe0; }
    .doc-kd__hero-text .doc-kd__eyebrow { color: #d97a43; }
    .doc-kd__hero-text .doc-kd__eyebrow::before { background: #d97a43; }
    .doc-kd__hero-text .doc-kd__lede { color: rgba(241, 235, 224, 0.95); }
    .doc-kd__hero-text .doc-kd__eyebrow,
    .doc-kd__hero-text .doc-kd__lede {
        text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.95),
            0 0 6px rgba(0, 0, 0, 0.8),
            0 2px 18px rgba(0, 0, 0, 0.7);
    }
    @media (max-width: 700px) {
        .doc-kd__hero-text { padding-bottom: 6rem; }
    }

    /* ------------------------------ The question ----------------------------- */
    .doc-kd__whole {
        display: grid;
        gap: clamp(2rem, 5vw, 4rem);
        padding: clamp(3rem, 7vw, 5rem) var(--gutter);
        border-bottom: 1px solid var(--doc-line);
    }
    @media (min-width: 960px) {
        .doc-kd__whole { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); align-items: center; }
    }
    .doc-kd__chips {
        list-style: none;
        margin: 1.75rem 0 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
    }
    .doc-kd__chips li {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-dim);
        border: 1px dashed var(--doc-line);
        border-radius: 2px;
        padding: 0.55rem 0.8rem;
        text-decoration: line-through;
        text-decoration-color: var(--doc-ember);
    }
    .doc-kd__thesis {
        padding-left: clamp(1rem, 2.5vw, 2rem);
        border-left: 3px solid var(--doc-ember);
    }
    .doc-kd__thesis-line {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(2rem, 5vw, 3.6rem);
        line-height: 1.02;
        letter-spacing: -0.018em;
        color: var(--doc-ink);
        margin: 0 0 1rem;
    }
    .doc-kd__thesis-note {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.05rem, 1.8vw, 1.3rem);
        line-height: 1.5;
        color: var(--doc-ember-soft);
        margin: 0;
    }

    /* -------------------------- The answer + contents ------------------------ */
    .doc-kd__frame {
        display: grid;
        gap: clamp(2.5rem, 5vw, 4.5rem);
        padding: clamp(3rem, 7vw, 5rem) var(--gutter);
        background: var(--doc-bg-2);
        border-bottom: 1px solid var(--doc-line);
    }
    @media (min-width: 960px) {
        .doc-kd__frame { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
    }
    .doc-kd__frame-text { display: grid; gap: 1.75rem; align-content: start; }
    .doc-kd__frame-text .doc-kd__eyebrow { margin-bottom: 0; }
    .doc-kd__contents ol { list-style: none; margin: 0; padding: 0; }
    .doc-kd__contents a {
        display: grid;
        grid-template-columns: 2rem minmax(0, 1fr) auto;
        gap: 1rem;
        align-items: baseline;
        padding: 1rem 0;
        border-top: 1px solid var(--doc-line);
        color: var(--doc-ink);
        text-decoration: none;
        transition: border-color 0.3s ease, color 0.3s ease;
    }
    .doc-kd__contents li:last-child a { border-bottom: 1px solid var(--doc-line); }
    .doc-kd__contents a:hover,
    .doc-kd__contents a:focus-visible { border-top-color: var(--doc-ember); color: var(--doc-ember-soft); }
    .doc-kd__qn {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.2em;
        color: var(--doc-ember);
    }
    .doc-kd__qt {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.05rem, 1.8vw, 1.2rem);
        line-height: 1.4;
    }
    .doc-kd__contents svg {
        width: 0.9rem;
        height: 0.9rem;
        color: var(--doc-dim);
        align-self: center;
        transition: transform 0.3s ease, color 0.3s ease;
    }
    .doc-kd__contents a:hover svg { transform: translateY(3px); color: var(--doc-ember); }

    /* ------------------------------ The argument ----------------------------- */
    .doc-kd__sec {
        position: relative;
        padding: clamp(3.5rem, 8vw, 6rem) var(--gutter);
        border-bottom: 1px solid var(--doc-line);
        scroll-margin-top: var(--nav-h);
        overflow: hidden;
    }
    .doc-kd__sec--alt { background: var(--doc-bg-2); }
    .doc-kd__sec > :not(.doc-kd__ghost) { position: relative; z-index: 1; }
    .doc-kd__sec-head { max-width: 46rem; margin-bottom: clamp(2rem, 5vw, 3.5rem); }
    .doc-kd__q {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.2em;
        line-height: 1.7;
        text-transform: uppercase;
        color: var(--doc-ember);
        margin: 0 0 1.25rem;
    }
    .doc-kd__ghost {
        position: absolute;
        top: clamp(1rem, 3vw, 2rem);
        right: clamp(0.5rem, 3vw, 3rem);
        z-index: 0;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(7rem, 20vw, 16rem);
        line-height: 1;
        color: var(--doc-ink);
        opacity: 0.045;
        pointer-events: none;
        user-select: none;
    }
    .doc-kd__split { display: grid; gap: clamp(2rem, 5vw, 4rem); }
    @media (min-width: 960px) {
        .doc-kd__split { grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr); }
        .doc-kd__split .doc-kd__pull { position: sticky; top: calc(var(--nav-h) + 2rem); }
    }
    .doc-kd__stack { display: grid; gap: 1.35rem; align-content: start; }

    /* ------------------------------ The parables ----------------------------- */
    .doc-kd__parables {
        padding: clamp(3.5rem, 8vw, 6rem) var(--gutter);
        border-bottom: 1px solid var(--doc-line);
        scroll-margin-top: var(--nav-h);
        background:
            radial-gradient(70% 40% at 15% 0%, rgba(217, 122, 67, 0.1), transparent 70%),
            var(--doc-bg);
    }
    .doc-kd__aspect {
        display: grid;
        gap: clamp(1.25rem, 3vw, 2.5rem);
        padding: clamp(2rem, 4vw, 3rem) 0;
        border-top: 1px solid var(--doc-line);
        scroll-margin-top: var(--nav-h);
    }
    @media (min-width: 960px) {
        .doc-kd__aspect { grid-template-columns: minmax(0, 17rem) minmax(0, 1fr); }
    }
    .doc-kd__aspect-head { display: grid; gap: 0.75rem; align-content: start; }
    .doc-kd__aspect-title { font-size: clamp(1.4rem, 2.6vw, 1.9rem); line-height: 1.15 !important; }
    .doc-kd__cards {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 1rem;
    }
    @media (min-width: 700px) {
        .doc-kd__cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 1280px) {
        .doc-kd__cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    .doc-kd__cards li { display: flex; }
    .doc-kd__card {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        padding: clamp(1.25rem, 2.5vw, 1.75rem);
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        background: var(--doc-bg-2);
        text-decoration: none;
        transition: border-color 0.3s ease, transform 0.3s ease, background 0.3s ease;
    }
    .doc-kd__card:hover,
    .doc-kd__card:focus-visible {
        border-color: var(--doc-ember);
        transform: translateY(-3px);
        background: linear-gradient(180deg, rgba(217, 122, 67, 0.1), transparent 70%), var(--doc-bg-2);
    }
    .doc-kd__card-ref {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .doc-kd__card-title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.3rem, 2.2vw, 1.6rem);
        line-height: 1.15;
        color: var(--doc-ink);
    }
    .doc-kd__card-note { color: var(--doc-muted); line-height: 1.6; font-size: 0.95rem; flex: 1; }
    .doc-kd__card-go {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-dim);
        transition: color 0.3s ease;
    }
    .doc-kd__card-go svg { width: 0.85rem; height: 0.85rem; transition: transform 0.3s ease; }
    .doc-kd__card:hover .doc-kd__card-go { color: var(--doc-ember-soft); }
    .doc-kd__card:hover .doc-kd__card-go svg { transform: translateX(4px); }

    /* ------------------------- The gospel of the kingdom --------------------- */
    .doc-kd__gospel {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: clamp(4rem, 9vw, 7rem) var(--gutter);
        border-bottom: 1px solid var(--doc-line);
        background:
            radial-gradient(80% 60% at 50% 0%, rgba(217, 122, 67, 0.14), transparent 70%),
            var(--doc-bg-2);
    }
    .doc-kd__gospel-quote { margin: 0 0 2rem; max-width: 52rem; }
    .doc-kd__gospel-quote p {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.5rem, 3.6vw, 2.6rem);
        line-height: 1.3;
        color: var(--doc-ink);
        margin: 0 0 1.25rem;
    }
    .doc-kd__gospel .doc-kd__body { max-width: 34rem; }
    .doc-kd__btn {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        margin-top: 2.25rem;
        padding: 1rem 1.6rem;
        border: 1px solid var(--doc-ember);
        border-radius: 2px;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-ink);
        text-decoration: none;
        transition: background 0.3s ease, color 0.3s ease;
    }
    .doc-kd__btn svg { width: 1rem; height: 1rem; transition: transform 0.3s ease; }
    .doc-kd__btn:hover,
    .doc-kd__btn:focus-visible { background: var(--doc-ember); color: var(--doc-bg); }
    .doc-kd__btn:hover svg { transform: translateX(4px); }

    /* ----------------------------- Carry forward ----------------------------- */
    .doc-kd__carry {
        display: grid;
        gap: clamp(2rem, 5vw, 4rem);
        padding: clamp(3.5rem, 8vw, 6rem) var(--gutter);
        border-bottom: 1px solid var(--doc-line);
    }
    @media (min-width: 960px) {
        .doc-kd__carry { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); }
    }
    .doc-kd__questions {
        margin: 0;
        padding-left: 1.25rem;
        color: var(--doc-muted);
        line-height: 1.7;
        max-width: 28rem;
    }
    .doc-kd__questions li { margin-bottom: 0.85rem; padding-left: 0.35rem; }
    .doc-kd__questions li::marker { color: var(--doc-ember); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 0.8rem; }
    .doc-kd__takeaways { list-style: none; margin: 0; padding: 0; }
    .doc-kd__takeaways li {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 1.25rem;
        align-items: baseline;
        padding: 1.1rem 0;
        border-top: 1px solid var(--doc-line);
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.05rem, 1.8vw, 1.25rem);
        line-height: 1.5;
        color: var(--doc-ink);
    }
    .doc-kd__takeaways li:last-child { border-bottom: 1px solid var(--doc-line); }

    /* ---------------------------------- Next --------------------------------- */
    .doc-kd__next { padding: clamp(3rem, 6vw, 4.5rem) var(--gutter) clamp(4rem, 9vw, 7rem); }
    .doc-kd__nextlist { list-style: none; margin: 0; padding: 0; display: grid; }
    @media (min-width: 860px) {
        .doc-kd__nextlist { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(2rem, 4vw, 3rem); }
    }
    .doc-kd__nextlink {
        display: grid;
        gap: 0.45rem;
        padding: clamp(1.25rem, 2.5vw, 1.6rem) 0;
        border-top: 1px solid var(--doc-line);
        text-decoration: none;
        transition: border-color 0.35s ease;
    }
    .doc-kd__nextlink:hover { border-top-color: var(--doc-ember); }
    .doc-kd__next-label {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.3rem, 2.5vw, 1.7rem);
        color: var(--doc-ink);
        transition: color 0.3s ease;
    }
    .doc-kd__next-label svg { width: 1rem; height: 1rem; color: var(--doc-ember); transition: transform 0.3s ease; }
    .doc-kd__nextlink:hover .doc-kd__next-label { color: var(--doc-ember-soft); }
    .doc-kd__nextlink:hover .doc-kd__next-label svg { transform: translateX(4px); }
    .doc-kd__next-note { color: var(--doc-muted); line-height: 1.6; }

    @media (prefers-reduced-motion: reduce) {
        .doc-kd :where(a, svg, section, li) { transition: none !important; }
    }
</style>
