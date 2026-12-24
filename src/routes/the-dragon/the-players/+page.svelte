<script>
    import StudyPlate from '$lib/components/StudyPlate.svelte';
    import Fold from '$lib/components/Fold.svelte';
    import InShort from '$lib/components/InShort.svelte';
    import LinkedText from '$lib/components/LinkedText.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import DragonNav from '$lib/components/DragonNav.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { SITE_URL, absolute } from '$lib/seo';
    import {
        getDragonPart,
        dragonPosition,
        BACK_TO_EDEN,
        THE_WOMAN,
        THE_MAN_CHILD,
        THE_DRAGON,
        THE_TAIL,
        FOUR_THOUSAND_YEARS,
        THE_SERPENTS_SEED
    } from '$lib/data/the-dragon.js';
    import '$lib/styles/dragon.css';

    const part = /** @type {NonNullable<ReturnType<typeof getDragonPart>>} */ (getDragonPart('players'));
    const position = dragonPosition('players');

    const jsonld = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: `${part.title} ${part.titleEm} — ${part.passage}`,
                description: part.seo.description,
                articleSection: 'The Woman and the Dragon',
                isPartOf: { '@type': 'WebPage', '@id': absolute('/the-dragon') },
                publisher: { '@id': `${SITE_URL}/#organization` }
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
                    { '@type': 'ListItem', position: 2, name: 'The Woman and the Dragon', item: absolute('/the-dragon') },
                    { '@type': 'ListItem', position: 3, name: part.title, item: absolute(part.href) }
                ]
            }
        ]
    };
</script>

<Seo
    title={part.seo.title}
    description={part.seo.description}
    keywords={part.seo.keywords}
    image="/the woman and the dragon.jpg"
    type="article"
    {jsonld}
/>

