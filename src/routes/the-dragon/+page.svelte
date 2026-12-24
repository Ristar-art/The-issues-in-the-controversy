<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import HeroExpand from '$lib/components/HeroExpand.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { SUBTITLE, PART_TWO, THREE_ISSUES, TIMELINE, VERDICT, DRAGON_PARTS } from '$lib/data/the-dragon.js';
    import '$lib/styles/dragon.css';

    // The chapter is too long to be read at one sitting, so this page is the
    // way in: where Revelation 12 stands in the book, what the judgment is
    // settling, and three doors into the study itself.
</script>

<Seo
    title="The Woman and the Dragon"
    description="Revelation 12 read as the opening of the judgment of Satan's kingdom: the woman is the kingdom at the hinge of the covenants, the man child is the seed promised in Eden, and the war in heaven is dated by the chapter itself - after the ascension, not before creation."
    keywords="revelation 12, woman clothed with the sun, great red dragon, war in heaven, man child, genesis 3:15, seed of the woman, now is come salvation, eagles wings, 1260 days, time times and half a time, remnant of her seed, testimony of jesus"
    image="/the woman and the dragon.jpg"
/>

<div class="doc-sd">
    <main>
        <!-- ================================ HERO ================================ -->
        <section class="doc-sd__hero">
            <img
                class="doc-sd__hero-img"
                src="/the woman and the dragon.jpg"
                alt="A woman clothed in light standing on the moon, facing a great red dragon across a field of stars above the earth"
                fetchpriority="high"
            />
            <span class="doc-sd__hero-veil" aria-hidden="true"></span>

            <!-- The hero crops a very wide plate to a tall frame and veils it
                 for the type; this gives the whole of it back. -->
            <HeroExpand
                src="/the woman and the dragon.jpg"
                alt="A woman clothed in light standing on the moon, facing a great red dragon across a field of stars above the earth"
                caption="The woman and the dragon - Revelation 12"
            />

            <div class="doc-sd__hero-text">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12" /> · The other kingdom goes on trial</p>
                <TitleLockup lead="The Woman and the" word="Dragon" photo />
                <p class="doc-sd__lede"><LinkedText text={SUBTITLE} /></p>
            </div>
        </section>

        <InShort />

        <!-- ============================== PART TWO ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="where-the-book-turns" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 4" /> - 12</p>
                <h2 class="doc-sd__h2">One case has just closed. This is the other one opening.</h2>
                <StudyPlate id="angelic-battle" />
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

                <Fold about="One case has just closed. This is the other one opening">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each PART_TWO.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={PART_TWO.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- ============================== THE PARTS ============================== -->
        <section class="doc-sd__band" id="the-three-parts" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The study, in three parts</p>
                <h2 class="doc-sd__h2">One chapter, read in three sittings.</h2>
                <p class="doc-sd__lede">
                    The chapter moves through three distinct things, and they are easier to follow
                    apart than together: who the parties are, what he did to the woman, and how he
                    came to be down here doing it at all.
                </p>

                <ol class="doc-sd__parts">
                    {#each DRAGON_PARTS as part}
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

        <!-- ============================= THREE ISSUES ============================= -->
        <section class="doc-sd__band doc-sd__band--alt" id="three-issues" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">What the judgment is settling</p>
                <h2 class="doc-sd__h2">One judgment. Three findings.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THREE_ISSUES.lede} /></p>

                <ol class="doc-sd__reasons doc-sd__reasons--3">
                    {#each THREE_ISSUES.points as point, i}
                        <li class="doc-sd__reason">
                            <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            <p class="doc-sd__body"><LinkedText text={point} /></p>
                        </li>
                    {/each}
                </ol>

                <Fold about="One judgment. Three findings">
                    <div class="doc-sd__turn">
                        <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                            <LinkedText text={THREE_ISSUES.quote} />
                            <cite><LinkedText text={THREE_ISSUES.refs} /></cite>
                        </blockquote>
                        <p class="doc-sd__body"><LinkedText text={THREE_ISSUES.note} /></p>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== WHERE IT SITS =============================== -->
        <section class="doc-sd__band" id="where-it-sits" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The chapter as a sequence</p>
                <h2 class="doc-sd__h2">From the garden to the verse we are standing in.</h2>

                <ol class="doc-sd__track">
                    {#each TIMELINE as stop}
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
            </div>
        </section>

        <!-- ================================= CLOSE ================================= -->
        <section class="doc-sd__close" id="what-the-chapter-is-for" use:reveal>
            <p class="doc-sd__eyebrow">What the chapter is for</p>
            <h2 class="doc-sd__close-title">An opening statement, and a record already entered.</h2>
            <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /></p>

            <div class="doc-sd__actions">
                <a href={DRAGON_PARTS[0].href} class="doc-sd__btn">
                    Start with the players
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-two-witnesses" class="doc-sd__btn doc-sd__btn--quiet">The two witnesses</a>
                <a href="/the-little-book" class="doc-sd__btn doc-sd__btn--quiet">The little book</a>
                <a href="/the-144000" class="doc-sd__btn doc-sd__btn--quiet">The 144,000</a>
                <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
            </div>
        </section>
    </main>
</div>
