<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        THE_WONDERS,
        THE_IMAGE,
        THE_LIFE,
        PROPHET_SERIES
    } from '$lib/data/the-false-prophet.js';
</script>

<BeastPart id="image" series={PROPHET_SERIES}>
    <!-- ================================ WONDERS ================================ -->
    <section class="doc-sd__band doc-sd__band--alt" id="fire-from-heaven" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:13" /></p>
            <h2 class="doc-sd__h2">Fire out of the sky, and what fire is for.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_WONDERS.quote} />
                <cite><LinkedText text={THE_WONDERS.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WONDERS.lede} /></p>

            <StudyPlate id="fire-from-heaven" />

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each THE_WONDERS.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="Fire out of the sky, and what fire is for">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WONDERS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_WONDERS.note} /></p>
            </Fold>
        </div>
    </section>

    <!-- ================================= IMAGE ================================= -->
    <section class="doc-sd__band" id="the-image" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:14" /></p>
            <h2 class="doc-sd__h2">Living under similer principles to that of the beast.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_IMAGE.quote} />
                <cite><LinkedText text={THE_IMAGE.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_IMAGE.lede} /></p>

            <StudyPlate id="image-of-the-beast" />

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each THE_IMAGE.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <p class="doc-sd__note"><LinkedText text={THE_IMAGE.note} /></p>
        </div>
    </section>

    <!-- ============================== GIVEN LIFE ============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-image-lives" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:15" /></p>
            <h2 class="doc-sd__h2">It speaks, and it has teeth.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_LIFE.quote} />
                <cite><LinkedText text={THE_LIFE.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_LIFE.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each THE_LIFE.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="It speaks, and it has teeth">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_LIFE.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>
</BeastPart>
