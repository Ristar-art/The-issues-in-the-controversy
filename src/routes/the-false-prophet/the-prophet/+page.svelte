<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        BEFORE_HIM,
        WHY_PROPHET,
        THE_WORSHIP,
        PROPHET_SERIES
    } from '$lib/data/the-false-prophet.js';
</script>

<BeastPart id="prophet" series={PROPHET_SERIES}>
    <!-- =============================== BEFORE HIM =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="before-him" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:12" />a</p>
            <h2 class="doc-sd__h2">Not after the first beast. In front of it, while it watches.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={BEFORE_HIM.quote} />
                <cite><LinkedText text={BEFORE_HIM.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={BEFORE_HIM.lede} /></p>

            <StudyPlate id="dragon-and-two-beasts" />

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each BEFORE_HIM.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="Not after the first beast. In front of it, while it watches">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each BEFORE_HIM.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- ============================== WHY A PROPHET ============================== -->
    <section class="doc-sd__band" id="why-a-prophet" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 16:13" /> · 19:20 · 20:10</p>
            <h2 class="doc-sd__h2">Why a political power is called a prophet.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHY_PROPHET.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each WHY_PROPHET.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="Why a political power is called a prophet">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WHY_PROPHET.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={WHY_PROPHET.note} /></p>
            </Fold>
        </div>
    </section>

    <!-- ================================ WORSHIP ================================ -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-worship" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:12" />b</p>
            <h2 class="doc-sd__h2">Nobody is going to be asked to admire Europe.</h2>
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

            <Fold about="Nobody is going to be asked to admire Europe">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WORSHIP.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>
</BeastPart>
