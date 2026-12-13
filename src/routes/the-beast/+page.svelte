<script>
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
        THE_HEADS,
        THE_EMPIRES,
        NOT_BABYLON,
        THE_HORNS,
        SEA_AND_PIT,
        THE_BODY,
        THE_SEAT,
        THE_WOUND,
        THE_WORSHIP,
        THE_MONTHS,
        BLASPHEMY,
        THE_SAINTS,
        REJECTED,
        HELD_OVER,
        VERDICT
    } from '$lib/data/the-beast.js';
    import '$lib/styles/dragon.css';

    // Revelation 13:1-10 in verse order. The two series behind it cover
    // different halves of the passage, so the page reads as one walk and only
    // says "held over" where neither of them arrives.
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each PART_TWO.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_STANDING.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_STANDING.note} /></p>
            </div>
        </section>

        <!-- =============================== ONE BEAST =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="what-a-beast-is" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The identification</p>
                <h2 class="doc-sd__h2">Prophecy stops and tells you what the animal means.</h2>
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
            </div>
        </section>

        <!-- =============================== THE HEADS =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-seven-heads" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 17:9-10" /></p>
                <h2 class="doc-sd__h2">Chapter 17 draws the same beast, and then explains it.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_HEADS.quote} />
                    <cite><LinkedText text={THE_HEADS.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_HEADS.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_HEADS.keys as key}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={key.term} /></dt>
                            <dd>
                                <LinkedText text={key.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_HEADS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- ============================== THE EMPIRES ============================== -->
        <section class="doc-sd__band" id="the-seven-empires" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The heads, named</p>
                <h2 class="doc-sd__h2">Seven empires, in the order they came for the church.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_EMPIRES.lede} /></p>

                <ol class="doc-sd__track">
                    {#each THE_EMPIRES.stops as stop}
                        <li class="doc-sd__stop" class:doc-sd__stop--here={stop.here}>
                            <span class="doc-sd__stop-era"><LinkedText text={stop.era} /></span>
                            <h3 class="doc-sd__stop-title"><LinkedText text={stop.title} /></h3>
                            <p class="doc-sd__stop-note"><LinkedText text={stop.note} /></p>
                            {#if stop.here}
                                <p class="doc-sd__flag"><LinkedText text={stop.here} /></p>
                            {/if}
                        </li>
                    {/each}
                </ol>

                <p class="doc-sd__refs"><LinkedText text={THE_EMPIRES.refs} /></p>
                <p class="doc-sd__note"><LinkedText text={THE_EMPIRES.note} /></p>
            </div>
        </section>

        <!-- ============================== NOT BABYLON ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="why-not-start-at-babylon" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The objection to the list</p>
                <h2 class="doc-sd__h2">Daniel starts at Babylon. Revelation was never under that rule.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={NOT_BABYLON.lede} /></p>

                <div class="doc-sd__claims">
                    {#each NOT_BABYLON.claims as item}
                        <article class="doc-sd__claim">
                            <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                            <div class="doc-sd__claim-ans">
                                <span class="doc-sd__claim-k">Why not</span>
                                <p class="doc-sd__body"><LinkedText text={item.fails} /></p>
                            </div>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={NOT_BABYLON.note} /></p>
            </div>
        </section>

        <!-- =============================== THE HORNS =============================== -->
        <section class="doc-sd__band" id="the-ten-horns" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_HORNS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_HORNS.note} /></p>
            </div>
        </section>

        <!-- ============================== SEA AND PIT ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-sea-and-the-pit" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 17:8" /> · <LinkedText text="Revelation 9:1-11" /></p>
                <h2 class="doc-sd__h2">It came up out of the sea six times. The last time it comes up somewhere else.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={SEA_AND_PIT.quote} />
                    <cite><LinkedText text={SEA_AND_PIT.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={SEA_AND_PIT.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--4">
                    {#each SEA_AND_PIT.keys as item}
                        <article class="doc-sd__card doc-sd__card--slim doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each SEA_AND_PIT.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={SEA_AND_PIT.note} /></p>
            </div>
        </section>

        <!-- ================================ THE BODY ================================ -->
        <section class="doc-sd__band" id="the-body-of-the-beast" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_BODY.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- ================================ THE SEAT ================================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-dragon-gave-him-his-seat" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:2" /></p>
                <h2 class="doc-sd__h2">And the dragon gave him his power, and his seat.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_SEAT.lede} /></p>

                <div class="doc-sd__claims">
                    <article class="doc-sd__claim">
                        <p class="doc-sd__claim-text">“<LinkedText text={THE_SEAT.rejected.claim} />”</p>
                        <div class="doc-sd__claim-ans">
                            <span class="doc-sd__claim-k">Why not</span>
                            <p class="doc-sd__body"><LinkedText text={THE_SEAT.rejected.fails} /></p>
                        </div>
                    </article>
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_SEAT.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                    <p class="doc-sd__refs"><LinkedText text={THE_SEAT.refs} /></p>
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_SEAT.note} /></p>
            </div>
        </section>

        <!-- =============================== THE WOUND =============================== -->
        <section class="doc-sd__band" id="the-deadly-wound" use:reveal>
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
            </div>
        </section>

        <!-- ============================== THE WORSHIP ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="what-worship-means" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WORSHIP.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                    <p class="doc-sd__refs"><LinkedText text={THE_WORSHIP.refs} /></p>
                </div>
            </div>
        </section>

        <!-- ============================== FORTY-TWO MONTHS ============================== -->
        <section class="doc-sd__band" id="the-forty-two-months" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:5" /></p>
                <h2 class="doc-sd__h2">The hardest verse on the page, and the one he gives least ground on.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_MONTHS.quote} />
                    <cite><LinkedText text={THE_MONTHS.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_MONTHS.lede} /></p>

                <p class="doc-sd__body"><LinkedText text={THE_MONTHS.parallel.lede} /></p>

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
            </div>
        </section>

        <!-- =============================== BLASPHEMY =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-name-of-blasphemy" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:1" /> · <LinkedText text="Revelation 13:6" /></p>
                <h2 class="doc-sd__h2">Blasphemy does not have to mean a man claiming to be God.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={BLASPHEMY.quote} />
                    <cite><LinkedText text={BLASPHEMY.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={BLASPHEMY.lede} /></p>

                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                        <LinkedText text={BLASPHEMY.isaiah.quote} />
                        <cite><LinkedText text={BLASPHEMY.isaiah.refs} /></cite>
                    </blockquote>
                    <p class="doc-sd__body"><LinkedText text={BLASPHEMY.isaiah.note} /></p>
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each BLASPHEMY.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={BLASPHEMY.note} /></p>
                <p class="doc-sd__note"><LinkedText text={BLASPHEMY.caution} /></p>
            </div>
        </section>

        <!-- ============================== THE SAINTS ============================== -->
        <section class="doc-sd__band" id="the-patience-of-the-saints" use:reveal>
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
                    <p class="doc-sd__refs"><LinkedText text={THE_SAINTS.refs} /></p>
                </div>
            </div>
        </section>

        <!-- =============================== REJECTED =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="what-the-beast-is-not" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The readings turned down</p>
                <h2 class="doc-sd__h2">Eight things the beast is not, and why.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={REJECTED.lede} /></p>

                <div class="doc-sd__claims">
                    {#each REJECTED.claims as item}
                        <article class="doc-sd__claim">
                            <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                            <div class="doc-sd__claim-ans">
                                <span class="doc-sd__claim-k">Why not</span>
                                <p class="doc-sd__body"><LinkedText text={item.fails} /></p>
                            </div>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__refs"><LinkedText text={REJECTED.refs} /></p>
            </div>
        </section>

        <!-- ============================== HELD OVER ============================== -->
        <section class="doc-sd__band" id="held-over" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:11-18" /></p>
                <h2 class="doc-sd__h2">And then the rest of the chapter.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={HELD_OVER.lede} /></p>

                <ol class="doc-sd__reasons">
                    {#each HELD_OVER.points as point, i}
                        <li class="doc-sd__reason">
                            <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            <p class="doc-sd__body"><LinkedText text={point} /></p>
                        </li>
                    {/each}
                </ol>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow"><LinkedText text={HELD_OVER.mark.eyebrow} /></p>
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each HELD_OVER.mark.points as point}
                            <p class="doc-sd__body"><LinkedText text={point} /></p>
                        {/each}
                    </div>
                    <p class="doc-sd__note"><LinkedText text={HELD_OVER.mark.note} /></p>
                </div>
            </div>
        </section>

        <!-- ================================= CLOSE ================================= -->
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
                <a href="/the-dragon" class="doc-sd__btn">
                    The dragon behind it
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-false-prophet" class="doc-sd__btn doc-sd__btn--quiet">The false prophet</a>
                <a href="/the-two-witnesses" class="doc-sd__btn doc-sd__btn--quiet">The two witnesses</a>
                <a href="/overview/daniel" class="doc-sd__btn doc-sd__btn--quiet">The visions of Daniel</a>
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
    /* The dragon timeline runs nine one-line stops across eight columns. The
       seven heads each carry a paragraph, so at eight columns they come out
       as slivers; four columns over two rows keeps the order readable and
       still lets the ember rule mark the head that takes the wound. */
    @media (min-width: 1100px) {
        .doc-sd__track {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            column-gap: clamp(1.5rem, 3vw, 2.75rem);
        }
    }

</style>
