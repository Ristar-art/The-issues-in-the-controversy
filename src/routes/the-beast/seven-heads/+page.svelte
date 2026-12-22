<script>
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import BeastDiagram from '$lib/components/BeastDiagram.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        KEY_TEXT,
        THE_HEADS,
        THE_EMPIRES,
        HEADS,
        NOT_BABYLON,
        EIGHTH,
        SEA_AND_PIT
    } from '$lib/data/the-beast.js';

    const total = String(HEADS.length).padStart(2, '0');
</script>

<BeastPart id="heads" image="/The beast with seven heads.jpg">
    {#snippet art()}
        <img
            src="/The beast with seven heads.jpg"
            alt="A seven-headed beast rising out of a stormy sea, with horns rising from its back behind the heads"
            fetchpriority="high"
        />
    {/snippet}

    <!-- ============================== THE PICTURE ============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-picture" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text={KEY_TEXT.refs} /></p>
            <h2 class="doc-sd__h2">The same beast, drawn again with a rider on it.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={KEY_TEXT.quote} />
                <cite><LinkedText text={KEY_TEXT.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={KEY_TEXT.note} /></p>

            <BeastDiagram
                hornsHref="/the-beast/horns-and-woman#the-ten-horns"
                womanHref="/the-beast/horns-and-woman#the-woman"
            />
        </div>
    </section>

    <!-- =============================== THE HEADS =============================== -->
    <section class="doc-sd__band" id="the-seven-heads" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 17:9-10" /></p>
            <h2 class="doc-sd__h2">Heads, mountains and kings: one thing, named three ways.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_HEADS.quote} />
                <cite><LinkedText text={THE_HEADS.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_HEADS.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each THE_HEADS.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="Heads, mountains and kings: one thing, named three ways">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_HEADS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- ============================== THE EMPIRES ============================== -->
    <section class="doc-sd__band doc-sd__band--alt bh-intro" id="the-seven-empires" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">The heads, named</p>
            <h2 class="doc-sd__h2">Seven empires, in the order they came for the people of God.</h2>
            <p class="doc-sd__lede"><LinkedText text={THE_EMPIRES.lede} /></p>
        </div>
    </section>

    {#each HEADS as head, i}
        <section class="bh-head" id={head.id} data-status={head.status} use:reveal>
            <div class="bh-head__side">
                <span class="bh-head__tc">HEAD {String(i + 1).padStart(2, '0')} / {total}</span>
                <span class="bh-head__code" aria-hidden="true">{head.code}</span>
                <h3 class="bh-head__title"><LinkedText text={head.name} /></h3>
                <p class="bh-head__era"><LinkedText text={head.era} /></p>
                <p class="bh-head__status"><LinkedText text={head.statusLabel} /></p>
                <p class="bh-head__refs"><LinkedText text={head.refs} /></p>
            </div>

            <div class="bh-head__main">
                <p class="bh-head__charge"><LinkedText text={head.charge} /></p>
                <p class="doc-sd__body"><LinkedText text={head.body} /></p>
                <p class="doc-sd__body"><LinkedText text={head.note} /></p>
                {#if head.here}
                    <p class="doc-sd__flag"><LinkedText text={head.here} /></p>
                {/if}
                <blockquote class="bh-head__verse"><LinkedText text={head.verse} /></blockquote>
            </div>

            <span class="bh-head__ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        </section>
    {/each}

    <section class="doc-sd__band doc-sd__band--alt bh-outro" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__note"><LinkedText text={THE_EMPIRES.note} /></p>
            <p class="doc-sd__refs"><LinkedText text={THE_EMPIRES.refs} /></p>
        </div>
    </section>

    <!-- ============================== NOT BABYLON ============================== -->
    <section class="doc-sd__band" id="why-not-start-at-babylon" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">The objection to the list</p>
            <h2 class="doc-sd__h2">Daniel starts at Babylon. Revelation was never under that rule.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={NOT_BABYLON.lede} /></p>

            <div class="doc-sd__claims">
                {#each NOT_BABYLON.claims as item}
                    <article class="doc-sd__claim">
                        <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                        <Fold label="Why not" tight>
                            <p class="doc-sd__body"><LinkedText text={item.fails} /></p>
                        </Fold>
                    </article>
                {/each}
            </div>

            <p class="doc-sd__note"><LinkedText text={NOT_BABYLON.note} /></p>
        </div>
    </section>

    <!-- ============================== SEA AND PIT ============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-sea-and-the-pit" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 17:8, 11" /> · <LinkedText text="Revelation 9:1-11" /></p>
            <h2 class="doc-sd__h2">Counted eighth, never drawn as a head - and it comes up somewhere else.</h2>

            <div class="doc-sd__split bh-eighth">
                <div>
                    <blockquote class="doc-sd__pull">
                        <LinkedText text={EIGHTH.quote} />
                        <cite><LinkedText text={EIGHTH.refs} /></cite>
                    </blockquote>

                    <p class="doc-sd__lede"><LinkedText text={EIGHTH.note} /></p>
                </div>

                <figure class="bh-pit">
                    <img
                        src="/Beast arising from pit.webp"
                        alt="The beast tearing itself up out of a chasm: a lion, bear, leopards and tigers snarling together, ten crowned horns rising from its back, chains hanging from the broken rock and fire glowing in the pit below"
                        width="1673"
                        height="947"
                        loading="lazy"
                    />
                    <figcaption>
                        Out of the bottomless pit, not out of the sea - the beast coming up itself.
                    </figcaption>
                </figure>
            </div>

            <Fold about="Counted eighth, never drawn as a head - and it comes up somewhere else">
                <p class="doc-sd__body bh-pit-lede"><LinkedText text={SEA_AND_PIT.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--4">
                    {#each SEA_AND_PIT.keys as item}
                        <article class="doc-sd__card doc-sd__card--slim doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each SEA_AND_PIT.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={SEA_AND_PIT.note} /></p>
            </Fold>
        </div>
    </section>
</BeastPart>

<style>
    /* The heads take the colour of their standing in Revelation 17:10 - the
       same three tones the chart uses, so the two read as one. */
    [data-status='fallen'] { --head-tone: var(--bh-fallen); }
    [data-status='present'] { --head-tone: var(--bh-present); }
    [data-status='future'] { --head-tone: var(--bh-future); }

    .bh-intro { border-bottom: none; padding-bottom: clamp(1rem, 2vw, 1.5rem); }
    .bh-outro { padding-top: clamp(1.5rem, 3vw, 2.5rem); }
    .bh-eighth { align-items: start; margin-bottom: clamp(2rem, 4vw, 3rem); }
    .bh-eighth .doc-sd__pull { margin-bottom: 1.5rem; }
    .bh-pit { margin: 0; display: grid; gap: 0.9rem; }
    .bh-pit img {
        display: block;
        width: 100%;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    .bh-pit figcaption {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.14em;
        line-height: 1.9;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
    .bh-pit-lede { max-width: 48rem; margin-bottom: clamp(2rem, 4vw, 3rem); }

    .bh-head {
        position: relative;
        display: grid;
        grid-template-columns: 1fr;
        gap: clamp(1.25rem, 3vw, 3rem);
        padding: clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 6vw, 7rem);
        background: var(--doc-bg-2);
        border-top: 1px solid var(--doc-line);
        scroll-margin-top: calc(var(--nav-h) + 1rem);
        overflow: hidden;
    }
    @media (min-width: 900px) {
        .bh-head { grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr); }
    }
    .bh-head__side,
    .bh-head__main { position: relative; z-index: 1; }
    .bh-head__tc {
        display: block;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.24em;
        color: var(--doc-dim);
        margin-bottom: 1rem;
    }
    /* The chart's circle, carried into the section. */
    .bh-head__code {
        display: grid;
        place-items: center;
        width: 3rem;
        height: 3rem;
        border-radius: 50%;
        background: var(--head-tone, var(--doc-line));
        border: 2px solid rgba(0, 0, 0, 0.35);
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: 1.15rem;
        color: var(--bh-ink);
        margin-bottom: 1rem;
    }
    .bh-head__title {
        font-size: clamp(1.8rem, 4vw, 2.8rem);
        line-height: 1;
        border-bottom: 3px solid var(--head-tone, var(--doc-line));
        padding-bottom: 0.5rem;
        display: inline-block;
        margin-bottom: 0.9rem !important;
    }
    .bh-head__era,
    .bh-head__status {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        margin: 0 0 0.5rem;
    }
    .bh-head__era { color: var(--doc-dim); }
    .bh-head__status { color: var(--doc-ember); }
    .bh-head__refs {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: 0.95rem;
        color: var(--doc-ember-soft);
        margin: 0;
    }
    .bh-head__charge {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.2rem, 2.4vw, 1.6rem);
        line-height: 1.3;
        color: var(--doc-ink);
        margin: 0 0 1.1rem;
        padding-left: 1.25rem;
        border-left: 3px solid var(--head-tone, var(--doc-line));
    }
    .bh-head__verse {
        margin: 1.5rem 0 0;
        padding-top: 1.25rem;
        border-top: 1px solid var(--doc-line-soft);
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: 1.05rem;
        line-height: 1.6;
        color: var(--doc-ember-soft);
    }
    .bh-head__ghost {
        position: absolute;
        top: clamp(1.5rem, 4vw, 3rem);
        right: clamp(1rem, 4vw, 4rem);
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(6rem, 18vw, 14rem);
        line-height: 1;
        color: var(--doc-ink);
        opacity: 0.04;
        pointer-events: none;
        user-select: none;
    }
</style>
