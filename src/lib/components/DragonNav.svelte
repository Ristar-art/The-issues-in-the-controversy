<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { DRAGON_PARTS } from '$lib/data/the-dragon.js';

    /** Which of the three parts is being read — that cell is not a link. */
    let { current = '' } = $props();
</script>

<!-- Sits directly under the site nav on the hub and on all three parts, so a
     reader can see the whole chapter at once and move between its parts
     without going back. Built like the overview switcher. -->
<nav class="dr-nav" aria-label="The parts of Revelation 12">
    <a class="dr-nav__cell dr-nav__cell--home" class:dr-nav__cell--current={current === 'hub'} href="/the-dragon">
        <span class="dr-nav__kicker">Revelation 12</span>
        <span class="dr-nav__title">The Woman and the Dragon</span>
    </a>

    {#each DRAGON_PARTS as part}
        {#if part.id === current}
            <div class="dr-nav__cell dr-nav__cell--current" aria-current="page">
                <span class="dr-nav__kicker"><LinkedText text={part.kicker} /> · Reading now</span>
                <span class="dr-nav__title"><LinkedText text={part.title} /></span>
                <span class="dr-nav__passage"><LinkedText text={part.passage} /></span>
            </div>
        {:else}
            <a href={part.href} class="dr-nav__cell">
                <span class="dr-nav__kicker">
                    {part.kicker}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </span>
                <span class="dr-nav__title">{part.title}</span>
                <span class="dr-nav__passage">{part.passage}</span>
            </a>
        {/if}
    {/each}
</nav>

<style>
    .dr-nav {
        display: grid;
        grid-template-columns: 1fr;
        border-bottom: 1px solid var(--doc-line);
        background: var(--doc-bg-2);
    }
    @media (min-width: 900px) {
        .dr-nav { grid-template-columns: minmax(0, 0.85fr) repeat(3, minmax(0, 1fr)); }
    }

    .dr-nav__cell {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        padding: clamp(1rem, 2.2vw, 1.5rem) clamp(1.5rem, 4vw, 2.5rem);
        text-decoration: none;
        border-top: 2px solid transparent;
        transition: background 0.3s ease, border-color 0.3s ease;
    }
    .dr-nav__cell + .dr-nav__cell { border-top: 1px solid var(--doc-line); }
    @media (min-width: 900px) {
        .dr-nav__cell + .dr-nav__cell {
            border-top: 2px solid transparent;
            border-left: 1px solid var(--doc-line);
        }
    }
    /* The first cell goes back up to the whole chapter, so it is set quieter
       than the three parts beside it. */
    .dr-nav__cell--home .dr-nav__title { color: var(--doc-muted); }
    a.dr-nav__cell:hover { background: var(--doc-bg-3, var(--doc-bg)); }
    a.dr-nav__cell:hover .dr-nav__title { color: var(--doc-ember-soft); }
    .dr-nav__cell--current {
        border-top-color: var(--doc-ember);
        background: var(--doc-bg);
    }

    .dr-nav__kicker {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .dr-nav__kicker svg { width: 0.85rem; height: 0.85rem; transition: transform 0.3s ease; }
    a.dr-nav__cell:hover .dr-nav__kicker svg { transform: translateX(3px); }
    .dr-nav__title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.05rem, 1.8vw, 1.25rem);
        line-height: 1.2;
        color: var(--doc-ink);
        transition: color 0.3s ease;
    }
    .dr-nav__passage {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }

    @media (prefers-reduced-motion: reduce) {
        .dr-nav :where(a, svg) { transition: none !important; }
    }
</style>
