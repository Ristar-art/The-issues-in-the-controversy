<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        LAMB_HORNS,
        THE_TWO_HORNS,
        DRAGON_VOICE,
        PROPHET_SERIES
    } from '$lib/data/the-false-prophet.js';
</script>

<BeastPart id="horns" series={PROPHET_SERIES}>
    <!-- =============================== LAMB HORNS =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="two-horns-like-a-lamb" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:11" />b</p>
            <h2 class="doc-sd__h2">The face of the Lamb, and the voice underneath it.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={LAMB_HORNS.quote} />
                <cite><LinkedText text={LAMB_HORNS.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={LAMB_HORNS.lede} /></p>

            <StudyPlate id="lamb-that-speaks" />

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each LAMB_HORNS.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="The face of the Lamb, and the voice underneath it">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each LAMB_HORNS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- =============================== TWO HORNS =============================== -->
    <section class="doc-sd__band" id="the-two-horns" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow">The point he cannot place</p>
            <h2 class="doc-sd__h2">Two horns. Not yet deciphered.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_TWO_HORNS.lede} /></p>

            <ol class="doc-sd__reasons">
                {#each THE_TWO_HORNS.points as point, i}
                    <li class="doc-sd__reason">
                        <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                        <p class="doc-sd__body"><LinkedText text={point} /></p>
                    </li>
                {/each}
            </ol>

            <p class="doc-sd__note"><LinkedText text={THE_TWO_HORNS.note} /></p>
        </div>
    </section>

    <!-- ============================= DRAGON SPEECH ============================= -->
    <section class="doc-sd__band doc-sd__band--alt" id="spake-as-a-dragon" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:11" />c</p>
            <h2 class="doc-sd__h2">The true character of the Second Beast.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={DRAGON_VOICE.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each DRAGON_VOICE.items as item}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={item.term} /></dt>
                        <dd>
                            <LinkedText text={item.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>
        </div>
    </section>
</BeastPart>
