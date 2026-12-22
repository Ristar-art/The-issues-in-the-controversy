<script>
    import Fold from '$lib/components/Fold.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import BeastPart from '$lib/components/BeastPart.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { THE_HORNS, WOMAN } from '$lib/data/the-beast.js';
</script>

<BeastPart id="horns" image="/the woman on the beast.webp">
    {#snippet art()}
        <img
            src="/the woman on the beast.webp"
            alt="A woman in a crown, scarlet and purple robes and gold jewellery, holding a golden cup as she rides a beast with a lion, bear and leopards' heads. Ten crowned horns rise from its back behind the heads, against a stormy desert sky"
            width="1131"
            height="945"
            fetchpriority="high"
        />
    {/snippet}

    <!-- =============================== THE HORNS =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-ten-horns" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:1" /> · <LinkedText text="Revelation 17:12" /></p>
            <h2 class="doc-sd__h2">Ten horns, ten crowns, and not one of them on a head.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={THE_HORNS.quote} />
                <cite><LinkedText text={THE_HORNS.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_HORNS.lede} /></p>

            <dl class="doc-sd__keys doc-sd__keys--pair">
                {#each THE_HORNS.keys as key}
                    <div class="doc-sd__key">
                        <dt><LinkedText text={key.term} /></dt>
                        <dd>
                            <LinkedText text={key.meaning} />
                            <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                        </dd>
                    </div>
                {/each}
            </dl>

            <Fold about="Ten horns, ten crowns, and not one of them on a head">
                <figure class="hw-detail">
                    <div class="hw-detail__frame">
                        <img
                            src="/the woman on the beast.webp"
                            alt="Detail of the beast: the ten crowned horns rising in a row out of its back and shoulders, behind and above the heads"
                            width="1131"
                            height="945"
                            loading="lazy"
                        />
                    </div>
                    <figcaption>
                        This depiction is closer to the truth than most. The horns come up out of the shoulders - rooted in the body. Not one of them grows out of a head.
                    </figcaption>
                </figure>
            </Fold>
        </div>
    </section>

    <!-- ============================ WHAT THEY DO ============================ -->
    <section class="doc-sd__band" id="what-the-horns-do" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text="Revelation 17:12-17" /></p>
            <h2 class="doc-sd__h2">One hour, one mind, and one body to give it to.</h2>
            <p class="doc-sd__lede doc-sd__lede--tight">
                Chapter 17 does not leave the horns as a symbol to be decoded. It tells what they do
                with the hour they are given, in four steps - and the last of them is the reason the
                woman comes into the story at all.
            </p>

            <ol class="doc-sd__reasons">
                {#each THE_HORNS.acts as act, i}
                    <li class="doc-sd__reason">
                        <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                            <p class="hw-act"><LinkedText text={act.term} /></p>
                            <p class="doc-sd__body"><LinkedText text={act.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={act.refs} /></p>
                        </div>
                    </li>
                {/each}
            </ol>
        </div>
    </section>

    <!-- =============================== THE WOMAN =============================== -->
    <section class="doc-sd__band doc-sd__band--alt" id="the-woman" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text={WOMAN.refs} /></p>
            <h2 class="doc-sd__h2">She has no horns of her own. That is why she rides.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={WOMAN.quote} />
                <cite><LinkedText text="Revelation 17:5" /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WOMAN.lede} /></p>

            <div class="doc-sd__split">
                <dl class="doc-sd__keys">
                    {#each WOMAN.traits as trait}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={trait.term} /></dt>
                            <dd>
                                <LinkedText text={trait.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={trait.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <figure class="hw-figure">
                    <img
                        src="/the bride and the harlot.webp"
                        alt="Two women side by side. On the left, a woman in a golden gown crowned with a ring of stars stands in radiant clouds with her arms open. On the right, a woman in scarlet and purple holding a golden cup rides a beast with crowned horns, under a dark and burning sky"
                        width="1672"
                        height="941"
                        loading="lazy"
                    />
                    <figcaption>One figure in prophecy, faithful and fallen: clothed with the sun, then seated on the beast.</figcaption>
                </figure>
            </div>

            <Fold about="She has no horns of her own. That is why she rides">
                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WOMAN.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </Fold>
        </div>
    </section>

    <!-- ============================== HOW IT ENDS ============================== -->
    <section class="doc-sd__band" id="how-the-ride-ends" use:reveal>
        <div class="doc-sd__wrap">
            <p class="doc-sd__eyebrow"><LinkedText text={WOMAN.end.refs} /></p>
            <h2 class="doc-sd__h2">The power she borrowed is the power that burns her.</h2>

            <blockquote class="doc-sd__pull">
                <LinkedText text={WOMAN.end.quote} />
                <cite><LinkedText text={WOMAN.end.refs} /></cite>
            </blockquote>

            <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WOMAN.end.note} /></p>

            <div class="doc-sd__split">
                <div class="doc-sd__prose">
                    {#each THE_HORNS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <figure class="hw-figure">
                    <img
                        src="/the horns turn on the woman.webp"
                        alt="The ten crowned horns and the beast's heads turning on the woman: she lies in torn scarlet and purple robes among her spilled golden cup, crown and jewels, while a city burns on the horizon"
                        width="1671"
                        height="941"
                        loading="lazy"
                    />
                    <figcaption>“These shall hate the whore, and shall make her desolate and naked” - Revelation 17:16.</figcaption>
                </figure>
            </div>

            <p class="doc-sd__note"><LinkedText text={THE_HORNS.note} /></p>
        </div>
    </section>
</BeastPart>

<style>
    .hw-act {
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.1rem, 1.9vw, 1.3rem);
        line-height: 1.3;
        color: var(--doc-ink);
        margin: 0 0 0.6rem;
    }

    .hw-detail {
        margin: clamp(2rem, 4vw, 3rem) 0 0;
        display: grid;
        gap: 0.9rem;
        max-width: 34rem;
        align-content: start;
    }
    .hw-detail__frame {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        aspect-ratio: 4 / 3;
    }
    /* The plate is 1131 x 945. This window shows its left 55% and the band from
       about a fifth to a half of its height: all ten crowned horns in their
       row, and the shoulders of the heads they stand behind. */
    .hw-detail__frame img {
        position: absolute;
        width: 182%;
        max-width: none;
        height: auto;
        left: -24.1%;
        top: -4.3%;
        filter: contrast(1.05) saturate(0.95);
    }
    .hw-figure { margin: 0; display: grid; gap: 0.9rem; align-content: start; }
    .hw-figure img {
        display: block;
        width: 100%;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    .hw-detail figcaption,
    .hw-figure figcaption {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.14em;
        line-height: 1.9;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
</style>
