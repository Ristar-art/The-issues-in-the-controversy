<script>
    import { page } from '$app/stores';
    import { pathPosition, READING_PATH, START_HREF } from '$lib/data/reading-path.js';

    // Finds its own place from the route; off the path it shows nothing.
    const position = $derived(pathPosition($page.url.pathname));
</script>

{#if position}
    <nav class="path-nav" aria-label="Reading path">
        <p class="path-nav__where">
            Step {position.step} of {READING_PATH.length}.
            <a href={START_HREF}>See all the steps</a>
        </p>
        <div class="path-nav__links">
            <a class="path-nav__link" href={position.previous?.href ?? START_HREF}>
                <span class="path-nav__dir">← Previous</span>
                <span class="path-nav__title">{position.previous?.title ?? 'Start Here'}</span>
            </a>
            <a class="path-nav__link path-nav__link--next" href={position.next?.href ?? '/community'}>
                <span class="path-nav__dir">{position.next ? 'Next' : 'You have reached the end'} →</span>
                <span class="path-nav__title">{position.next?.title ?? 'Ask a question'}</span>
            </a>
        </div>
    </nav>
{/if}

<style>
    /* Sits outside the page, so it carries the site palette itself. */
    .path-nav {
        --doc-bg: #1e0e50;
        --doc-muted: #cbc3d9;
        --doc-line: rgba(241, 235, 224, 0.28);
        --accent: #f9c65a;
        padding: clamp(2rem, 4vw, 3rem) clamp(1.5rem, 6vw, 7rem);
        background: var(--doc-bg);
        color: var(--doc-ink);
        font-family: 'Public Sans', sans-serif;
    }
    :global(:root[data-doc-theme='light']) .path-nav {
        --doc-bg: #f3cf7a;
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-line: rgba(31, 22, 8, 0.4);
        --accent: #4a2a8c;
    }
    .path-nav__where { margin: 0 0 1.25rem; color: var(--doc-muted); }
    .path-nav__where a { color: var(--doc-ink); text-underline-offset: 0.25em; }
    .path-nav__links { display: grid; gap: 1rem; }
    @media (min-width: 700px) {
        .path-nav__links { grid-template-columns: 1fr 1fr; }
        .path-nav__link--next { text-align: right; }
    }
    .path-nav__link {
        display: grid;
        gap: 0.35rem;
        padding: 1.1rem 1.4rem;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        color: var(--doc-ink);
        text-decoration: none;
        transition: border-color 0.2s ease;
    }
    .path-nav__link:hover { border-color: var(--accent); }
    .path-nav a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .path-nav__dir { font-size: 0.95rem; color: var(--doc-muted); }
    .path-nav__title {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-size: clamp(1.3rem, 2.4vw, 1.7rem);
        line-height: 1.25;
        letter-spacing: 0.03em;
        text-transform: uppercase;
    }
    @media print { .path-nav { display: none; } }
</style>