<div class="doc-sd doc-sd--part">
    <DragonNav current="players" />

    <main>
        <!-- =============================== HEADER =============================== -->
        <header class="doc-sd__head players-head">
            <div class="players-head__text">
            <nav class="doc-sd__crumbs" aria-label="Breadcrumb">
                <a href="/the-dragon">The woman and the dragon</a>
                <span aria-hidden="true">·</span>
                <span>Part <LinkedText text={position?.number} /> of <LinkedText text={position?.total} /></span>
            </nav>

            <p class="doc-sd__eyebrow"><LinkedText text={part.passage} /></p>
            <h1 class="doc-sd__head-title"><LinkedText text={part.title} /><br /><span class="doc-sd__em"><LinkedText text={part.titleEm} /></span></h1>
            <p class="doc-sd__lede"><LinkedText text={part.intro} /></p>

            <ol class="doc-sd__contents">
                {#each part.contents as item, i}
                    <li>
                        <a href="#{item.id}">
                            <span class="doc-sd__contents-n">{String(i + 1).padStart(2, '0')}</span>
                            <span>{item.label}</span>
                        </a>
                    </li>
                {/each}
            </ol>
            </div>

            <img
                class="players-head__art"
                src="/the players.jpg"
                alt="The woman crowned with twelve stars standing on the moon, her child caught up to the throne, and the seven-headed red dragon below"
                width="1122"
                height="1402"
                fetchpriority="high"
            />
        </header>

        <InShort />

        <!-- ============================= BACK TO EDEN ============================= -->
        <section class="doc-sd__band" id="back-to-eden" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Genesis 3:15" /></p>
                <h2 class="doc-sd__h2">A sentence spoken in a garden, four thousand years earlier.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={BACK_TO_EDEN.quote} />
                    <cite><LinkedText text={BACK_TO_EDEN.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={BACK_TO_EDEN.lede} /></p>

                <StudyPlate id="enmity-in-eden" />

                <div class="doc-sd__pairs">
                    <div class="doc-sd__pairs-head">
                        <span><LinkedText text="Genesis 3" /> · the promise</span>
                        <span><LinkedText text="Revelation 12" /> · at full size</span>
                    </div>
                    {#each BACK_TO_EDEN.pairs as pair}
                        <div class="doc-sd__pair">
                            <p class="doc-sd__pair-side"><span class="doc-sd__pair-k"><LinkedText text="Genesis 3" /></span><LinkedText text={pair.eden} /></p>
                            <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k"><LinkedText text="Revelation 12" /></span><LinkedText text={pair.revelation} /></p>
                        </div>
                    {/each}
                </div>

                <Fold about="A sentence spoken in a garden, four thousand years earlier">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each BACK_TO_EDEN.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={BACK_TO_EDEN.note} /></p>
                </Fold>
            </div>
        </section>

        <!-- =============================== THE WOMAN =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-woman" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:1" /></p>
                <h2 class="doc-sd__h2">She is not a person. She is a timeline.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_WOMAN.quote} />
                    <cite><LinkedText text={THE_WOMAN.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WOMAN.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_WOMAN.marks as mark}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={mark.term} /></dt>
                            <dd>
                                <LinkedText text={mark.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={mark.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="She is not a person. She is a timeline">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_WOMAN.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_WOMAN.asked.k} /></p>
                            <blockquote class="doc-sd__quote">
                                <LinkedText text={THE_WOMAN.asked.quote} />
                                <cite><LinkedText text={THE_WOMAN.asked.refs} /></cite>
                            </blockquote>
                            <p class="doc-sd__body doc-sd__body--after"><LinkedText text={THE_WOMAN.asked.note} /></p>
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================= THE MAN CHILD ============================= -->
        <section class="doc-sd__band" id="the-man-child" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:5" /></p>
                <h2 class="doc-sd__h2">A whole life in one verse, and a rod that is not a sceptre.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_MAN_CHILD.quote} />
                    <cite><LinkedText text={THE_MAN_CHILD.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_MAN_CHILD.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_MAN_CHILD.items as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="A whole life in one verse, and a rod that is not a sceptre">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_MAN_CHILD.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== THE DRAGON =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-dragon" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:3-4" /></p>
                <h2 class="doc-sd__h2">Seven heads, ten horns, and seven crowns in the wrong place.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_DRAGON.quote} />
                    <cite><LinkedText text={THE_DRAGON.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_DRAGON.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_DRAGON.marks as mark}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={mark.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={mark.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={mark.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="Seven heads, ten horns, and seven crowns in the wrong place">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_DRAGON.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k">The tail, and a question put to it</p>
                            <blockquote class="doc-sd__quote">
                                <LinkedText text={THE_TAIL.quote} />
                                <cite><LinkedText text={THE_TAIL.refs} /></cite>
                            </blockquote>
                            <p class="doc-sd__body doc-sd__body--after"><LinkedText text={THE_TAIL.lede} /></p>
                            {#each THE_TAIL.reading as para}
                                <p class="doc-sd__body"><LinkedText text={para} /></p>
                            {/each}
                            <p class="doc-sd__body"><LinkedText text={THE_TAIL.note} /></p>
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ================================ THE WATCH ================================ -->
        <section class="doc-sd__band" id="the-watch" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:4" /></p>
                <h2 class="doc-sd__h2">Four thousand years, watching for one birth.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={FOUR_THOUSAND_YEARS.quote} />
                    <cite><LinkedText text={FOUR_THOUSAND_YEARS.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={FOUR_THOUSAND_YEARS.lede} /></p>

                <div class="doc-sd__split">
                    <img
                        class="watch-art"
                        src="/the womand the dragon.jpg"
                        alt="The woman with child, crowned with twelve stars and standing on the moon, while the seven-headed red dragon waits before her and its tail sweeps stars down to the earth"
                        width="735"
                        height="919"
                        loading="lazy"
                    />

                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k"><LinkedText text={FOUR_THOUSAND_YEARS.hand.k} /></p>
                        {#each FOUR_THOUSAND_YEARS.hand.points as point}
                            <p class="doc-sd__body"><LinkedText text={point} /></p>
                        {/each}
                    </div>
                </div>

                <Fold about="Four thousand years, watching for one birth">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each FOUR_THOUSAND_YEARS.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================ THE SERPENT'S SEED ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-serpents-seed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The fourth party</p>
                <h2 class="doc-sd__h2">And his seed.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_SERPENTS_SEED.lede} /></p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each THE_SERPENTS_SEED.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_SERPENTS_SEED.note} /></p>
            </div>
        </section>

        <!-- ================================= CLOSE ================================= -->
        <section class="doc-sd__close" use:reveal>
            <p class="doc-sd__eyebrow">Next</p>
            <h2 class="doc-sd__close-title"><LinkedText text={position?.next?.title} /> <LinkedText text={position?.next?.titleEm} /></h2>
            <p class="doc-sd__lede"><LinkedText text={position?.next?.blurb} /></p>

            <div class="doc-sd__actions">
                <a href={position?.next?.href} class="doc-sd__btn">
                    {position?.next?.kicker} · {position?.next?.passage}
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The chapter as a whole</a>
                <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
            </div>
        </section>
    </main>
</div>

<style>
    /* Title, intro and contents on the left, the plate in the space beside
       them. Below the breakpoint it simply follows the list. */
    .players-head {
        display: grid;
        gap: clamp(2rem, 5vw, 5rem);
        align-items: center;
        max-width: 90rem;
    }
    .players-head__art {
        display: block;
        width: 100%;
        max-width: 30rem;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    .watch-art {
        display: block;
        width: 100%;
        max-width: 30rem;
        height: auto;
        justify-self: center;
        align-self: start;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    @media (min-width: 1000px) {
        .players-head {
            grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
        }
        .players-head__art {
            justify-self: end;
        }
    }
</style>
