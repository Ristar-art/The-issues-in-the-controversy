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
        PART_TWO,
        THE_STANDING,
        ONE_BEAST,
        FOUR_PLACES,
        VERDICT,
        BEAST_PARTS
    } from '$lib/data/the-beast.js';
    import '$lib/styles/dragon.css';

    // The way into Revelation 13:1-10. This page sets the frame - where the
    // chapter stands, who calls the beast up, what a beast is, where else it
    // appears - and the passage itself is read in five parts under it.
</script>

<Seo
    title="The Beast"
    description="Revelation 13:1-10 read as the career of Satan's kingdom rather than the history of one church: seven heads are seven empires from Egypt to a modified Rome, the beast is political and the woman who rides it is religious, and the chapter stands in the last crisis rather than the dark ages."
    keywords="revelation 13, beast from the sea, seven heads ten horns, revelation 17, seven mountains seven kings, egypt assyria babylon medo-persia greece rome, deadly wound healed, bottomless pit, the eighth king, forty two months, mark of the beast, name of blasphemy, isaiah 36 rabshakeh, patience of the saints, the beast is not the papacy"
    image="/the dragon and the beast.png"
/>

<div class="doc-sd">
    <main>
        <!-- ================================ HERO ================================ -->
        <section class="doc-sd__hero">
            <img
                class="doc-sd__hero-img"
                src="/the dragon and the beast.png"
                alt="A seven-headed beast with a leopard's body rising out of a storm-lashed sea, ten crowned horns standing behind the heads and the word Blasphemy written across them"
                fetchpriority="high"
            />
            <span class="doc-sd__hero-veil" aria-hidden="true"></span>

            <!-- The plate is very wide and the hero crops it to a tall frame;
                 this gives the whole of it back, heads and horns together. -->
            <HeroExpand
                src="/the dragon and the beast.png"
                alt="A seven-headed beast with a leopard's body rising out of a storm-lashed sea, ten crowned horns standing behind the heads and the word Blasphemy written across them"
                caption="The beast out of the sea - Revelation 13"
            />

            <div class="doc-sd__hero-text">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:1-10" /> · What the dragon calls up</p>
                <TitleLockup lead="The" word="Beast" photo />
                <p class="doc-sd__lede"><LinkedText text={SUBTITLE} /></p>
            </div>
        </section>

        <InShort />

        <!-- ============================== PART TWO ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="where-the-book-turns" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 4" /> - 19</p>
                <h2 class="doc-sd__h2">One kingdom has been examined. This is the other one’s record.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={PART_TWO.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each PART_TWO.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="One kingdom has been examined. This is the other one’s record">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each PART_TWO.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================== THE STANDING ============================== -->
        <section class="doc-sd__band" id="who-stood-on-the-sand" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:1" /></p>
                <h2 class="doc-sd__h2">Somebody is standing on the shore. The versions disagree about who.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_STANDING.quote} />
                    <cite><LinkedText text={THE_STANDING.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_STANDING.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each THE_STANDING.versions as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="Somebody is standing on the shore. The versions disagree about who">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_STANDING.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={THE_STANDING.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- =============================== ONE BEAST =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="what-a-beast-is" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The identification</p>
                <h2 class="doc-sd__h2">The beast is a kingdom, not a church.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={ONE_BEAST.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each ONE_BEAST.keys as key}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={key.term} /></dt>
                            <dd>
                                <LinkedText text={key.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="The beast is a kingdom, not a church">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each ONE_BEAST.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <!-- The one argument the whole reading rests on. -->
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow"><LinkedText text={ONE_BEAST.turn.eyebrow} /></p>
                        <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={ONE_BEAST.turn.lede} /></p>
                        <div class="doc-sd__prose doc-sd__prose--wide">
                            {#each ONE_BEAST.turn.points as point}
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            {/each}
                            <p class="doc-sd__refs"><LinkedText text={ONE_BEAST.turn.refs} /></p>
                        </div>
                    </div>

                    <p class="doc-sd__note"><LinkedText text={ONE_BEAST.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- ============================== FOUR PLACES ============================== -->
        <section class="doc-sd__band" id="one-beast-four-places" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 11" /> · 13 · 17 · 19</p>
                <h2 class="doc-sd__h2">The book says “the beast”, and means the same one every time.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={FOUR_PLACES.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each FOUR_PLACES.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="The book says “the beast”, and means the same one every time">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each FOUR_PLACES.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow"><LinkedText text={FOUR_PLACES.turn.eyebrow} /></p>
                        <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={FOUR_PLACES.turn.lede} /></p>
                        <div class="doc-sd__prose doc-sd__prose--wide">
                            {#each FOUR_PLACES.turn.points as point}
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            {/each}
                            <p class="doc-sd__refs"><LinkedText text={FOUR_PLACES.turn.refs} /></p>
                        </div>
                    </div>

                    <p class="doc-sd__note"><LinkedText text={FOUR_PLACES.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- ============================== THE PARTS ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-five-parts" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The study, in five parts</p>
                <h2 class="doc-sd__h2">The rest of the passage, read in five sittings.</h2>
                <p class="doc-sd__lede">
                    So far: where the chapter stands, who called the beast up, what kind of thing a
                    beast is, and where else the book shows it. The rest follows the passage in order.
                    Chapter 17 explains the heads and horns that verse 1 only lists, so the study goes
                    there first. Then it comes back to verse 2 and reads on to verse 10.
                </p>

                <ol class="doc-sd__parts">
                    {#each BEAST_PARTS as part}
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
            <h2 class="doc-sd__close-title">Not a riddle about the future. A record with seven entries.</h2>
            <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /> The first part reads the seven, one at a time.</p>

            <div class="doc-sd__actions">
                <a href={BEAST_PARTS[0].href} class="doc-sd__btn">
                    Start with the seven heads
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The dragon behind it</a>
                <a href="/the-false-prophet" class="doc-sd__btn doc-sd__btn--quiet">The false prophet</a>
                <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
            </div>
        </section>
    </main>
</div>

<style>
    /* The plate is brightest where the type goes - a lit lion's head, dead
       centre - so the crop sits a little higher. Nothing tints the photo any
       more; the hero text's own shadow carries the contrast. */
    .doc-sd__hero-img {
        object-position: center 32%;
    }

</style>
