<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import HeroExpand from '$lib/components/HeroExpand.svelte';
    import {
        SUBTITLE,
        THE_BREAK,
        QUICKLY,
        NOT_A_WOE,
        FLASHBACK,
        THE_MYSTERY,
        THE_SCENE,
        WHICH_BOOK,
        SEA_AND_EARTH,
        TIME_NO_LONGER,
        THUNDERS,
        SWEET_AND_BITTER,
        WHAT_WAS_SEALED,
        WHAT_FOLLOWS,
        TIMELINE,
        VERDICT
    } from '$lib/data/the-little-book.js';

    // The same reveal treatment the seals, churches and 144,000 pages use, so a
    // reader moving between the studies meets the same rhythm.
    /** @param {HTMLElement} node */
    function reveal(node) {
        if (typeof window === 'undefined') return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { node.classList.add('is-in'); return; }
        const io = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            }
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        io.observe(node);
        return { destroy() { io.disconnect(); } };
    }
</script>

<Seo
    title="The Little Book"
    description="Revelation 10 read in its place: the mighty angel with the open book is the answer to the angel of Daniel 12, the little book is the book of Daniel, and its opening is the key to the finishing of the mystery of God."
    keywords="the little book, revelation 10, mighty angel, book of daniel, daniel 12, time no longer, seven thunders, sons of thunder, sweet and bitter, prophesy again, measure the temple, two witnesses, seventh trumpet, mystery of God, flashback"
    image="/Heavenly Figure Between Sea and Shore.webp"
/>

