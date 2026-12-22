<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        SEA_AND_EARTH,
        WHICH_POWER,
        NOT_IN_THE_PROPHECY,
        PROPHET_SERIES
    } from '$lib/data/the-false-prophet.js';
</script>

<BeastPart id="power" series={PROPHET_SERIES}>
    <!-- ============================= SEA AND EARTH ============================= -->
    <section class="doc-sd__band doc-sd__band--alt" id="sea-and-earth" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:11" />a</p>
            <h2 class="doc-sd__h2">One beast came out of the sea. This one comes out of the earth.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={SEA_AND_EARTH.quote} />
                <cite><LinkedText text={SEA_AND_EARTH.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={SEA_AND_EARTH.lede} /></p>

            <StudyPlate id="two-beasts" />

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each SEA_AND_EARTH.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="One beast came out of the sea. This one comes out of the earth">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each SEA_AND_EARTH.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={SEA_AND_EARTH.note} /></p>
            </Fold>
        </div>
    </section>

    <!-- ============================== WHICH POWER ============================== -->
    <section class="doc-sd__band" id="which-power" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">The identification</p>
            <h2 class="doc-sd__h2">Only one power in that half of the world is large enough to be used.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHICH_POWER.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each WHICH_POWER.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="Only one power in that half of the world is large enough to be used">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WHICH_POWER.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- ========================== NOT IN THE PROPHECY ========================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="not-in-the-prophecy" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">Influence is not the same as being in the vision</p>
            <h2 class="doc-sd__h2">The powers everybody expects to find here, and why they are not.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={NOT_IN_THE_PROPHECY.lede} /></p>

            <div class="doc-sd__grid doc-sd__grid--2">
                {#each NOT_IN_THE_PROPHECY.items as item}
                    <article class="doc-sd__card doc-sd__card--face">
                        <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                        <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                        <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                    </article>
                {/each}
            </div>

            <Fold about="The powers everybody expects to find here, and why they are not">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each NOT_IN_THE_PROPHECY.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>
</BeastPart>
