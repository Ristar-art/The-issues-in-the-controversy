<script>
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
        SEA_AND_EARTH,
        WHICH_POWER,
        NOT_IN_THE_PROPHECY,
        LAMB_HORNS,
        THE_TWO_HORNS,
        DRAGON_VOICE,
        BEFORE_HIM,
        WHY_PROPHET,
        THE_WORSHIP,
        THE_WONDERS,
        THE_IMAGE,
        THE_LIFE,
        THE_EARTH_QUESTION,
        REJECTED,
        HELD_OVER,
        VERDICT
    } from '$lib/data/the-false-prophet.js';
    import '$lib/styles/dragon.css';

    // Revelation 13:11-15 in verse order. Two sittings stand behind it: one
    // works verses 11-12 at length and stops before the miracles, the other
    // carries the same two verses more briefly and goes on to 15. Verses
    // 16-18 are in neither, so the page says so rather than filling them in.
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WHERE_IT_STANDS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={WHERE_IT_STANDS.note} /></p>
            </div>
        </section>

        <!-- =============================== VERSE TEN =============================== -->
        <section class="doc-sd__band" id="before-the-second-beast" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:10" /></p>
                <h2 class="doc-sd__h2">Before the second beast, a verse addressed to you.</h2>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_TEN.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_TEN.note} /></p>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each NOT_A_MAN.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={NOT_A_MAN.note} /></p>
            </div>
        </section>

        <!-- ============================= SEA AND EARTH ============================= -->
        <section class="doc-sd__band" id="sea-and-earth" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:11" />a</p>
                <h2 class="doc-sd__h2">One beast came out of the sea. This one comes out of the earth.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={SEA_AND_EARTH.quote} />
                    <cite><LinkedText text={SEA_AND_EARTH.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={SEA_AND_EARTH.lede} /></p>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each SEA_AND_EARTH.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={SEA_AND_EARTH.note} /></p>
            </div>
        </section>

        <!-- ============================== WHICH POWER ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="which-power" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WHICH_POWER.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={WHICH_POWER.note} /></p>
            </div>
        </section>

        <!-- ========================== NOT IN THE PROPHECY ========================== -->
        <section class="doc-sd__band" id="not-in-the-prophecy" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each NOT_IN_THE_PROPHECY.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={NOT_IN_THE_PROPHECY.note} /></p>
            </div>
        </section>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each LAMB_HORNS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={LAMB_HORNS.note} /></p>
            </div>
        </section>

        <!-- =============================== TWO HORNS =============================== -->
        <section class="doc-sd__band" id="the-two-horns" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The point he cannot place</p>
                <h2 class="doc-sd__h2">Two horns. He does not know what they are.</h2>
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
                <h2 class="doc-sd__h2">You can hear what a thing is by listening to it.</h2>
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

                <p class="doc-sd__note"><LinkedText text={DRAGON_VOICE.note} /></p>
            </div>
        </section>

        <!-- =============================== BEFORE HIM =============================== -->
        <section class="doc-sd__band" id="before-him" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:12" />a</p>
                <h2 class="doc-sd__h2">Not after the first beast. In front of it, while it watches.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={BEFORE_HIM.quote} />
                    <cite><LinkedText text={BEFORE_HIM.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={BEFORE_HIM.lede} /></p>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each BEFORE_HIM.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={BEFORE_HIM.note} /></p>
            </div>
        </section>

        <!-- ============================== WHY A PROPHET ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="why-a-prophet" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WHY_PROPHET.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={WHY_PROPHET.note} /></p>
            </div>
        </section>

        <!-- ================================ WORSHIP ================================ -->
        <section class="doc-sd__band" id="the-worship" use:reveal>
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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WORSHIP.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_WORSHIP.note} /></p>
            </div>
        </section>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WONDERS.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_WONDERS.note} /></p>
            </div>
        </section>

        <!-- ================================= IMAGE ================================= -->
        <section class="doc-sd__band" id="the-image" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:14" /></p>
                <h2 class="doc-sd__h2">A likeness of the thing it was like to live under.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_IMAGE.quote} />
                    <cite><LinkedText text={THE_IMAGE.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_IMAGE.lede} /></p>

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

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_LIFE.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_LIFE.note} /></p>
            </div>
        </section>

        <!-- ============================ THE OPEN QUESTION ============================ -->
        <section class="doc-sd__band" id="what-the-earth-means" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Left open</p>
                <h2 class="doc-sd__h2">How much of the world is “the earth” by verse 14?</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_EARTH_QUESTION.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each THE_EARTH_QUESTION.versions as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_EARTH_QUESTION.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- =============================== REJECTED =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="what-it-is-not" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The readings turned down</p>
                <h2 class="doc-sd__h2">Ten things the false prophet is not, and why.</h2>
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
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:16-18" /></p>
                <h2 class="doc-sd__h2">And then the part everybody came for.</h2>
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
        <section class="doc-sd__close" id="what-the-passage-is-for" use:reveal>
            <p class="doc-sd__eyebrow">What the passage is for</p>
            <h2 class="doc-sd__close-title">A lamb’s face is not evidence. It is the thing being warned about.</h2>
            <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /></p>

            <div class="doc-sd__prose doc-sd__prose--wide">
                {#each VERDICT.points as point}
                    <p class="doc-sd__body"><LinkedText text={point} /></p>
                {/each}
            </div>

            <div class="doc-sd__actions">
                <a href="/the-beast" class="doc-sd__btn">
                    The first beast
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The dragon behind both</a>
                <a href="/666" class="doc-sd__btn doc-sd__btn--quiet">The number</a>
                <a href="/the-two-witnesses" class="doc-sd__btn doc-sd__btn--quiet">The two witnesses</a>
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
