<script>
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import HeroExpand from '$lib/components/HeroExpand.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import VerseRefs from '$lib/components/VerseRefs.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { SITE_URL, absolute } from '$lib/seo';

    // The article layout used under /the-kingdom: the gospel of the kingdom
    // and every parable page. Laid out like a trumpet study: the passage,
    // then the argument in order.
    /** @typedef {{ href: string, dir: string, title: string }} WalkLink */
    /**
     * @type {{
     *   study: any,
     *   path: string,
     *   section?: string,
     *   within?: { href: string, label: string },
     *   walk?: { back?: WalkLink | null, next?: WalkLink | null },
     *   pending?: string,
     *   picture?: boolean,
     *   book?: { title: string, author: string, href: string } | null
     * }}
     */
    let {
        study,
        path,
        section = "Christ's Kingdom",
        within = { href: '/the-kingdom', label: 'The kingdom of God' },
        walk = {},
        pending = '',
        picture = true,
        book = null
    } = $props();

    const sections = $derived(study.sections ?? []);

    // Section headings double as anchors for the aside's contents list.
    /** @param {string} heading */
    function anchor(heading) {
        return heading
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    const jsonld = $derived({
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: study.title,
                description: study.summary,
                image: absolute(study.hero.src),
                articleSection: section,
                isPartOf: { '@type': 'WebPage', '@id': absolute('/the-kingdom') },
                publisher: { '@id': `${SITE_URL}/#organization` }
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
                    { '@type': 'ListItem', position: 2, name: 'The Kingdom', item: absolute('/the-kingdom') },
                    { '@type': 'ListItem', position: 3, name: study.title, item: absolute(path) }
                ]
            },
            // A page that answers one question says so in a form a search
            // engine can read back.
            ...(study.answer
                ? [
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
                : [])
        ]
    });
</script>

<Seo
    title={study.title}
    description={study.summary}
    keywords={study.keywords}
    image={study.hero.src}
    type="article"
    {jsonld}
/>

