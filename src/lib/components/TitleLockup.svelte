<script>
    /**
     * Page title set like "The Endgame of / Heaven" on the landing hero
     * (.eg-title in src/routes/+page.svelte): a tracked metallic Cinzel lead
     * line over a heavy extruded wordmark in the Avengers face.
     *
     * The stacked copies are paint layers only; the h1's aria-label carries
     * the real text.
     */
    /** @type {{ lead: string, word: string, photo?: boolean }} */
    let { lead, word, photo = false } = $props();

    // In the Avengers face every CAPITAL carries the ring-and-arrow emblem and
    // the lowercase glyphs are the same letterforms as plain small caps. Only
    // the first letter keeps its case, so a multi-word title gets one ring
    // rather than one per word.
    const shown = $derived(word.charAt(0) + word.slice(1).toLowerCase());
    const label = $derived(`${lead} ${word}`);

    // Extruded side: one real text copy per step, deepest and darkest first so
    // it paints lowest, in a ramp from dark bronze up to bright gold. `step`
    // is how many 0.004em steps a copy is pushed down-right.
    const DEPTH_FROM = [0x4d, 0x2a, 0x09];
    const DEPTH_TO = [0xf2, 0xc2, 0x60];
    const depth = Array.from({ length: 18 }, (_, i) => {
        const t = i / 17;
        const hex = DEPTH_FROM.map((from, c) =>
            Math.round(from + (DEPTH_TO[c] - from) * t).toString(16).padStart(2, '0')
        ).join('');
        return { step: 18 - i, color: `#${hex}` };
    });
</script>

<h1 class="lockup" class:photo style="--n: {shown.length}" aria-label={label}>
    <span class="lockup__lead" aria-hidden="true">{lead}</span>
    <span class="lockup__word" aria-hidden="true">
        {#each depth as slice (slice.step)}
            <span class="lockup__depth" style="--step:{slice.step}; --c:{slice.color}">{shown}</span>
        {/each}
        <span class="lockup__gold">{shown}</span>
        <span class="lockup__face">{shown}</span>
    </span>
</h1>

<style>
    /* --eg is the size of the big word. The Avengers face runs about half an
       em per letter, so it is sized off the letter count to keep any word
       inside the page gutters; the lead line is sized off it so the two
       stay in proportion. */
    .lockup {
        --eg: clamp(2.6rem, calc(88vw / (var(--n) * 0.55)), 11rem);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: calc(var(--eg) * 0.08);
        font-size: var(--eg);
        font-weight: 400;
        letter-spacing: 0;
        line-height: 1;
        margin: 0 0 1.75rem;
        text-shadow: none;
    }

    /* Lead: tracked Cinzel caps, slanted, gold sinking through silver to
       gunmetal, with the thin bright rim that keeps the dark feet readable. */
    .lockup__lead {
        font-family: 'Cinzel', 'Trajan Pro', Georgia, serif;
        font-weight: 700;
        font-size: calc(var(--eg) * 0.2);
        letter-spacing: 0.4em;
        text-transform: uppercase;
        max-width: 100%;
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
    /* On the page ground (not on a photo) the gold-and-silver face vanishes
       into the gold light theme, so the same metal is struck darker there:
       bronze down to black, with no pale edge. Over a photo the hero is dark
       in both themes, so the bright version stays. */
    :global(:root[data-doc-theme='light']) .lockup:not(.photo) .lockup__lead {
        background: linear-gradient(180deg,
            #8a5410 0%, #6f3f0c 24%, #55402c 44%,
            #3c3d45 62%, #1d1e23 82%, #0b0b0e 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-stroke: 0.014em rgba(30, 20, 6, 0.55);
        filter: none;
    }

    /* Word: the Avengers face - extruded gold side, gold rim, violet face. */
    .lockup__word {
        display: inline-grid;
        font-family: 'Avengers', 'Anton', 'Impact', 'Haettenschweiler', sans-serif;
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
    /* All layers share one grid cell and stack in DOM order (depth, gold,
       face). The padding gives the clipped backgrounds room to cover ink the
       glyphs draw outside the line box; the negative margin takes the layout
       space back. */
    .lockup__word > span {
        grid-area: 1 / 1;
        position: relative;
        padding: 0.25em 0.32em 0.36em 0.2em;
        margin: -0.25em -0.2em -0.2em -0.12em;
    }
    /* Plain text paints, not filters or text-shadow - see the note on
       .eg-heaven__depth in src/routes/+page.svelte for why. */
    .lockup__depth {
        color: var(--c);
        -webkit-text-stroke: 0.05em var(--c);
        translate: calc(var(--step) * 0.004em) calc(var(--step) * 0.004em);
    }
    .lockup__gold {
        -webkit-text-stroke: 0.05em transparent;
        background: linear-gradient(180deg,
            #fff3ff 0%, #ffecdf 12%, #e57523 30%, #b15311 46%, #7c4314 56%, #db812d 72%, #ffebd2 86%, #d45a23 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }
    .lockup__face {
        background:
            linear-gradient(168deg, rgba(254, 243, 255, 0.6) 0%, rgba(171, 181, 252, 0.25) 36%, transparent 50%),
            linear-gradient(180deg,
                #7084fc 0%, #5e68f1 28%, #4453e2 50%, #5c2ba0 66%, #380f85 82%, #48103d 93%, #d8191e 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
    }
</style>
