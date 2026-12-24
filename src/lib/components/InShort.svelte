<script>
    import { afterNavigate } from '$app/navigation';
    import { page } from '$app/stores';
    import { IN_SHORT } from '$lib/data/in-short.js';
    import { chapterFor } from '$lib/data/book.js';

    // The study's conclusion, before the study. It finds its own text from the
    // route, so a page only has to place it. No entry, nothing shown.
    const points = $derived(IN_SHORT[$page.url.pathname.replace(/\/+$/, '')] ?? []);

    const chapter = $derived(chapterFor($page.url.pathname.replace(/\/+$/, '')));

    // Null until the page has been looked at, so the button's space is held.
    /** @type {number | null} */
    let folds = $state(null);
    let allOpen = $state(false);

    /** @returns {HTMLDetailsElement[]} */
    const findFolds = () => Array.from(document.querySelectorAll('details.fold'));

    /** @param {boolean} open */
    function setAll(open) {
        for (const fold of findFolds()) fold.open = open;
        allOpen = open;
    }

    // A link to something inside a fold has to open it to land on it.
    function openTarget() {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        const fold = target?.closest('details');
        if (!target || !fold || fold.open) return;
        fold.open = true;
        target.scrollIntoView();
    }

    afterNavigate(() => {
        folds = findFolds().length;
        allOpen = false;
        if (location.hash) openTarget();
    });
</script>

<!-- Paper cannot be clicked, so a printed study is printed whole. -->
<svelte:window onhashchange={openTarget} onbeforeprint={() => setAll(true)} />

{#if points.length}
    <section class="in-short" aria-labelledby="in-short-title">
        <h2 id="in-short-title">In short</h2>
        <ul>
            {#each points as point (point)}
                <li>{point}</li>
            {/each}
        </ul>
        {#if chapter}
            <a class="in-short__book" href={chapter.href}>
                Read this in the book: Chapter {chapter.number}, {chapter.title} →
            </a>
        {/if}
        {#if folds !== 0}
            <button type="button" class:is-pending={folds === null} onclick={() => setAll(!allOpen)}>
                {allOpen ? 'Close all the detail' : 'Open all the detail'}
            </button>
        {/if}
    </section>
{/if}

<style>
    /* Colours come from the page's own --doc-* palette, so it follows the theme
       of whichever study it sits in. */
    .in-short {
        display: grid;
        gap: 1rem clamp(2rem, 5vw, 4rem);
        padding: clamp(2.25rem, 4.5vw, 3.5rem) clamp(1.5rem, 6vw, 7rem);
        background: var(--doc-bg-2);
        color: var(--doc-ink);
    }
    @media (min-width: 860px) {
        .in-short { grid-template-columns: 11rem minmax(0, 46rem); }
    }
    .in-short h2 {
        margin: 0;
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-size: clamp(1.6rem, 3vw, 2.1rem);
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--doc-ink);
    }
    .in-short ul {
        display: grid;
        gap: 0.9rem;
        list-style: none;
        margin: 0;
        padding: 0;
    }
    .in-short li {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.2rem, 2vw, 1.45rem);
        line-height: 1.45;
        text-wrap: pretty;
    }
    .in-short__book {
        justify-self: start;
        font: 600 0.95rem 'Public Sans', sans-serif;
        color: var(--doc-ink);
        text-underline-offset: 0.25em;
        text-decoration-color: var(--doc-ember);
    }
    .in-short__book:focus-visible { outline: 2px solid var(--doc-ember); outline-offset: 3px; }
    @media (min-width: 860px) {
        .in-short__book { grid-column: 2; }
    }
    .in-short button {
        justify-self: start;
        padding: 0.7rem 1.2rem;
        background: none;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        font: 600 0.95rem 'Public Sans', sans-serif;
        color: var(--doc-ink);
        cursor: pointer;
    }
    .in-short button:hover { border-color: var(--doc-ember); }
    .in-short button:focus-visible { outline: 2px solid var(--doc-ember); outline-offset: 3px; }
    .in-short .is-pending { visibility: hidden; }
    @media (min-width: 860px) {
        .in-short button { grid-column: 2; }
    }
</style>
