<script>
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { THE_MONTHS, BLASPHEMY, THE_SAINTS } from '$lib/data/the-beast.js';
</script>

<BeastPart id="saints">
    <!-- ============================== FORTY-TWO MONTHS ============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-forty-two-months" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:5" /></p>
            <h2 class="doc-sd__h2">The hardest verse on the page, and the one that allows the least room.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_MONTHS.quote} />
                <cite><LinkedText text={THE_MONTHS.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_MONTHS.lede} /></p>

            <p class="doc-sd__body"><LinkedText text={THE_MONTHS.parallel.lede} /></p>

            <Fold about="The hardest verse on the page, and the one that allows the least room">
                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each THE_MONTHS.parallel.pair as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <p class="doc-sd__card-k"><LinkedText text={item.who} /></p>
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    <p class="doc-sd__body"><LinkedText text={THE_MONTHS.keeps} /></p>
                    {#each THE_MONTHS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow"><LinkedText text={THE_MONTHS.resolution.eyebrow} /></p>
                    <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_MONTHS.resolution.lede} /></p>

                    <ol class="doc-sd__reasons">
                        {#each THE_MONTHS.resolution.points as point, i}
                            <li class="doc-sd__reason">
                                <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            </li>
                        {/each}
                    </ol>

                    <p class="doc-sd__refs"><LinkedText text={THE_MONTHS.resolution.refs} /></p>
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_MONTHS.note} /></p>
            </Fold>
        </div>
    </section>

    <!-- =============================== BLASPHEMY =============================== -->
    <section class="doc-sd__band" id="the-name-of-blasphemy" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:1" /> · <LinkedText text="Revelation 13:6" /></p>
            <h2 class="doc-sd__h2">Blasphemy does not have to mean a man claiming to be God.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={BLASPHEMY.quote} />
                <cite><LinkedText text={BLASPHEMY.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={BLASPHEMY.lede} /></p>

            <div class="doc-sd__turn">
                <div class="doc-sd__split">
                    <div>
                        <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                            <LinkedText text={BLASPHEMY.isaiah.quote} />
                            <cite><LinkedText text={BLASPHEMY.isaiah.refs} /></cite>
                        </blockquote>
                        <p class="doc-sd__body"><LinkedText text={BLASPHEMY.isaiah.note} /></p>
                        <!-- <p class="doc-sd__body">
                            This officer has appeared before in the study: the same Assyrian at the same
                            wall, whose words stand under the <a href="/the-beast/seven-heads#assyria">second head</a>.
                        </p> -->
                    </div>

                    <figure class="sw-rab">
                        <img
                            src="/rabshakeh at the wall.jpg"
                            alt="Rabshakeh, the Assyrian field commander, standing below the walls of Jerusalem and shouting up at the defenders on the wall"
                            width="225"
                            height="300"
                            loading="lazy"
                        />
                        <figcaption>Rabshakeh at the wall - Isaiah 36.</figcaption>
                    </figure>
                </div>
            </div>

            <Fold about="Blasphemy does not have to mean a man claiming to be God">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each BLASPHEMY.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- ============================== THE SAINTS ============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-patience-of-the-saints" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:7-10" /></p>
            <h2 class="doc-sd__h2">War with the saints, and two verses addressed to the losing side.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_SAINTS.quote} />
                <cite><LinkedText text={THE_SAINTS.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_SAINTS.lede} /></p>

            <div class="doc-sd__grid doc-sd__grid--2">
                {#each THE_SAINTS.versions as item}
                    <article class="doc-sd__card doc-sd__card--face">
                        <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                        <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                        <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                    </article>
                {/each}
            </div>

            <Fold about="War with the saints, and two verses addressed to the losing side">
                <div class="doc-sd__claims doc-sd__claims--after">
                    <article class="doc-sd__claim">
                        <p class="doc-sd__claim-text">“<LinkedText text={THE_SAINTS.rejected.claim} />”</p>
                        <div class="doc-sd__claim-ans">
                            <span class="doc-sd__claim-k">Why not</span>
                            <p class="doc-sd__body"><LinkedText text={THE_SAINTS.rejected.fails} /></p>
                        </div>
                    </article>
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_SAINTS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                    <p class="doc-sd__refs"><LinkedText text={THE_SAINTS.sources} /></p>
                </div>
            </Fold>
        </div>
    </section>

</BeastPart>

<style>
    .sw-rab { margin: 0; display: grid; gap: 0.9rem; justify-items: start; }
    .sw-rab img {
        display: block;
        width: 100%;
        max-width: 17.5rem;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    .sw-rab figcaption {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.14em;
        line-height: 1.9;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
</style>
