<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { BEAST_SERIES } from '$lib/data/the-beast.js';

    /** Which part is being read — that cell is not a link. */
    let { current = '', series = BEAST_SERIES } = $props();
</script>

<!-- The beast study's switcher: the hub and its parts, so a reader can see
     the whole chapter at once and move between parts without going back.
     Built like DragonNav. -->
<nav class="bn-nav" aria-label="The parts of {series.name}">
    <a class="bn-nav__cell bn-nav__cell--home" class:bn-nav__cell--current={current === 'hub'} href={series.href}>
        <span class="bn-nav__kicker">{series.navKicker}</span>
        <span class="bn-nav__title">{series.name}</span>
    </a>

    {#each series.parts as part}
        {#if part.id === current}
            <div class="bn-nav__cell bn-nav__cell--current" aria-current="page">
                <span class="bn-nav__kicker"><LinkedText text={part.kicker} /> · Reading now</span>
                <span class="bn-nav__title"><LinkedText text={part.title} /></span>
                <span class="bn-nav__passage"><LinkedText text={part.passage} /></span>
            </div>
        {:else}
            <a href={part.href} class="bn-nav__cell">
                <span class="bn-nav__kicker">
                    {part.kicker}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </span>
                <span class="bn-nav__title">{part.title}</span>
                <span class="bn-nav__passage">{part.passage}</span>
            </a>
        {/if}
    {/each}
</nav>

<style>
    .bn-nav {
        display: grid;
        grid-template-columns: 1fr;
        border-bottom: 1px solid var(--doc-line);
        background: var(--doc-bg-2);
    }
    /* Six cells: two rows of three on a middling screen, one row when wide. */
    @media (min-width: 700px) {
        .bn-nav { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    @media (min-width: 1200px) {
        .bn-nav { grid-template-columns: minmax(0, 0.8fr) repeat(5, minmax(0, 1fr)); }
    }

    .bn-nav__cell {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        padding: clamp(0.9rem, 2vw, 1.3rem) clamp(1.25rem, 2.5vw, 1.75rem);
        text-decoration: none;
        border-top: 2px solid transparent;
        border-bottom: 1px solid var(--doc-line);
        transition: background 0.3s ease, border-color 0.3s ease;
    }
    @media (min-width: 700px) {
        .bn-nav__cell { border-left: 1px solid var(--doc-line); }
    }
    /* The first cell goes back up to the whole chapter, so it is set quieter
       than the parts beside it. */
    .bn-nav__cell--home .bn-nav__title { color: var(--doc-muted); }
    a.bn-nav__cell:hover { background: var(--doc-bg-3, var(--doc-bg)); }
    a.bn-nav__cell:hover .bn-nav__title { color: var(--doc-ember-soft); }
    .bn-nav__cell--current {
        border-top-color: var(--doc-ember);
        background: var(--doc-bg);
    }

    .bn-nav__kicker {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .bn-nav__kicker svg { width: 0.85rem; height: 0.85rem; transition: transform 0.3s ease; }
    a.bn-nav__cell:hover .bn-nav__kicker svg { transform: translateX(3px); }
    .bn-nav__title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1rem, 1.6vw, 1.15rem);
        line-height: 1.2;
        color: var(--doc-ink);
        transition: color 0.3s ease;
    }
    .bn-nav__passage {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }

    @media (prefers-reduced-motion: reduce) {
        .bn-nav :where(a, svg) { transition: none !important; }
    }
</style>
