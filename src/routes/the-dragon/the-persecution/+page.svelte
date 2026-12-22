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
        THE_NEW_ENTITY,
        THE_PURSUIT,
        EAGLES_WINGS,
        THE_WILDERNESS,
        DAYS_AND_TIMES,
        THE_ARITHMETIC,
        THE_FLOOD,
        THE_NEW_WORLD
    } from '$lib/data/the-dragon.js';
    import '$lib/styles/dragon.css';

    const part = /** @type {NonNullable<ReturnType<typeof getDragonPart>>} */ (getDragonPart('persecution'));
    const position = dragonPosition('persecution');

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
    <DragonNav current="persecution" />

    <main>
        <!-- =============================== HEADER =============================== -->
        <header class="doc-sd__head">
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
        </header>

        <InShort />

        <!-- ============================ THE NEW ENTITY ============================ -->
        <section class="doc-sd__band" id="he-persecuted-the-woman" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:13" /></p>
                <h2 class="doc-sd__h2">He had done this before. This time the target is new.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_NEW_ENTITY.quote} />
                    <cite><LinkedText text={THE_NEW_ENTITY.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_NEW_ENTITY.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each THE_NEW_ENTITY.pair as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <p class="doc-sd__card-k"><LinkedText text={item.who} /></p>
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_NEW_ENTITY.note} /></p>
            </div>
        </section>

        <!-- ============================== THE PURSUIT ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-pursuit" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The record itself</p>
                <h2 class="doc-sd__h2">Two thousand years of the same motive.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_PURSUIT.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_PURSUIT.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <p class="doc-sd__note"><LinkedText text={THE_PURSUIT.note} /></p>
            </div>
        </section>

        <!-- ============================== EAGLES WINGS ============================== -->
        <section class="doc-sd__band" id="eagles-wings" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:14" /></p>
                <h2 class="doc-sd__h2">There is no bird in this verse.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={EAGLES_WINGS.quote} />
                    <cite><LinkedText text={EAGLES_WINGS.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={EAGLES_WINGS.lede} /></p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each EAGLES_WINGS.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <p class="doc-sd__note"><LinkedText text={EAGLES_WINGS.note} /></p>
            </div>
        </section>

        <!-- ============================== THE WILDERNESS ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-wilderness" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:6" /></p>
                <h2 class="doc-sd__h2">A wilderness is a condition before it is a place.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_WILDERNESS.quote} />
                    <cite><LinkedText text={THE_WILDERNESS.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WILDERNESS.lede} /></p>

                <StudyPlate id="into-the-wilderness" />

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_WILDERNESS.items as item}
                        <article class="doc-sd__card doc-sd__card--slim">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="A wilderness is a condition before it is a place">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_WILDERNESS.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================= DAYS AND TIMES ============================= -->
        <section class="doc-sd__band" id="days-and-times" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:6" /> · <LinkedText text="Revelation 12:14" /></p>
                <h2 class="doc-sd__h2">The same years, counted twice, in two different units.</h2>

                <div class="doc-sd__chain">
                    {#each DAYS_AND_TIMES.chain as item}
                        <blockquote class="doc-sd__quote doc-sd__quote--chain">
                            <LinkedText text={item.quote} />
                            <cite><LinkedText text={item.refs} /></cite>
                        </blockquote>
                    {/each}
                </div>

                <Fold about="The same years, counted twice, in two different units">
                    <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={DAYS_AND_TIMES.lede} /></p>

                    <div class="doc-sd__grid doc-sd__grid--3">
                        {#each DAYS_AND_TIMES.units as unit}
                            <article class="doc-sd__card doc-sd__card--slim">
                                <h3 class="doc-sd__card-title"><LinkedText text={unit.term} /></h3>
                                <p class="doc-sd__body"><LinkedText text={unit.meaning} /></p>
                                <p class="doc-sd__refs"><LinkedText text={unit.refs} /></p>
                            </article>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each DAYS_AND_TIMES.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <!-- The arithmetic behind the two numbers, which the study did
                         out loud rather than handing over as a result. -->
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">Doing the arithmetic</p>
                        <p class="doc-sd__body"><LinkedText text={THE_ARITHMETIC.lede} /></p>

                        <ol class="doc-sd__reasons doc-sd__reasons--3 doc-sd__reasons--after">
                            {#each THE_ARITHMETIC.steps as step, i}
                                <li class="doc-sd__reason">
                                    <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                    <p class="doc-sd__body"><LinkedText text={step} /></p>
                                </li>
                            {/each}
                        </ol>

                        <p class="doc-sd__note"><LinkedText text={THE_ARITHMETIC.note} /></p>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_ARITHMETIC.dayYear.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={THE_ARITHMETIC.dayYear.note} /></p>
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={DAYS_AND_TIMES.era.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={DAYS_AND_TIMES.era.note} /></p>
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={DAYS_AND_TIMES.names.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={DAYS_AND_TIMES.names.note} /></p>
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== THE FLOOD =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-flood-and-the-earth" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:15-16" /></p>
                <h2 class="doc-sd__h2">A flood out of his mouth, and an earth that swallowed it.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_FLOOD.quote} />
                    <cite><LinkedText text={THE_FLOOD.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_FLOOD.lede} /></p>

                <StudyPlate id="flood-swallowed" />

                <div class="doc-sd__split">
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                            <LinkedText text={THE_FLOOD.water.quote} />
                            <cite><LinkedText text={THE_FLOOD.water.refs} /></cite>
                        </blockquote>
                        <p class="doc-sd__body"><LinkedText text={THE_FLOOD.water.note} /></p>
                    </div>

                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k"><LinkedText text={THE_FLOOD.earth.k} /></p>
                        <p class="doc-sd__body"><LinkedText text={THE_FLOOD.earth.note} /></p>
                    </div>
                </div>

                <Fold about="A flood out of his mouth, and an earth that swallowed it">
                    <ol class="doc-sd__reasons doc-sd__reasons--after">
                        {#each THE_FLOOD.method as step, i}
                            <li class="doc-sd__reason">
                                <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                <p class="doc-sd__body"><LinkedText text={step} /></p>
                            </li>
                        {/each}
                    </ol>

                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_FLOOD.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <!-- The same deduction, pressed against the way the next
                         chapter uses the two words. -->
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">Sea and earth, across the book</p>
                        <p class="doc-sd__body"><LinkedText text={THE_NEW_WORLD.lede} /></p>

                        <div class="doc-sd__pairs">
                            <div class="doc-sd__pairs-head">
                                <span>What the book says</span>
                                <span>Where that puts it</span>
                            </div>
                            {#each THE_NEW_WORLD.pairs as pair}
                                <div class="doc-sd__pair">
                                    <p class="doc-sd__pair-side"><span class="doc-sd__pair-k">The text</span><LinkedText text={pair.a} /></p>
                                    <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k">Reading it</span><LinkedText text={pair.b} /></p>
                                </div>
                            {/each}
                        </div>

                        <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                            {#each THE_NEW_WORLD.reading as para}
                                <p class="doc-sd__body"><LinkedText text={para} /></p>
                            {/each}
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_FLOOD.aside.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={THE_FLOOD.aside.note} /></p>
                        </div>
                    </div>
                </Fold>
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
                <a href={position?.previous?.href} class="doc-sd__btn doc-sd__btn--quiet">Back to {position?.previous?.title}</a>
                <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The chapter as a whole</a>
            </div>
        </section>
    </main>
</div>