<div class="doc-sd">
    <article>
        <!-- ============================= HERO ============================= -->
        <header class="doc-sd__hero" class:doc-sd__hero--plain={!picture}>
            {#if picture}
                <img
                    class="doc-sd__hero-img"
                    src={study.hero.src}
                    alt={study.hero.alt}
                    fetchpriority="high"
                />
                <span class="doc-sd__hero-veil" aria-hidden="true"></span>

                <HeroExpand src={study.hero.src} alt={study.hero.alt} caption={study.hero.caption} />
            {/if}

            <div class="doc-sd__hero-text">
                <nav class="doc-sd__crumbs" aria-label="Breadcrumb">
                    <a href="/the-kingdom">The Kingdom</a>
                    <span aria-hidden="true">·</span>
                    <span><LinkedText text={study.eyebrow} /></span>
                </nav>

                <p class="doc-sd__eyebrow"><VerseRefs refs={study.reference} /></p>
                <h1 class="doc-sd__title"><LinkedText text={study.question} /></h1>
                <p class="doc-sd__lede"><LinkedText text={study.subtitle} /></p>
            </div>
        </header>

        <InShort />

        <!-- ============================= BODY ============================= -->
        <div class="doc-sd__body">
            <aside class="doc-sd__aside">
                <div class="doc-sd__meta">
                    <p class="doc-sd__meta-label">Passage</p>
                    <p class="doc-sd__meta-value"><VerseRefs refs={study.reference} /></p>
                </div>
                {#if study.answerShort}
                    <div class="doc-sd__meta">
                        <p class="doc-sd__meta-label">{study.answerLabel ?? 'The answer, in short'}</p>
                        <p class="doc-sd__meta-value"><LinkedText text={study.answerShort} /></p>
                    </div>
                {/if}
                {#if within}
                    <div class="doc-sd__meta">
                        <p class="doc-sd__meta-label">Within</p>
                        <p class="doc-sd__meta-value">
                            <a class="doc-sd__meta-link" href={within.href}>{within.label}</a>
                        </p>
                    </div>
                {/if}

                {#if sections.length}
                    <nav class="doc-sd__contents" aria-label="On this page">
                        <p class="doc-sd__meta-label">On this page</p>
                        {#each sections as section}
                            {#if section.heading}
                                <a href="#{anchor(section.heading)}">{section.heading}</a>
                            {/if}
                        {/each}
                    </nav>
                {/if}

                {#if study.related?.length}
                    <nav class="doc-sd__contents" aria-label="Further reading">
                        <p class="doc-sd__meta-label">Further reading</p>
                        {#each study.related as link}
                            <a href={link.href}>{link.label}</a>
                        {/each}
                    </nav>
                {/if}
            </aside>

            <div class="doc-sd__main">
                {#if study.passage}
                    <blockquote class="doc-sd__passage">
                        <p><LinkedText text={study.passage} /></p>
                        <cite><VerseRefs refs={study.passageCite ?? study.reference} /></cite>
                    </blockquote>
                {/if}

                {#if study.summary}
                    <p class="doc-sd__summary"><LinkedText text={study.summary} /></p>
                {/if}

                {#if pending && !sections.length}
                    <p class="doc-sd__pending"><LinkedText text={pending} /></p>
                {/if}

                {#each sections as section}
                    <section
                        class="doc-sd__section"
                        id={section.heading ? anchor(section.heading) : undefined}
                    >
                        {#if section.heading}
                            <h2 class="doc-sd__heading"><LinkedText text={section.heading} /></h2>
                        {/if}
                        {#if section.paragraphs?.length > 1}
                            <p class="doc-sd__p"><LinkedText text={section.paragraphs[0]} /></p>
                            <Fold about={section.heading ?? ''}>
                                {#each section.paragraphs.slice(1) as paragraph}
                                    <p class="doc-sd__p"><LinkedText text={paragraph} /></p>
                                {/each}
                            </Fold>
                        {:else}
                            {#each section.paragraphs ?? [] as paragraph}
                                <p class="doc-sd__p"><LinkedText text={paragraph} /></p>
                            {/each}
                        {/if}
                        {#if section.quote}
                            <blockquote class="doc-sd__pull">
                                <p><LinkedText text={section.quote.text} /></p>
                                {#if section.quote.cite}
                                    <cite><VerseRefs refs={section.quote.cite} /></cite>
                                {/if}
                            </blockquote>
                        {/if}
                    </section>
                {/each}

                {#if book}
                    <a class="doc-sd__book" href={book.href}>
                        <span class="doc-sd__walk-dir">Read the book →</span>
                        <span class="doc-sd__book-title">{book.title}</span>
                        <span class="doc-sd__book-by">by {book.author}</span>
                    </a>
                {/if}

                {#if study.keyPoints?.length}
                    <section class="doc-sd__section">
                        <h2 class="doc-sd__heading">What the answer rests on</h2>
                        <ul class="doc-sd__points">
                            {#each study.keyPoints as point}
                                <li><LinkedText text={point} /></li>
                            {/each}
                        </ul>
                    </section>
                {/if}

                {#if study.openQuestions?.length}
                    <section class="doc-sd__section">
                        <h2 class="doc-sd__heading">What this study does not settle</h2>
                        <ul class="doc-sd__points doc-sd__points--open">
                            {#each study.openQuestions as point}
                                <li><LinkedText text={point} /></li>
                            {/each}
                        </ul>
                    </section>
                {/if}

                {#if study.questions?.length}
                    <section class="doc-sd__section">
                        <h2 class="doc-sd__heading">Questions to carry further</h2>
                        <ol class="doc-sd__questions">
                            {#each study.questions as question}
                                <li><LinkedText text={question} /></li>
                            {/each}
                        </ol>
                    </section>
                {/if}
            </div>
        </div>

        <!-- ========================== WALK-THROUGH ========================= -->
        {#if walk.back || walk.next}
            <nav class="doc-sd__walk" aria-label="Study navigation">
                {#if walk.back}
                    <a href={walk.back.href} class="doc-sd__walk-link">
                        <span class="doc-sd__walk-dir">{walk.back.dir}</span>
                        <span class="doc-sd__walk-title">{walk.back.title}</span>
                    </a>
                {:else}
                    <span></span>
                {/if}
                {#if walk.next}
                    <a href={walk.next.href} class="doc-sd__walk-link doc-sd__walk-link--end">
                        <span class="doc-sd__walk-dir">{walk.next.dir}</span>
                        <span class="doc-sd__walk-title">{walk.next.title}</span>
                    </a>
                {/if}
            </nav>
        {/if}
    </article>
</div>

<style>
    .doc-sd {
        --nav-h: 5.2rem;
        /* Landing-page palette (see .doc-root in src/routes/+page.svelte and
           .doc-fd on the Foundations page): purple grounds in the dark theme,
           gold in the light theme below. The page reads the --doc-* variables
           throughout, so repointing them here retints all of it. */
        --doc-bg: #2a1670;
        --doc-bg-2: #140836;
        --doc-bg-3: #1e0e50;
        min-height: 100vh;
        background: var(--doc-bg);
        color: var(--doc-ink);
        /* No top padding: the hero runs up under the fixed header to the top
           of the screen and clears the bar itself. */
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
    }
    /* Light theme: the landing gold, with near-black text so body copy
       keeps its contrast. */
    :global(:root[data-doc-theme='light']) .doc-sd {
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
    /* Headings in the landing page's condensed caps (Antonio). */
    .doc-sd :where(h1, h2) {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        text-transform: uppercase;
        color: var(--doc-ink);
        letter-spacing: 0.04em;
        line-height: 1.18;
        margin: 0;
    }

    /* ------------------------------ Hero ------------------------------ */
    .doc-sd__hero {
        position: relative;
        display: flex;
        /* Full-screen title card like the landing hero: the photo starts at
           the very top, behind the header, and the text is centred in the
           space below the bar. */
        align-items: center;
        min-height: 100svh;
        padding-top: var(--nav-h);
        overflow: hidden;
        border-bottom: 1px solid var(--doc-line);
        isolation: isolate;
    }
    .doc-sd__hero-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: grayscale(0.35) contrast(1.06) brightness(0.62);
        z-index: -2;
    }
    .doc-sd__hero-veil {
        position: absolute;
        inset: 0;
        z-index: -1;
        /* No tint over the photo, as on the Foundations hero; the hero text
           carries its own dark edge instead (below). */
        background: none;
    }
    .doc-sd__hero-text {
        position: relative;
        max-width: 46rem;
        /* Right padding keeps the last line clear of the expand hint. */
        padding: clamp(2.5rem, 7vw, 4.5rem) clamp(1.5rem, 6vw, 7rem) clamp(2.25rem, 5vw, 3.5rem);
    }
    /* The hero owns the hover; the hint only obeys it. */
    .doc-sd__hero:hover :global(.hero-expand__hint) { opacity: 1; transform: none; }
    /* Touch shows the hint permanently, so the lede has to make room for it. */
    @media (max-width: 700px) {
        .doc-sd__hero-text { padding-bottom: 5.5rem; }
    }
    /* The hero stays dark in both themes, so its type is pinned rather than
       following the page palette. */
    .doc-sd__hero-text .doc-sd__title { color: #f1ebe0; }
    .doc-sd__hero-text .doc-sd__lede { color: rgba(241, 235, 224, 0.95); }
    .doc-sd__hero-text .doc-sd__eyebrow { color: #d97a43; }
    /* A tight dark edge to outline the letters and a soft one to settle them
       against bright parts of the picture. */
    .doc-sd__hero-text {
        text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.95),
            0 0 6px rgba(0, 0, 0, 0.8),
            0 2px 18px rgba(0, 0, 0, 0.7);
    }

    /* Without a picture the head is only as tall as its words, and follows
       the page's own colours. */
    .doc-sd__hero--plain { min-height: 0; }
    .doc-sd__hero--plain .doc-sd__hero-text { text-shadow: none; }
    .doc-sd__hero--plain .doc-sd__title { color: var(--doc-ink); }
    .doc-sd__hero--plain .doc-sd__lede { color: var(--doc-muted); }
    .doc-sd__hero--plain .doc-sd__eyebrow { color: var(--doc-ember); }
    .doc-sd__hero--plain .doc-sd__crumbs { color: var(--doc-dim); }

    .doc-sd__crumbs {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: rgba(241, 235, 224, 0.85);
        margin-bottom: 1.5rem;
    }
    .doc-sd__crumbs a { color: inherit; text-decoration: none; transition: color 0.3s ease; }
    .doc-sd__crumbs a:hover { color: var(--doc-ember-soft); }

    .doc-sd__eyebrow {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: var(--doc-ember);
        margin: 0 0 1.25rem;
        display: inline-flex;
        align-items: center;
        gap: 0.85rem;
    }
    .doc-sd__eyebrow::before {
        content: '';
        width: 28px;
        height: 1px;
        background: currentColor;
        opacity: 0.7;
    }

    .doc-sd__title {
        /* The title is a question, so it runs longer than a trumpet's name. */
        font-size: clamp(2rem, 5.2vw, 3.6rem);
        line-height: 1.16;
        margin-bottom: 1.35rem !important;
    }
    .doc-sd__lede {
        font-size: clamp(1rem, 1.6vw, 1.2rem);
        line-height: 1.7;
        color: var(--doc-muted);
        max-width: 40rem;
        margin: 0;
    }

    /* ------------------------------ Body ------------------------------ */
    .doc-sd__body {
        display: grid;
        grid-template-columns: 1fr;
        gap: clamp(2.5rem, 5vw, 4.5rem);
        padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 6vw, 7rem) clamp(3.5rem, 8vw, 6rem);
    }
    @media (min-width: 960px) {
        .doc-sd__body { grid-template-columns: minmax(0, 15rem) minmax(0, 1fr); }
        /* The aside travels with the reader through a long study. */
        .doc-sd__aside {
            position: sticky;
            top: calc(var(--nav-h) + 1.5rem);
            align-self: start;
        }
    }

    .doc-sd__aside { display: flex; flex-direction: column; gap: 2rem; }
    .doc-sd__meta { display: flex; flex-direction: column; gap: 0.4rem; }
    .doc-sd__meta-label {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin: 0;
    }
    .doc-sd__meta-value {
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1.05rem;
        color: var(--doc-ink);
        margin: 0;
    }
    .doc-sd__contents { display: flex; flex-direction: column; gap: 0.6rem; }
    .doc-sd__contents a {
        font-size: 0.9rem;
        color: var(--doc-muted);
        text-decoration: none;
        border-left: 1px solid var(--doc-line);
        padding: 0.15rem 0 0.15rem 0.85rem;
        transition: color 0.3s ease, border-color 0.3s ease;
    }
    .doc-sd__contents a:hover { color: var(--doc-ember-soft); border-left-color: var(--doc-ember); }
    .doc-sd__meta-link { color: inherit; text-decoration: none; border-bottom: 1px solid var(--doc-line); transition: color 0.3s ease, border-color 0.3s ease; }
    .doc-sd__meta-link:hover { color: var(--doc-ember-soft); border-bottom-color: var(--doc-ember); }

    .doc-sd__main { max-width: 44rem; }

    /* Scripture — the passage the whole study hangs on, set apart from it. */
    .doc-sd__passage {
        margin: 0 0 clamp(2rem, 4vw, 3rem);
        padding: clamp(1.5rem, 3vw, 2.25rem) 0 clamp(1.5rem, 3vw, 2.25rem) clamp(1.25rem, 3vw, 2rem);
        border-left: 2px solid var(--doc-ember);
        background: var(--doc-line-soft);
    }
    .doc-sd__passage p {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.15rem, 2.2vw, 1.5rem);
        line-height: 1.6;
        color: var(--doc-ink);
        margin: 0 0 1rem;
    }
    .doc-sd__passage cite,
    .doc-sd__pull cite {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-style: normal;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }

    .doc-sd__summary {
        font-size: clamp(1.05rem, 1.7vw, 1.25rem);
        line-height: 1.75;
        color: var(--doc-ink);
        margin: 0 0 clamp(2rem, 4vw, 3rem);
    }

    /* A parable whose study is not written yet says so, quietly. */
    .doc-sd__pending {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.2em;
        line-height: 1.8;
        text-transform: uppercase;
        color: var(--doc-dim);
        border: 1px dashed var(--doc-line);
        padding: 1.1rem 1.25rem;
        margin: 0 0 clamp(2rem, 4vw, 3rem);
    }

    .doc-sd__section { margin-bottom: clamp(2.5rem, 5vw, 4rem); scroll-margin-top: calc(var(--nav-h) + 1.5rem); }
    .doc-sd__heading {
        font-size: clamp(1.5rem, 3vw, 2.1rem);
        line-height: 1.15;
        margin-bottom: 1.25rem !important;
        padding-top: 1.5rem;
        border-top: 1px solid var(--doc-line);
    }
    .doc-sd__p {
        font-size: 1.05rem;
        line-height: 1.85;
        color: var(--doc-muted);
        margin: 0 0 1.35rem;
    }
    .doc-sd__pull {
        margin: 2rem 0;
        padding-left: 1.5rem;
        border-left: 1px solid var(--doc-line);
    }
    .doc-sd__pull p {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.15rem, 2vw, 1.4rem);
        line-height: 1.6;
        color: var(--doc-ember-soft);
        margin: 0 0 0.75rem;
    }

    .doc-sd__points, .doc-sd__questions {
        margin: 0;
        padding-left: 1.25rem;
        color: var(--doc-muted);
        font-size: 1.02rem;
        line-height: 1.8;
    }
    .doc-sd__points li, .doc-sd__questions li { margin-bottom: 0.85rem; padding-left: 0.35rem; }
    .doc-sd__points li::marker { color: var(--doc-ember); }
    /* What the class left open is marked as a different kind of list item. */
    .doc-sd__points--open { list-style: none; padding-left: 0; }
    .doc-sd__points--open li {
        padding: 0 0 0 1.1rem;
        border-left: 1px solid var(--doc-line);
        margin-bottom: 1.1rem;
    }
    .doc-sd__questions li::marker {
        color: var(--doc-ember);
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.8rem;
    }

    /* A book that carries the study further, opened in the reader. */
    .doc-sd__book {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        margin: 0 0 clamp(2.5rem, 5vw, 4rem);
        padding: clamp(1.5rem, 3vw, 2rem);
        border: 1px solid var(--doc-line);
        border-left: 2px solid var(--doc-ember);
        text-decoration: none;
        transition: background 0.3s ease;
    }
    .doc-sd__book:hover { background: var(--doc-line-soft); }
    .doc-sd__book-title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.3rem, 2.5vw, 1.7rem);
        color: var(--doc-ink);
        line-height: 1.2;
        transition: color 0.3s ease;
    }
    .doc-sd__book:hover .doc-sd__book-title { color: var(--doc-ember-soft); }
    .doc-sd__book-by { font-size: 0.95rem; color: var(--doc-muted); }

    /* --------------------------- Walk-through --------------------------- */
    .doc-sd__walk {
        display: grid;
        grid-template-columns: 1fr;
        border-top: 1px solid var(--doc-line);
    }
    @media (min-width: 700px) { .doc-sd__walk { grid-template-columns: 1fr 1fr; } }
    .doc-sd__walk-link {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: clamp(2rem, 4vw, 3rem) clamp(1.5rem, 6vw, 7rem);
        text-decoration: none;
        border-bottom: 1px solid var(--doc-line);
        transition: background 0.3s ease;
    }
    @media (min-width: 700px) {
        .doc-sd__walk-link--end {
            text-align: right;
            align-items: flex-end;
            border-left: 1px solid var(--doc-line);
        }
    }
    .doc-sd__walk-link:hover { background: var(--doc-line-soft); }
    .doc-sd__walk-dir {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .doc-sd__walk-title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.3rem, 2.5vw, 1.8rem);
        color: var(--doc-ink);
        line-height: 1.15;
        transition: color 0.3s ease;
    }
    .doc-sd__walk-link:hover .doc-sd__walk-title { color: var(--doc-ember-soft); }

    @media (prefers-reduced-motion: reduce) {
        .doc-sd :where(a, img) { transition: none !important; }
    }
</style>
