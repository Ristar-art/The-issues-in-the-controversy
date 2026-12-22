<script>
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { THE_BODY, THE_SEAT, THE_WOUND, THE_WORSHIP } from '$lib/data/the-beast.js';
</script>

<BeastPart id="power">
    {#snippet art()}
        <img
            src="/the dragon and the beast.png"
            alt="The seven-headed red dragon on a burning shore faces the beast rising out of the sea, a leopard-bodied beast with a lion's mouth, several heads, and ten crowned horns on its back"
            width="1672"
            height="941"
            fetchpriority="high"
        />
    {/snippet}

    <!-- ================================ THE BODY ================================ -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-body-of-the-beast" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:2" /></p>
            <h2 class="doc-sd__h2">Four animals, already named, in one body.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_BODY.quote} />
                <cite><LinkedText text={THE_BODY.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_BODY.lede} /></p>

            <div class="doc-sd__grid doc-sd__grid--4">
                {#each THE_BODY.grid as item}
                    <article class="doc-sd__card doc-sd__card--slim doc-sd__card--face">
                        <p class="doc-sd__card-k"><LinkedText text={item.who} /></p>
                        <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                        <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                        <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                    </article>
                {/each}
            </div>

            <Fold about="Four animals, already named, in one body">
                <div class="pw-compare">
                    <figure class="pw-plate">
                        <img
                            src="/Daniel’s Four Beasts Amidst the Storm.webp"
                            alt="Daniel's beasts rising out of a stormy sea: a winged lion on a rock, a bear with three ribs in its mouth, a leopard with four wings and four heads, and a dreadful iron-toothed beast with ten horns"
                            width="1672"
                            height="941"
                            loading="lazy"
                        />
                        <figcaption>Daniel 7 - four beasts, one after another: lion, bear, leopard, and the dreadful fourth.</figcaption>
                    </figure>

                    <figure class="pw-plate">
                        <img
                            src="/daniels beasts in one body.webp"
                            alt="The seven-headed beast rising from a stormy sea, labelled: the lion's mouth (roaring authority), the bear's feet (power and might) and the leopard's body (agility and dominion). A panel reads: the four beasts in the beast - lion, mouth; bear, feet; leopard, body"
                            width="1672"
                            height="941"
                            loading="lazy"
                        />
                        <figcaption>Revelation 13 - the same animals in one body, on one beast.</figcaption>
                    </figure>
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_BODY.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- ================================ THE SEAT ================================ -->
    <section class="doc-sd__band" id="the-dragon-gave-him-his-seat" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:2" /></p>
            <h2 class="doc-sd__h2">And the dragon gave him his power, and his seat.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_SEAT.lede} /></p>

            <div class="doc-sd__claims">
                <article class="doc-sd__claim">
                    <p class="doc-sd__claim-text">“<LinkedText text={THE_SEAT.rejected.claim} />”</p>
                    <Fold label="Why not" tight>
                        <p class="doc-sd__body"><LinkedText text={THE_SEAT.rejected.fails} /></p>
                    </Fold>
                </article>
            </div>

            <Fold about="And the dragon gave him his power, and his seat">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_SEAT.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                    <p class="doc-sd__refs"><LinkedText text={THE_SEAT.refs} /></p>
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_SEAT.note} /></p>
            </Fold>
        </div>
    </section>

    <!-- =============================== THE WOUND =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-deadly-wound" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:3" /></p>
            <h2 class="doc-sd__h2">One head, wounded to death, and the wound healed.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_WOUND.quote} />
                <cite><LinkedText text={THE_WOUND.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WOUND.lede} /></p>

            <div class="doc-sd__grid doc-sd__grid--4">
                {#each THE_WOUND.keys as item}
                    <article class="doc-sd__card doc-sd__card--slim">
                        <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                        <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                        <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                    </article>
                {/each}
            </div>

            <Fold about="One head, wounded to death, and the wound healed">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WOUND.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <div class="doc-sd__claims doc-sd__claims--after">
                    <article class="doc-sd__claim">
                        <p class="doc-sd__claim-text">“<LinkedText text={THE_WOUND.rejected.claim} />”</p>
                        <div class="doc-sd__claim-ans">
                            <span class="doc-sd__claim-k">Why not</span>
                            <p class="doc-sd__body"><LinkedText text={THE_WOUND.rejected.fails} /></p>
                        </div>
                    </article>
                </div>

                <!-- The sittings disagree here, and the page says so rather
                     than picking the tidier of the two. -->
                <p class="doc-sd__note"><LinkedText text={THE_WOUND.tension} /></p>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow"><LinkedText text={THE_WOUND.turn.eyebrow} /></p>
                    <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WOUND.turn.lede} /></p>
                    <p class="doc-sd__body"><LinkedText text={THE_WOUND.turn.note} /></p>
                </div>
            </Fold>
        </div>
    </section>

    <!-- ============================== THE WORSHIP ============================== -->
    <section class="doc-sd__band" id="what-worship-means" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:4" /> · <LinkedText text="Revelation 13:8" /></p>
            <h2 class="doc-sd__h2">The whole earth worships it, including the people who worship nothing.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_WORSHIP.quote} />
                <cite><LinkedText text={THE_WORSHIP.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WORSHIP.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each THE_WORSHIP.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="The whole earth worships it, including the people who worship nothing">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WORSHIP.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                    <p class="doc-sd__refs"><LinkedText text={THE_WORSHIP.sources} /></p>
                </div>
            </Fold>
        </div>
    </section>

</BeastPart>

<style>
    /* Daniel's beasts beside John's one beast, for comparison. The right-hand
       plate carries its own labels, so the pair runs the full width of the band. */
    .pw-compare {
        margin: clamp(2rem, 4vw, 3rem) 0 0;
        display: grid;
        gap: clamp(1.25rem, 2.5vw, 2rem);
    }
    @media (min-width: 900px) {
        .pw-compare { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    .pw-plate {
        margin: 0;
        display: grid;
        gap: 0.9rem;
        align-content: start;
    }
    .pw-plate img {
        display: block;
        width: 100%;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    .pw-plate figcaption {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.14em;
        line-height: 1.9;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
</style>
