<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { REJECTED, VERDICT } from '$lib/data/the-beast.js';
</script>

<BeastPart id="not">
    <!-- =============================== REJECTED =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="what-the-beast-is-not" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">The readings turned down</p>
            <h2 class="doc-sd__h2">Ten readings the beast is not, and why.</h2>
            <StudyPlate id="composite-beast" />
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={REJECTED.lede} /></p>

            <div class="doc-sd__claims">
                {#each REJECTED.claims as item}
                    <article class="doc-sd__claim">
                        <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                        <Fold label="Why not" tight>
                            <p class="doc-sd__body"><LinkedText text={item.fails} /></p>
                        </Fold>
                    </article>
                {/each}
            </div>

            <p class="doc-sd__refs"><LinkedText text={REJECTED.refs} /></p>
        </div>
    </section>

    {#snippet close()}
        <section class="doc-sd__close" id="what-the-chapter-is-for" use:reveal>
            <p class="doc-sd__eyebrow">What the chapter is for</p>
            <h2 class="doc-sd__close-title">Not a riddle about the future. A record with seven entries.</h2>
            <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /></p>

            <div class="doc-sd__prose doc-sd__prose--wide">
                {#each VERDICT.points as point}
                    <p class="doc-sd__body"><LinkedText text={point} /></p>
                {/each}
            </div>

            <div class="doc-sd__actions">
                <a href="/the-false-prophet" class="doc-sd__btn">
                    The beast out of the earth
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-beast" class="doc-sd__btn doc-sd__btn--quiet">The chapter as a whole</a>
                <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The dragon behind it</a>
                <a href="/the-two-witnesses" class="doc-sd__btn doc-sd__btn--quiet">The two witnesses</a>
                <a href="/the-bigger-picture/daniel" class="doc-sd__btn doc-sd__btn--quiet">The visions of Daniel</a>
            </div>
        </section>
    {/snippet}
</BeastPart>
