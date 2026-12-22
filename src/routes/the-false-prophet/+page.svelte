<script>
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import HeroExpand from '$lib/components/HeroExpand.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import {
        SUBTITLE,
        WHERE_IT_STANDS,
        THE_TEN,
        NOT_A_MAN,
        PROPHET_PARTS
    } from '$lib/data/the-false-prophet.js';
    import '$lib/styles/dragon.css';

    // The way into Revelation 13:11-15. This page sets the frame; the passage
    // itself is read in five parts under it.
</script>

<Seo
    title="The False Prophet"
    description="Revelation 13:11-15 read as a political empire in the new world rather than a church or a man: the earth is the half of the planet the Bible's history never ran through, the lamb's horns are a disguise rather than a decline, and the title false prophet describes a mouthpiece that points at the first beast - not a miracle worker."
    keywords="revelation 13:11, second beast, beast out of the earth, false prophet, two horns like a lamb, spake as a dragon, image of the beast, fire from heaven, united states in prophecy, sea and earth revelation 10, john the baptist prophet, worship is allegiance, daniel 7 beasts are kingdoms, deadly wound healed, revelation 19:20"
    image="/the false prophet.jpg"
/>

<div class="doc-sd">
    <main>
        <!-- ================================ HERO ================================ -->
        <section class="doc-sd__hero">
            <img
                class="doc-sd__hero-img"
                src="/the false prophet.jpg"
                alt="A lamb-horned beast rising out of cracked ground painted as the American flag, the Capitol dome lit behind it and a red dragon coiled in the storm overhead"
                fetchpriority="high"
            />
            <span class="doc-sd__hero-veil" aria-hidden="true"></span>

            <!-- The plate is very wide and the hero crops it to a tall frame;
                 this gives the whole of it back, the dragon in the sky with it. -->
            <HeroExpand
                src="/the false prophet.jpg"
                alt="A lamb-horned beast rising out of cracked ground painted as the American flag, the Capitol dome lit behind it and a red dragon coiled in the storm overhead"
                caption="The beast out of the earth - Revelation 13:11"
            />

            <div class="doc-sd__hero-text">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:11-15" /> · The friend the dragon finds at the end</p>
                <TitleLockup lead="The" word="False Prophet" photo />
                <p class="doc-sd__lede"><LinkedText text={SUBTITLE} /></p>
            </div>
        </section>

        <InShort />

        <!-- ============================ WHERE IT STANDS ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="where-the-chapter-is" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:17" /> - 13:10</p>
                <h2 class="doc-sd__h2">Half a chapter has already gone. This is the other half of it.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHERE_IT_STANDS.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each WHERE_IT_STANDS.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="Half a chapter has already gone. This is the other half of it">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each WHERE_IT_STANDS.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== VERSE TEN =============================== -->
        <section class="doc-sd__band" id="before-the-second-beast" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:10" /></p>
                <h2 class="doc-sd__h2">Before the second beast, a verse is addressed to the saints.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_TEN.quote} />
                    <cite><LinkedText text={THE_TEN.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_TEN.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_TEN.keys as key}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={key.term} /></dt>
                            <dd>
                                <LinkedText text={key.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="Before the second beast, a verse is addressed to the saints">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_TEN.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={THE_TEN.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- =============================== NOT A MAN =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="not-a-man" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The rule that decides everything after it</p>
                <h2 class="doc-sd__h2">Whatever this is, it is not a person and not a church.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={NOT_A_MAN.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each NOT_A_MAN.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="Whatever this is, it is not a person and not a church">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each NOT_A_MAN.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={NOT_A_MAN.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- ============================== THE PARTS ============================== -->
        <section class="doc-sd__band" id="the-five-parts" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The rest, in five parts</p>
                <h2 class="doc-sd__h2">The rest of the passage, read in five sittings.</h2>
                <p class="doc-sd__lede">
                    So far: where the chapter stands, the verse spoken to the saints, and the rule for
                    reading a beast. The rest follows the passage in order, from verse 11.
                </p>

                <ol class="doc-sd__parts">
                    {#each PROPHET_PARTS as part}
                        <li>
                            <a class="doc-sd__door" href={part.href}>
                                <p class="doc-sd__door-k">{part.kicker}</p>
                                <h3 class="doc-sd__door-title">{part.title} <span class="doc-sd__em">{part.titleEm}</span></h3>
                                <p class="doc-sd__door-blurb">{part.blurb}</p>
                                <p class="doc-sd__door-passage">{part.passage}</p>
                            </a>
                        </li>
                    {/each}
                </ol>
            </div>
        </section>

        <!-- ================================= CLOSE ================================= -->
        <section class="doc-sd__close" id="where-to-begin" use:reveal>
            <p class="doc-sd__eyebrow">Where to begin</p>
            <h2 class="doc-sd__close-title">Start where the second beast comes up.</h2>
            <p class="doc-sd__lede"><LinkedText text={PROPHET_PARTS[0].blurb} /></p>

            <div class="doc-sd__actions">
                <a href={PROPHET_PARTS[0].href} class="doc-sd__btn">
                    Start with part one
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-beast" class="doc-sd__btn doc-sd__btn--quiet">The first beast</a>
                <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
            </div>
        </section>
    </main>
</div>

<style>
    /* The plate is lit from the left - a sunburst behind the Capitol, exactly
       where the type sits - so the crop sits high enough to keep the dragon in
       frame. Nothing tints the photo any more; the hero text's own shadow
       carries the contrast. */
    .doc-sd__hero-img {
        object-position: center 36%;
    }

</style>