<div class="doc-sd">
    <main>
        <!-- ============================== HERO ============================== -->
        <section class="doc-sd__hero">
            <img
                class="doc-sd__hero-img"
                src="/Heavenly Figure Between Sea and Shore.webp"
                alt="A mighty angel clothed with a cloud, a rainbow on his head, an open book in his hand, standing with one foot on the sea and one on the land"
                fetchpriority="high"
            />
            <span class="doc-sd__hero-veil" aria-hidden="true"></span>

            <!-- The hero crops the plate to a tall frame and veils it for the
                 type; this gives the whole of it back. -->
            <HeroExpand
                src="/Heavenly Figure Between Sea and Shore.webp"
                alt="A mighty angel clothed with a cloud, a rainbow on his head, an open book in his hand, standing with one foot on the sea and one on the land"
                caption="The angel with the little book open - Revelation 10"
            />

            <div class="doc-sd__hero-text">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 10" /> · Where the seventh trumpet should sound</p>
                <TitleLockup lead="The" word="Little Book" photo />
                <p class="doc-sd__lede"><LinkedText text={SUBTITLE} /></p>
            </div>
        </section>

        <InShort />

        <!-- ============================== THE BREAK ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-break" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 8" /> - 11</p>
                <h2 class="doc-sd__h2">Six trumpets, and then the story stops.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_BREAK.lede} /></p>

                <!-- The sequence, with the interruption marked where it falls. -->
                <ol class="doc-sd__track">
                    {#each THE_BREAK.steps as step}
                        <li class="doc-sd__stop" class:doc-sd__stop--here={step.here}>
                            <span class="doc-sd__stop-era"><LinkedText text={step.era} /></span>
                            <h3 class="doc-sd__stop-title"><LinkedText text={step.title} /></h3>
                            <p class="doc-sd__stop-note"><LinkedText text={step.note} /></p>
                            {#if step.here}
                                <p class="doc-sd__flag"><LinkedText text={step.here} /></p>
                            {/if}
                        </li>
                    {/each}
                </ol>

                <Fold about="Six trumpets, and then the story stops">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_BREAK.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={THE_BREAK.pivot} /></p>
                </Fold>
            </div>
        </section>

        <!-- ============================== QUICKLY ============================== -->
        <section class="doc-sd__band" id="quickly" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">One word, deliberately placed</p>
                <h2 class="doc-sd__h2">The third woe cometh quickly.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={QUICKLY.quote} />
                    <cite><LinkedText text={QUICKLY.refs} /></cite>
                </blockquote>

                <div class="doc-sd__cols">
                    {#each QUICKLY.notes as note}
                        <p class="doc-sd__body"><LinkedText text={note} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={QUICKLY.conclusion} /></p>
            </div>
        </section>

        <!-- ============================== NOT A WOE ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="not-a-woe" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Four reasons it cannot sit there</p>
                <h2 class="doc-sd__h2">Whatever this chapter is, it is not a woe.</h2>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each NOT_A_WOE as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>
            </div>
        </section>

        <!-- ============================== FLASHBACK ============================== -->
        <section class="doc-sd__band" id="flashback" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">A device the book has used before</p>
                <h2 class="doc-sd__h2">The narrative reaches a crisis, then turns back.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={FLASHBACK.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each FLASHBACK.cases as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <p class="doc-sd__note"><LinkedText text={FLASHBACK.note} /></p>
            </div>
        </section>

        <!-- ============================== THE MYSTERY ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-mystery" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">What the seventh trumpet finishes</p>
                <h2 class="doc-sd__h2">Bigger than the saving of a world.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_MYSTERY.quote} />
                    <cite><LinkedText text={THE_MYSTERY.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_MYSTERY.lede} /></p>

                <div class="doc-sd__split">
                    <div class="doc-sd__prose">
                        {#each THE_MYSTERY.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <aside class="doc-sd__aside">
                        <p class="doc-sd__aside-k">Where Paul states it</p>
                        {#each THE_MYSTERY.witnesses as w}
                            <blockquote class="doc-sd__quote">
                                <LinkedText text={w.quote} />
                                <cite><LinkedText text={w.refs} /></cite>
                            </blockquote>
                        {/each}
                    </aside>
                </div>

                <Fold about="Bigger than the saving of a world">
                    <div class="doc-sd__turn">
                        <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                            <LinkedText text={THE_MYSTERY.kingdom.quote} />
                            <cite><LinkedText text={THE_MYSTERY.kingdom.refs} /></cite>
                        </blockquote>
                        <p class="doc-sd__body"><LinkedText text={THE_MYSTERY.kingdom.note} /></p>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== THE SCENE =============================== -->
        <section class="doc-sd__band" id="the-scene" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 10:1-11" /></p>
                <h2 class="doc-sd__h2">Eight things John is made to notice.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_SCENE.quote} />
                    <cite><LinkedText text={THE_SCENE.refs} /></cite>
                </blockquote>

                <div class="doc-sd__grid doc-sd__grid--4">
                    {#each THE_SCENE.marks as mark}
                        <article class="doc-sd__card doc-sd__card--slim">
                            <h3 class="doc-sd__card-title doc-sd__card-title--sm"><LinkedText text={mark.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={mark.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={mark.refs} /></p>
                        </article>
                    {/each}
                </div>

                <StudyPlate id="the-little-book-opened" />
            </div>
        </section>

        <!-- ============================== WHICH BOOK ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="which-book" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Daniel 12" /> and <LinkedText text="Revelation 10" /></p>
                <h2 class="doc-sd__h2">One angel seals it. The other swears the waiting is over.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHICH_BOOK.lede} /></p>

                <StudyPlate id="sealed-book" />

                <div class="doc-sd__chain">
                    <blockquote class="doc-sd__quote doc-sd__quote--chain">
                        <LinkedText text={WHICH_BOOK.daniel.quote} />
                        <cite><LinkedText text={WHICH_BOOK.daniel.refs} /></cite>
                    </blockquote>
                    <blockquote class="doc-sd__quote doc-sd__quote--chain">
                        <LinkedText text={WHICH_BOOK.second.quote} />
                        <cite><LinkedText text={WHICH_BOOK.second.refs} /></cite>
                    </blockquote>
                </div>

                <Fold about="One angel seals it. The other swears the waiting is over">
                    <!-- Laid line against line, because that is the whole argument:
                         the second scene is built out of the first. -->
                    <div class="doc-sd__pairs">
                        <div class="doc-sd__pairs-head">
                            <span><LinkedText text="Daniel 12" /> · sealed</span>
                            <span><LinkedText text="Revelation 10" /> · opened</span>
                        </div>
                        {#each WHICH_BOOK.pairs as pair}
                            <div class="doc-sd__pair">
                                <p class="doc-sd__pair-side">
                                    <span class="doc-sd__pair-k"><LinkedText text="Daniel 12" /></span>
                                    <LinkedText text={pair.daniel} />
                                </p>
                                <p class="doc-sd__pair-side doc-sd__pair-side--answer">
                                    <span class="doc-sd__pair-k"><LinkedText text="Revelation 10" /></span>
                                    <LinkedText text={pair.revelation} />
                                </p>
                            </div>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each WHICH_BOOK.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={WHICH_BOOK.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- ============================= SEA AND EARTH ============================= -->
        <section class="doc-sd__band" id="sea-and-earth" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The one difference between the scenes</p>
                <h2 class="doc-sd__h2">Water only, then water and land.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={SEA_AND_EARTH.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each SEA_AND_EARTH.pair as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <p class="doc-sd__card-k"><LinkedText text={item.who} /></p>
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={SEA_AND_EARTH.note} /></p>
            </div>
        </section>

        <!-- ============================ TIME NO LONGER ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="time-no-longer" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The phrase most often misread</p>
                <h2 class="doc-sd__h2">Not the end of time - the end of the waiting.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={TIME_NO_LONGER.quote} />
                    <cite><LinkedText text={TIME_NO_LONGER.refs} /></cite>
                </blockquote>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each TIME_NO_LONGER.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- =============================== THUNDERS =============================== -->
        <section class="doc-sd__band" id="the-seven-thunders" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 10:3-4" /></p>
                <h2 class="doc-sd__h2">Seven thunders, and two sons of thunder.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THUNDERS.quote} />
                    <cite><LinkedText text={THUNDERS.refs} /></cite>
                </blockquote>

                <div class="doc-sd__split">
                    <div class="doc-sd__prose">
                        {#each THUNDERS.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <dl class="doc-sd__keys">
                        {#each THUNDERS.keys as key}
                            <div class="doc-sd__key">
                                <dt><LinkedText text={key.term} /></dt>
                                <dd>
                                    <LinkedText text={key.meaning} />
                                    <span class="doc-sd__key-refs"><LinkedText text={key.refs} /></span>
                                </dd>
                            </div>
                        {/each}
                    </dl>
                </div>

                <p class="doc-sd__note"><LinkedText text={THUNDERS.note} /></p>
            </div>
        </section>

        <!-- =========================== SWEET AND BITTER =========================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="sweet-and-bitter" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 10:9-10" /></p>
                <h2 class="doc-sd__h2">Sweet in the mouth. Bitter in the belly.</h2>

                <StudyPlate id="sweet-then-bitter" />

                <blockquote class="doc-sd__pull">
                    <LinkedText text={SWEET_AND_BITTER.quote} />
                    <cite><LinkedText text={SWEET_AND_BITTER.refs} /></cite>
                </blockquote>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each SWEET_AND_BITTER.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <Fold about="Sweet in the mouth. Bitter in the belly">
                    <!-- The reading this study takes, and then, immediately after,
                         the objections to it - raised in the study itself. -->
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">The only fit anyone has produced</p>
                        <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={SWEET_AND_BITTER.fit.lede} /></p>

                        <div class="doc-sd__prose doc-sd__prose--wide">
                            {#each SWEET_AND_BITTER.fit.points as point}
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            {/each}
                        </div>

                        <div class="doc-sd__grid doc-sd__grid--2">
                            {#each SWEET_AND_BITTER.fit.fruits as fruit}
                                <article class="doc-sd__card doc-sd__card--face">
                                    <h3 class="doc-sd__card-title"><LinkedText text={fruit.term} /></h3>
                                    <p class="doc-sd__body"><LinkedText text={fruit.meaning} /></p>
                                </article>
                            {/each}
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">And what is still open</p>
                        <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={SWEET_AND_BITTER.objections.lede} /></p>

                        <div class="doc-sd__claims">
                            {#each SWEET_AND_BITTER.objections.items as item}
                                <article class="doc-sd__claim">
                                    <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                                    <div class="doc-sd__claim-ans">
                                        <span class="doc-sd__claim-k">Where it stands</span>
                                        <p class="doc-sd__body"><LinkedText text={item.answer} /></p>
                                        {#if item.refs}<p class="doc-sd__refs"><LinkedText text={item.refs} /></p>{/if}
                                    </div>
                                </article>
                            {/each}
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =========================== WHAT WAS SEALED =========================== -->
        <section class="doc-sd__band" id="what-was-sealed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">What was shut up inside the book</p>
                <h2 class="doc-sd__h2">Not all of Daniel was dark.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHAT_WAS_SEALED.lede} /></p>

                <ol class="doc-sd__reasons">
                    {#each WHAT_WAS_SEALED.items as item, i}
                        <li class="doc-sd__reason">
                            <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            <h3 class="doc-sd__reason-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </li>
                    {/each}
                </ol>

                <p class="doc-sd__note"><LinkedText text={WHAT_WAS_SEALED.verdict} /></p>
            </div>
        </section>

        <!-- ============================= WHAT FOLLOWS ============================= -->
        <section class="doc-sd__band doc-sd__band--alt" id="what-follows" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 10:11" /> - 11:3</p>
                <h2 class="doc-sd__h2">An open book, and four things that come out of it.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHAT_FOLLOWS.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each WHAT_FOLLOWS.steps as step}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={step.term} /></dt>
                            <dd>
                                <LinkedText text={step.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={step.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="An open book, and four things that come out of it">
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">The two witnesses, in short</p>
                        <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WHAT_FOLLOWS.witnesses.lede} /></p>

                        <div class="doc-sd__prose doc-sd__prose--wide">
                            {#each WHAT_FOLLOWS.witnesses.points as point}
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            {/each}
                            <p class="doc-sd__refs"><LinkedText text={WHAT_FOLLOWS.witnesses.refs} /></p>
                        </div>

                        <div class="doc-sd__actions doc-sd__actions--inline">
                            <a href="/temple-measured" class="doc-sd__btn">
                                The temple measured
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== TIMELINE =============================== -->
        <section class="doc-sd__band" id="where-it-sits" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Daniel 7" />, enlarged into two histories</p>
                <h2 class="doc-sd__h2">Where the ministry actually belongs.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={TIMELINE.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each TIMELINE.tracks as track}
                        <article class="doc-sd__card doc-sd__card--face">
                            <p class="doc-sd__card-k"><LinkedText text={track.who} /></p>
                            <h3 class="doc-sd__card-title"><LinkedText text={track.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={track.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={track.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="Where the ministry actually belongs">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each TIMELINE.placement as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ================================ VERDICT ================================ -->
        <section class="doc-sd__close" id="the-verdict" use:reveal>
            <p class="doc-sd__eyebrow">What the chapter is for</p>
            <h2 class="doc-sd__close-title">The key to the finishing of the mystery.</h2>
            <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /></p>

            <div class="doc-sd__prose doc-sd__prose--wide">
                {#each VERDICT.points as point}
                    <p class="doc-sd__body"><LinkedText text={point} /></p>
                {/each}
            </div>

            <div class="doc-sd__actions">
                <a href="/flashbacks" class="doc-sd__btn">
                    The flashbacks
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/seventh-seal" class="doc-sd__btn doc-sd__btn--quiet">The seventh seal</a>
                <a href="/the-144000" class="doc-sd__btn doc-sd__btn--quiet">The 144,000</a>
                <a href="/the-bigger-picture/daniel" class="doc-sd__btn doc-sd__btn--quiet">The book of Daniel</a>
                <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
            </div>
        </section>
    </main>
</div>

<style>
    .doc-sd {
        --nav-h: 5.2rem;
        /* Landing-page palette (see .doc-root in src/routes/+page.svelte): purple
           grounds in the dark theme, gold in the light theme below. The page reads
           the --doc-* variables throughout, so repointing them here retints it. */
        --doc-bg: #2a1670;
        --doc-bg-2: #140836;
        --doc-bg-3: #1e0e50;
        min-height: 100vh;
        background: var(--doc-bg);
        color: var(--doc-ink);
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
    }
    .doc-sd :where(h1, h2, h3) {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        color: var(--doc-ink);
        letter-spacing: -0.018em;
        line-height: 1.05;
        margin: 0;
    }

    /* Light theme: the landing gold, with near-black text so body copy keeps
     its contrast. */
    :global(:root[data-doc-theme='light']) .doc-sd {
        --doc-bg: #f3cf7a;
        --doc-bg-2: #e6ba5c;
        --doc-bg-3: #d9a94a;
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-dim: #4a3a1c;
        --doc-ember: #7a3410;
        --doc-ember-soft: #6a2c0c;
        --doc-line: rgba(31, 22, 8, 0.3);
        --doc-line-soft: rgba(31, 22, 8, 0.18);
    }
    /* Headings in the landing page's condensed caps (Antonio). */
    .doc-sd :where(h2, h3) {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        line-height: 1.18;
    }


    /* -------------------------------- Hero -------------------------------- */
    .doc-sd__hero {
        position: relative;
        min-height: 100svh;
        display: flex;
        align-items: center;
        padding: calc(var(--nav-h) + 3rem) clamp(1.5rem, 6vw, 7rem) clamp(3rem, 7vw, 5.5rem);
        overflow: hidden;
        border-bottom: 1px solid var(--doc-line);
    }
    /* The hero owns the hover; the hint only obeys it. */
    .doc-sd__hero:hover :global(.hero-expand__hint) { opacity: 1; transform: none; }
    .doc-sd__hero-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        /* The figure sits centred and high in the plate — holding the crop at
           35% keeps the rainbow and the open book in frame on tall screens. */
        object-position: center 35%;
        filter: contrast(1.05) saturate(0.92);
    }
    .doc-sd__hero-veil {
        position: absolute;
        inset: 0;
        background: none;
    }
    .doc-sd__hero-text { position: relative; max-width: 52rem; }

    /* Nothing tints the photo any more, so the hero text carries its own dark
     edge: a tight one to outline the letters, a soft one to settle them. */
    .doc-sd__hero-text {
        text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.95),
            0 0 6px rgba(0, 0, 0, 0.8),
            0 2px 18px rgba(0, 0, 0, 0.7);
    }

    /* The hero sits on its own dark ground, so its type is fixed light rather
       than themed - the same treatment the other study heroes use. */
    .doc-sd__hero-text :where(h1) { color: #f6f3ec; }
    .doc-sd__hero-text .doc-sd__lede { color: rgba(246, 243, 236, 0.82); }
    /* Touch has no hover, so the viewer's hint stands permanently in the
       bottom corner — the hero text has to clear it. */
    @media (max-width: 700px) {
        .doc-sd__hero-text { padding-bottom: 6rem; }
    }


    /* ------------------------------ Shared type ------------------------------ */
    .doc-sd__eyebrow {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.34em;
        text-transform: uppercase;
        color: var(--doc-ember);
        margin: 0 0 1.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.85rem;
    }
    .doc-sd__eyebrow::before {
        content: '';
        width: 28px;
        height: 1px;
        background: var(--doc-ember);
        opacity: 0.7;
    }
    .doc-sd__h2 {
        font-size: clamp(1.9rem, 4.2vw, 3rem);
        line-height: 1.08;
        margin-bottom: 1.6rem !important;
        max-width: 42rem;
    }
    .doc-sd__lede {
        font-size: clamp(1rem, 1.6vw, 1.2rem);
        color: var(--doc-muted);
        max-width: 44rem;
        line-height: 1.7;
        margin: 0;
    }
    .doc-sd__lede--tight { margin-bottom: clamp(2rem, 4vw, 3rem); }
    .doc-sd__body {
        font-size: clamp(0.98rem, 1.4vw, 1.08rem);
        line-height: 1.75;
        color: var(--doc-muted);
        margin: 0;
    }
    .doc-sd__body + .doc-sd__body { margin-top: 1.15rem; }
    .doc-sd__refs {
        margin: 1rem 0 0;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }

    /* A quoted verse, set large; and the smaller one used inside asides. */
    .doc-sd__pull {
        margin: 0 0 clamp(2rem, 4vw, 3rem);
        padding-left: clamp(1.1rem, 2vw, 1.75rem);
        border-left: 2px solid var(--doc-ember);
        max-width: 46rem;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.15rem, 2.2vw, 1.6rem);
        line-height: 1.45;
        color: var(--doc-ink);
    }
    .doc-sd__pull--quiet { font-size: clamp(1.05rem, 1.7vw, 1.3rem); }
    .doc-sd__quote {
        margin: 0;
        padding-left: 1.1rem;
        border-left: 1px solid var(--doc-line);
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1rem;
        line-height: 1.6;
        color: var(--doc-muted);
    }
    .doc-sd__quote + .doc-sd__quote { margin-top: 1.5rem; }
    .doc-sd :where(.doc-sd__pull, .doc-sd__quote) cite {
        display: block;
        margin-top: 0.9rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-style: normal;
        font-size: 0.5625rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }

    /* A remark set apart from the running prose. */
    .doc-sd__note {
        margin: clamp(2rem, 4vw, 3rem) 0 0;
        padding: 1.4rem 1.6rem;
        border: 1px solid var(--doc-line);
        border-left: 3px solid var(--doc-ember);
        border-radius: 2px;
        max-width: 52rem;
        font-size: clamp(0.98rem, 1.4vw, 1.08rem);
        line-height: 1.75;
        color: var(--doc-muted);
    }

    /* -------------------------------- Bands -------------------------------- */
    .doc-sd__band {
        padding: clamp(3rem, 7vw, 5.5rem) clamp(1.5rem, 6vw, 7rem);
        border-bottom: 1px solid var(--doc-line);
        background: var(--doc-bg);
        scroll-margin-top: calc(var(--nav-h) + 1rem);
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .doc-sd__band:global(.is-in) { opacity: 1; transform: none; }
    .doc-sd__band--alt { background: var(--doc-bg-2); }
    .doc-sd__wrap { max-width: 78rem; }

    .doc-sd__cols { max-width: 46rem; }
    @media (min-width: 1000px) {
        .doc-sd__cols {
            max-width: none;
            columns: 2;
            column-gap: clamp(2rem, 4vw, 3.5rem);
        }
        .doc-sd__cols .doc-sd__body + .doc-sd__body { margin-top: 1.15rem; }
    }

    .doc-sd__prose { max-width: 42rem; }
    .doc-sd__prose--wide { max-width: 48rem; }
    /* Prose that follows a figure, table or track rather than opening a band. */
    .doc-sd__prose--after { margin-top: clamp(2.5rem, 5vw, 4rem); }

    .doc-sd__split {
        display: grid;
        gap: clamp(2rem, 4vw, 3.5rem);
    }
    @media (min-width: 960px) {
        .doc-sd__split { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); }
    }

    .doc-sd__aside {
        align-self: start;
        padding: clamp(1.4rem, 2.5vw, 2rem);
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        background: var(--doc-bg-3, var(--doc-bg));
    }
    .doc-sd__aside-k {
        margin: 0 0 1.4rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }

    /* Something set off from the band it sits in — a follow-on point. */
    .doc-sd__turn {
        margin-top: clamp(2.5rem, 5vw, 4rem);
        padding-top: clamp(2rem, 4vw, 3rem);
        border-top: 1px solid var(--doc-line);
        max-width: 52rem;
    }
    /* The two sides of the sweet-bitter argument want the full band width,
       because each carries a grid of its own. */
    .doc-sd__turn:has(.doc-sd__claims),
    .doc-sd__turn:has(.doc-sd__grid) { max-width: none; }

    /* ------------------------------- Timeline ------------------------------- */
    .doc-sd__track {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0;
        border-top: 1px solid var(--doc-line);
    }
    @media (min-width: 1100px) {
        .doc-sd__track {
            grid-template-columns: repeat(8, minmax(0, 1fr));
            border-top: none;
        }
    }
    .doc-sd__stop {
        padding: 1.4rem 0;
        border-bottom: 1px solid var(--doc-line);
    }
    @media (min-width: 1100px) {
        .doc-sd__stop {
            padding: 1.2rem 1rem 1.6rem 0;
            border-bottom: none;
            border-top: 1px solid var(--doc-line);
        }
        /* The one slot that matters is drawn, not just labelled. */
        .doc-sd__stop--here { border-top-color: var(--doc-ember); border-top-width: 2px; }
    }
    .doc-sd__stop--here { border-bottom-color: var(--doc-ember); }
    .doc-sd__stop-era {
        display: block;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin-bottom: 0.7rem;
    }
    .doc-sd__stop--here .doc-sd__stop-era { color: var(--doc-ember); }
    .doc-sd__stop-title {
        font-size: clamp(1.05rem, 1.7vw, 1.22rem);
        line-height: 1.2;
        margin-bottom: 0.6rem !important;
    }
    .doc-sd__stop-note {
        margin: 0;
        font-size: 0.9rem;
        line-height: 1.65;
        color: var(--doc-muted);
    }
    .doc-sd__flag {
        margin: 0.9rem 0 0;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }

    /* --------------------------- Definition blocks --------------------------- */
    .doc-sd__keys {
        margin: clamp(2rem, 4vw, 3rem) 0 0;
        display: grid;
        gap: 0;
        align-content: start;
    }
    @media (min-width: 960px) {
        .doc-sd__keys--pair {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: clamp(2rem, 4vw, 3.5rem);
        }
    }
    .doc-sd__split .doc-sd__keys { margin-top: 0; }
    .doc-sd__key {
        display: grid;
        gap: 0.5rem;
        padding: 1.2rem 0;
        border-top: 1px solid var(--doc-line);
        align-content: start;
    }
    .doc-sd__keys > .doc-sd__key:last-child { border-bottom: 1px solid var(--doc-line); }
    .doc-sd__keys dt {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .doc-sd__keys dd {
        margin: 0;
        font-size: 0.95rem;
        line-height: 1.7;
        color: var(--doc-muted);
    }
    .doc-sd__key-refs {
        display: block;
        margin-top: 0.55rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }

    /* ----------------------------- Line for line ----------------------------- */
    /* The Daniel/Revelation comparison. Two columns on a wide screen, with one
       heading row; stacked and individually labelled where that will not fit. */
    .doc-sd__pairs {
        margin-top: clamp(2rem, 4vw, 3rem);
        border-top: 1px solid var(--doc-line);
    }
    .doc-sd__pairs-head {
        display: none;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: var(--doc-ember);
        padding: 0.9rem 0;
        border-bottom: 1px solid var(--doc-line);
    }
    .doc-sd__pair {
        display: grid;
        gap: 0.9rem;
        padding: 1.2rem 0;
        border-bottom: 1px solid var(--doc-line);
    }
    .doc-sd__pair-side {
        margin: 0;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1rem, 1.6vw, 1.15rem);
        line-height: 1.5;
        color: var(--doc-muted);
    }
    /* The answering half of each line carries the colour, since the whole
       point is that Revelation is replying to Daniel. */
    .doc-sd__pair-side--answer { color: var(--doc-ink); }
    .doc-sd__pair-k {
        display: block;
        margin-bottom: 0.45rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
    /* Two columns under one heading row where there is width for it; stacked
       and individually labelled where there is not. This has to follow the
       rules above, or the per-row labels win on source order. */
    @media (min-width: 860px) {
        .doc-sd__pairs-head,
        .doc-sd__pair {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: clamp(2rem, 4vw, 3.5rem);
        }
        .doc-sd__pairs-head { display: grid; }
        .doc-sd__pair-k { display: none; }
    }

    /* --------------------------------- Cards --------------------------------- */
    .doc-sd__grid {
        display: grid;
        gap: clamp(1.25rem, 2.5vw, 2rem);
        margin-top: clamp(2rem, 4vw, 3rem);
    }
    @media (min-width: 760px) {
        .doc-sd__grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .doc-sd__grid--4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 1000px) {
        .doc-sd__grid--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    .doc-sd__card {
        display: flex;
        flex-direction: column;
        padding: clamp(1.4rem, 2.5vw, 2rem);
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        background: var(--doc-bg-3, var(--doc-bg));
    }
    .doc-sd__card--face { border-top: 2px solid var(--doc-ember); }
    .doc-sd__card--slim { padding: 1.3rem 1.4rem; }
    .doc-sd__card .doc-sd__refs { margin-top: auto; padding-top: 1.2rem; }
    .doc-sd__card-k {
        margin: 0 0 0.85rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
    .doc-sd__card-title {
        font-size: clamp(1.25rem, 2.2vw, 1.6rem);
        line-height: 1.15;
        margin-bottom: 0.95rem !important;
    }
    .doc-sd__card-title--sm { font-size: clamp(1.1rem, 1.7vw, 1.3rem); }

    /* -------------------------------- Reasons -------------------------------- */
    .doc-sd__reasons {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: clamp(1.75rem, 3vw, 2.5rem);
    }
    @media (min-width: 860px) {
        .doc-sd__reasons { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 1240px) {
        .doc-sd__reasons { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    .doc-sd__reason {
        padding-top: 1.1rem;
        border-top: 1px solid var(--doc-ember);
        display: flex;
        flex-direction: column;
    }
    .doc-sd__reason-n {
        display: block;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        color: var(--doc-ember);
        margin-bottom: 0.85rem;
    }
    .doc-sd__reason-title {
        font-size: clamp(1.15rem, 2vw, 1.4rem);
        line-height: 1.18;
        margin-bottom: 0.8rem !important;
    }
    .doc-sd__reason .doc-sd__refs { margin-top: auto; padding-top: 1.1rem; }

    /* -------------------------------- Claims -------------------------------- */
    .doc-sd__claims { display: grid; gap: clamp(1.25rem, 2.5vw, 1.75rem); }
    .doc-sd__claim {
        display: grid;
        gap: 1.1rem;
        padding: clamp(1.4rem, 2.5vw, 1.9rem);
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        background: var(--doc-bg);
    }
    @media (min-width: 900px) {
        .doc-sd__claim { grid-template-columns: minmax(0, 1fr) minmax(0, 1.45fr); gap: clamp(1.5rem, 3vw, 2.5rem); }
    }
    .doc-sd__claim-text {
        margin: 0;
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: clamp(1.05rem, 1.8vw, 1.28rem);
        line-height: 1.5;
        color: var(--doc-ink);
    }
    .doc-sd__claim-ans { display: grid; gap: 0.7rem; align-content: start; }
    .doc-sd__claim-k {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .doc-sd__claim .doc-sd__refs { margin-top: 0; }

    /* --------------------------------- Chain --------------------------------- */
    .doc-sd__chain {
        display: grid;
        gap: clamp(1.25rem, 2.5vw, 2rem);
        margin-bottom: clamp(1rem, 2vw, 1.5rem);
    }
    @media (min-width: 1000px) {
        .doc-sd__chain { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 60rem; }
    }
    .doc-sd__quote--chain { border-left-color: var(--doc-ember); }
    .doc-sd__chain .doc-sd__quote + .doc-sd__quote { margin-top: 0; }

    /* -------------------------------- Closing -------------------------------- */
    .doc-sd__close {
        padding: clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 6vw, 7rem) clamp(4rem, 9vw, 8rem);
        max-width: 68rem;
        scroll-margin-top: calc(var(--nav-h) + 1rem);
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .doc-sd__close:global(.is-in) { opacity: 1; transform: none; }
    .doc-sd__close-title {
        font-size: clamp(1.9rem, 4vw, 3rem);
        line-height: 1.1;
        margin-bottom: 1.5rem !important;
    }
    .doc-sd__close .doc-sd__prose { margin-top: clamp(1.75rem, 3vw, 2.5rem); }
    .doc-sd__actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 2.5rem; }
    .doc-sd__actions--inline { margin-top: 2rem; }
    .doc-sd__btn {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-ink);
        text-decoration: none;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        padding: 1rem 1.6rem;
        transition: border-color 0.3s ease, color 0.3s ease;
    }
    .doc-sd__btn:hover { border-color: var(--doc-ember); color: var(--doc-ember-soft); }
    .doc-sd__btn svg { width: 1rem; height: 1rem; transition: transform 0.3s ease; }
    .doc-sd__btn:hover svg { transform: translateX(4px); }
    .doc-sd__btn--quiet { color: var(--doc-muted); }

    @media (prefers-reduced-motion: reduce) {
        .doc-sd__band,
        .doc-sd__close { opacity: 1; transform: none; transition: none; }
        .doc-sd :where(a, svg) { transition: none !important; }
    }
</style>
