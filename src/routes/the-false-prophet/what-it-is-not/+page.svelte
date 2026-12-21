<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        REJECTED,
        VERDICT,
        PROPHET_SERIES
    } from '$lib/data/the-false-prophet.js';
</script>

<BeastPart id="not" series={PROPHET_SERIES}>
    {#snippet close()}
    <!-- ================================= CLOSE ================================= -->
    <section class="doc-sd__close" id="what-the-passage-is-for" use:reveal>
        <p class="doc-sd__eyebrow">What the passage is for</p>
        <h2 class="doc-sd__close-title">A lamb’s face is not evidence. It is the thing being warned about.</h2>
        <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /></p>

        <div class="doc-sd__prose doc-sd__prose--wide">
            {#each VERDICT.points as point}
                <p class="doc-sd__body"><LinkedText text={point} /></p>
            {/each}
        </div>

        <div class="doc-sd__actions">
            <a href="/the-false-prophet" class="doc-sd__btn doc-sd__btn--quiet">The chapter as a whole</a>
            <a href="/the-beast" class="doc-sd__btn">
                The first beast
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                </svg>
            </a>
            <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The dragon behind both</a>
            <a href="/666" class="doc-sd__btn doc-sd__btn--quiet">The number</a>
            <a href="/the-two-witnesses" class="doc-sd__btn doc-sd__btn--quiet">The two witnesses</a>
            <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
        </div>
    </section>
    {/snippet}

    <!-- =============================== REJECTED =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="what-it-is-not" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">The readings turned down</p>
            <h2 class="doc-sd__h2">Ten things the false prophet is not, and why.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={REJECTED.lede} /></p>

            <div class="doc-sd__claims">
                {#each REJECTED.claims as item}
                    <article class="doc-sd__claim">
                        <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                        <div class="doc-sd__claim-ans">
                            <span class="doc-sd__claim-k">Why not</span>
                            <p class="doc-sd__body"><LinkedText text={item.fails} /></p>
                        </div>
                    </article>
                {/each}
            </div>

            <p class="doc-sd__refs"><LinkedText text={REJECTED.refs} /></p>
        </div>
    </section>
</BeastPart>
