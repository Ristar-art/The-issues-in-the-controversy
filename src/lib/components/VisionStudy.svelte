<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import VerseRefs from '$lib/components/VerseRefs.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { VISION_STUDIES, visionPosition } from '$lib/data/daniel-chapters.js';

    /**
     * One of the four prophetic visions of Daniel, read at length. The four
     * pages are the same shape, so the shape lives here and each route supplies
     * only its study — which is also what keeps the aside, the contents list and
     * the walk-through consistent across all four.
     */
    /** @type {{ study: import('$lib/data/daniel-chapters.js').VisionStudy }} */
    let { study } = $props();

    let position = $derived(visionPosition(study.slug));
    let num = $derived(String(position?.number ?? 0).padStart(2, '0'));
    let total = $derived(String(position?.total ?? 0).padStart(2, '0'));

    // Headings double as anchors for the aside's contents list.
    /** @param {string} heading */
    function anchor(heading) {
        return heading
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    let others = $derived(VISION_STUDIES.filter((other) => other.slug !== study.slug));
</script>

<div class="doc-vs">
    <article>
        <!-- ============================= HEADER ============================ -->
        <!-- No photograph: the visions have no picture on the chart either, and
             a borrowed one would say more than the text does. -->
        <header class="doc-vs__head">
            <nav class="doc-vs__crumbs" aria-label="Breadcrumb">
                <a href="/the-bigger-picture">The parallel chart</a>
                <span aria-hidden="true">·</span>
                <a href="/the-bigger-picture/daniel">Daniel</a>
                <span aria-hidden="true">·</span>
                <span>Vision <LinkedText text={num} /> / <LinkedText text={total} /></span>
            </nav>

            <p class="doc-vs__eyebrow"><LinkedText text={study.eyebrow} /></p>
            <h1 class="doc-vs__title"><LinkedText text={study.title} /><br /><span class="doc-vs__em"><LinkedText text={study.titleEm} /></span></h1>
            <p class="doc-vs__lede"><LinkedText text={study.blurb} /></p>
        </header>

        <InShort />

        <!-- ============================== BODY ============================= -->
        <div class="doc-vs__body">
            <aside class="doc-vs__aside">
                <div class="doc-vs__meta">
                    <p class="doc-vs__meta-label">Passage</p>
                    <p class="doc-vs__meta-value"><VerseRefs refs={study.reference} /></p>
                </div>
                <div class="doc-vs__meta">
                    <p class="doc-vs__meta-label">Restores</p>
                    <p class="doc-vs__meta-value"><LinkedText text={study.aspect} /></p>
                </div>
                <div class="doc-vs__meta">
                    <p class="doc-vs__meta-label">How it ends</p>
                    <p class="doc-vs__meta-value doc-vs__meta-value--small"><LinkedText text={study.ends} /></p>
                </div>
                <div class="doc-vs__meta">
                    <p class="doc-vs__meta-label">Within</p>
                    <p class="doc-vs__meta-value">
                        <a class="doc-vs__meta-link" href="/the-bigger-picture/daniel">The visions of Daniel</a>
                    </p>
                </div>

                <nav class="doc-vs__contents" aria-label="On this page">
                    <p class="doc-vs__meta-label">On this page</p>
                    {#each study.sections as section}
                        <a href="#{anchor(section.heading)}">{section.heading}</a>
                    {/each}
                </nav>

                <nav class="doc-vs__contents" aria-label="The other visions">
                    <p class="doc-vs__meta-label">The other visions</p>
                    {#each others as other}
                        <a href={other.href}>{other.chapter} — {other.aspect}</a>
                    {/each}
                </nav>
            </aside>

            <div class="doc-vs__main">
                <p class="doc-vs__summary"><LinkedText text={study.intro} /></p>

                {#each study.sections as section}
                    <section class="doc-vs__section" id={anchor(section.heading)}>
                        <h2 class="doc-vs__heading"><LinkedText text={section.heading} /></h2>
                        {#if section.plate}<StudyPlate id={section.plate} />{/if}
                        {#if section.paragraphs?.length > 1}
                            <p class="doc-vs__p"><LinkedText text={section.paragraphs[0]} /></p>
                            <Fold about={section.heading ?? ''}>
                                {#each section.paragraphs.slice(1) as paragraph}
                                    <p class="doc-vs__p"><LinkedText text={paragraph} /></p>
                                {/each}
                            </Fold>
                        {:else}
                            {#each section.paragraphs ?? [] as paragraph}
                                <p class="doc-vs__p"><LinkedText text={paragraph} /></p>
                            {/each}
                        {/if}
                        {#if section.verses?.length}
                            <!-- Bare references are listed together; a reference
                                 carrying its own words gets its own block. -->
                            {@const quoted = section.verses.filter((verse) => verse.text)}
                            {@const bare = section.verses.filter((verse) => !verse.text)}
                            {#each quoted as verse}
                                <blockquote class="doc-vs__verse">
                                    <p>“<LinkedText text={verse.text} />”</p>
                                    <cite><VerseRefs refs={verse.ref} /></cite>
                                </blockquote>
                            {/each}
                            {#if bare.length}
                                <p class="doc-vs__refs">
                                    <span class="doc-vs__k">Read</span>
                                    {#each bare as verse, i}{#if i > 0} · {/if}<VerseRefs refs={verse.ref} />{/each}
                                </p>
                            {/if}
                        {/if}
                    </section>
                {/each}

                <blockquote class="doc-vs__state">
                    <span class="doc-vs__state-k">In one line</span>
                    <p><LinkedText text={study.pullQuote} /></p>
                </blockquote>

                <section class="doc-vs__section">
                    <h2 class="doc-vs__heading">What to take from it</h2>
                    <ul class="doc-vs__take">
                        {#each study.takeaways as takeaway}
                            <li><LinkedText text={takeaway} /></li>
                        {/each}
                    </ul>
                </section>

                <section class="doc-vs__section">
                    <h2 class="doc-vs__heading">Key verses</h2>
                    <dl class="doc-vs__keys">
                        {#each study.keyVerses as key}
                            <div>
                                <dt><VerseRefs refs={key.ref} /></dt>
                                {#if key.text}<dd>“<LinkedText text={key.text} />”</dd>{/if}
                            </div>
                        {/each}
                    </dl>
                </section>
            </div>
        </div>

        <!-- =========================== WALK-THROUGH ======================== -->
        <nav class="doc-vs__walk" aria-label="Vision navigation">
            {#if position?.previous}
                <a href={position.previous.href} class="doc-vs__walk-link">
                    <span class="doc-vs__walk-dir">← {position.previous.chapter}</span>
                    <span class="doc-vs__walk-title">{position.previous.title} {position.previous.titleEm}</span>
                </a>
            {:else}
                <a href="/the-bigger-picture/daniel" class="doc-vs__walk-link">
                    <span class="doc-vs__walk-dir">← The four visions</span>
                    <span class="doc-vs__walk-title">Where this vision comes from</span>
                </a>
            {/if}

            {#if position?.next}
                <a href={position.next.href} class="doc-vs__walk-link doc-vs__walk-link--end">
                    <span class="doc-vs__walk-dir">{position.next.chapter} →</span>
                    <span class="doc-vs__walk-title">{position.next.title} {position.next.titleEm}</span>
                </a>
            {:else}
                <a href="/the-bigger-picture/revelation" class="doc-vs__walk-link doc-vs__walk-link--end">
                    <span class="doc-vs__walk-dir">Onward →</span>
                    <span class="doc-vs__walk-title">The book of Revelation</span>
                </a>
            {/if}
        </nav>
    </article>
</div>

<style>
    .doc-vs {
        --nav-h: 5.2rem;
        /* Landing-page palette (see .doc-root in src/routes/+page.svelte): purple
           grounds in the dark theme, gold in the light theme below. The page reads
           the --doc-* variables throughout, so repointing them here retints it. */
        --doc-bg: #2a1670;
        --doc-bg-2: #140836;
        --doc-bg-3: #1e0e50;
        min-height: 100vh;
        background: var(--doc-bg);
        color: var(--doc-ink);
        padding-top: var(--nav-h);
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
    }
    .doc-vs :where(h1, h2) {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        color: var(--doc-ink);
        letter-spacing: -0.018em;
        line-height: 1.05;
        margin: 0;
    }

    /* Light theme: the landing gold, with near-black text so body copy keeps
     its contrast. */
    :global(:root[data-doc-theme='light']) .doc-vs {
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
    .doc-vs :where(h1, h2) {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        line-height: 1.18;
    }
    /* Antonio has no italic or light cut: emphasis inside a heading is carried by
     colour alone. */
    .doc-vs :where(h1, h2) .doc-vs__em { font-style: normal; font-weight: inherit; }


    /* ----------------------------- Header ----------------------------- */
    .doc-vs__head {
        padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 6vw, 7rem) clamp(2rem, 4vw, 3rem);
        max-width: 64rem;
        border-bottom: 1px solid var(--doc-line);
    }
    .doc-vs__crumbs {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin-bottom: 1.75rem;
    }
    .doc-vs__crumbs a { color: inherit; text-decoration: none; transition: color 0.3s ease; }
    .doc-vs__crumbs a:hover { color: var(--doc-ember-soft); }

    .doc-vs__eyebrow {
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
    .doc-vs__eyebrow::before {
        content: '';
        width: 28px;
        height: 1px;
        background: currentColor;
        opacity: 0.7;
    }
    .doc-vs__title {
        font-size: clamp(2.4rem, 7vw, 4.75rem);
        line-height: 0.98;
        margin-bottom: 1.35rem !important;
    }
    .doc-vs__em { font-style: italic; font-weight: 300; color: var(--doc-ember-soft); }
    .doc-vs__lede {
        font-size: clamp(1rem, 1.6vw, 1.2rem);
        line-height: 1.7;
        color: var(--doc-muted);
        max-width: 40rem;
        margin: 0;
    }

    /* ------------------------------ Body ------------------------------ */
    .doc-vs__body {
        display: grid;
        grid-template-columns: 1fr;
        gap: clamp(2.5rem, 5vw, 4.5rem);
        padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 6vw, 7rem) clamp(3.5rem, 8vw, 6rem);
    }
    @media (min-width: 960px) {
        .doc-vs__body { grid-template-columns: minmax(0, 15rem) minmax(0, 1fr); }
        /* The aside travels with the reader through a long study. */
        .doc-vs__aside {
            position: sticky;
            top: calc(var(--nav-h) + 1.5rem);
            align-self: start;
            max-height: calc(100vh - var(--nav-h) - 3rem);
            overflow-y: auto;
        }
    }

    .doc-vs__aside { display: flex; flex-direction: column; gap: 1.75rem; }
    .doc-vs__meta { display: flex; flex-direction: column; gap: 0.4rem; }
    .doc-vs__meta-label {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin: 0;
    }
    .doc-vs__meta-value {
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1.05rem;
        color: var(--doc-ink);
        margin: 0;
    }
    .doc-vs__meta-value--small { font-size: 0.95rem; line-height: 1.5; color: var(--doc-muted); }
    .doc-vs__contents { display: flex; flex-direction: column; gap: 0.6rem; }
    .doc-vs__contents a {
        font-size: 0.875rem;
        line-height: 1.4;
        color: var(--doc-muted);
        text-decoration: none;
        border-left: 1px solid var(--doc-line);
        padding: 0.15rem 0 0.15rem 0.85rem;
        transition: color 0.3s ease, border-color 0.3s ease;
    }
    .doc-vs__contents a:hover { color: var(--doc-ember-soft); border-left-color: var(--doc-ember); }
    .doc-vs__meta-link {
        color: inherit;
        text-decoration: none;
        border-bottom: 1px solid var(--doc-line);
        transition: color 0.3s ease, border-color 0.3s ease;
    }
    .doc-vs__meta-link:hover { color: var(--doc-ember-soft); border-bottom-color: var(--doc-ember); }

    .doc-vs__main { max-width: 44rem; }
    .doc-vs__summary {
        font-size: clamp(1.05rem, 1.7vw, 1.25rem);
        line-height: 1.75;
        color: var(--doc-ink);
        margin: 0 0 clamp(2rem, 4vw, 3rem);
    }

    .doc-vs__section { margin-bottom: clamp(2.5rem, 5vw, 4rem); scroll-margin-top: calc(var(--nav-h) + 1.5rem); }
    .doc-vs__heading {
        font-size: clamp(1.45rem, 2.8vw, 2rem);
        line-height: 1.15;
        margin-bottom: 1.25rem !important;
        padding-top: 1.5rem;
        border-top: 1px solid var(--doc-line);
    }
    .doc-vs__p {
        font-size: 1.05rem;
        line-height: 1.85;
        color: var(--doc-muted);
        margin: 0 0 1.35rem;
    }

    /* Scripture inside a section — the words the paragraph just leaned on. */
    .doc-vs__verse {
        margin: 1.75rem 0;
        padding-left: 1.5rem;
        border-left: 2px solid var(--doc-ember);
    }
    .doc-vs__verse p {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.1rem, 2vw, 1.35rem);
        line-height: 1.6;
        color: var(--doc-ink);
        margin: 0 0 0.6rem;
    }
    .doc-vs__verse cite,
    .doc-vs__refs .doc-vs__k,
    .doc-vs__state-k {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-style: normal;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .doc-vs__refs {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.06em;
        color: var(--doc-muted);
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.5rem;
        margin: 0;
    }
    .doc-vs__refs .doc-vs__k { margin-right: 0.25rem; }

    /* The study in one sentence, set between the sections and the takeaways. */
    .doc-vs__state {
        margin: 0 0 clamp(2.5rem, 5vw, 4rem);
        padding: clamp(1.5rem, 3vw, 2.25rem) 0 clamp(1.5rem, 3vw, 2.25rem) clamp(1.25rem, 3vw, 2rem);
        border-left: 2px solid var(--doc-ember);
        background: var(--doc-line-soft);
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
    }
    .doc-vs__state p {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.15rem, 2.2vw, 1.5rem);
        line-height: 1.6;
        color: var(--doc-ink);
        margin: 0;
    }

    .doc-vs__take {
        margin: 0;
        padding-left: 1.25rem;
        color: var(--doc-muted);
        font-size: 1.02rem;
        line-height: 1.8;
    }
    .doc-vs__take li { margin-bottom: 0.85rem; padding-left: 0.35rem; }
    .doc-vs__take li::marker { color: var(--doc-ember); }

    .doc-vs__keys { display: flex; flex-direction: column; gap: 1.1rem; margin: 0; }
    .doc-vs__keys dt {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-ember);
        margin-bottom: 0.35rem;
    }
    .doc-vs__keys dd {
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1.05rem;
        line-height: 1.6;
        color: var(--doc-muted);
        margin: 0;
    }

    /* --------------------------- Walk-through --------------------------- */
    .doc-vs__walk {
        display: grid;
        grid-template-columns: 1fr;
        border-top: 1px solid var(--doc-line);
    }
    @media (min-width: 760px) {
        .doc-vs__walk { grid-template-columns: 1fr 1fr; }
        .doc-vs__walk-link + .doc-vs__walk-link { border-top: none; border-left: 1px solid var(--doc-line); }
        .doc-vs__walk-link--end { text-align: right; align-items: flex-end; }
    }
    .doc-vs__walk-link {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: clamp(1.75rem, 4vw, 2.75rem) clamp(1.5rem, 6vw, 7rem);
        text-decoration: none;
        transition: background 0.3s ease;
    }
    .doc-vs__walk-link + .doc-vs__walk-link { border-top: 1px solid var(--doc-line); }
    .doc-vs__walk-link:hover { background: var(--doc-line-soft); }
    .doc-vs__walk-dir {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .doc-vs__walk-title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.15rem, 2.2vw, 1.5rem);
        color: var(--doc-ink);
    }
</style>
