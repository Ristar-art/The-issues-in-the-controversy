<script>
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
        <header class="doc-sd__head">
            <nav class="doc-sd__crumbs" aria-label="Breadcrumb">
                <a href="/the-dragon">The woman and the dragon</a>
                <span aria-hidden="true">·</span>
                <span>Part {position?.number} of {position?.total}</span>
            </nav>

            <p class="doc-sd__eyebrow">{part.passage}</p>
            <h1 class="doc-sd__head-title">{part.title}<br /><span class="doc-sd__em">{part.titleEm}</span></h1>
            <p class="doc-sd__lede">{part.intro}</p>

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

        <!-- ============================= BACK TO EDEN ============================= -->
        <section class="doc-sd__band" id="back-to-eden" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Genesis 3:15</p>
                <h2 class="doc-sd__h2">A sentence spoken in a garden, four thousand years earlier.</h2>

                <blockquote class="doc-sd__pull">
                    {BACK_TO_EDEN.quote}
                    <cite>{BACK_TO_EDEN.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{BACK_TO_EDEN.lede}</p>

                <div class="doc-sd__pairs">
                    <div class="doc-sd__pairs-head">
                        <span>Genesis 3 · the promise</span>
                        <span>Revelation 12 · at full size</span>
                    </div>
                    {#each BACK_TO_EDEN.pairs as pair}
                        <div class="doc-sd__pair">
                            <p class="doc-sd__pair-side"><span class="doc-sd__pair-k">Genesis 3</span>{pair.eden}</p>
                            <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k">Revelation 12</span>{pair.revelation}</p>
                        </div>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each BACK_TO_EDEN.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <p class="doc-sd__note">{BACK_TO_EDEN.note}</p>
            </div>
        </section>

        <!-- =============================== THE WOMAN =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-woman" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:1</p>
                <h2 class="doc-sd__h2">She is not a person. She is a date.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_WOMAN.quote}
                    <cite>{THE_WOMAN.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_WOMAN.lede}</p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_WOMAN.marks as mark}
                        <div class="doc-sd__key">
                            <dt>{mark.term}</dt>
                            <dd>
                                {mark.meaning}
                                <span class="doc-sd__key-refs">{mark.refs}</span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_WOMAN.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_WOMAN.asked.k}</p>
                        <blockquote class="doc-sd__quote">
                            {THE_WOMAN.asked.quote}
                            <cite>{THE_WOMAN.asked.refs}</cite>
                        </blockquote>
                        <p class="doc-sd__body doc-sd__body--after">{THE_WOMAN.asked.note}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ============================= THE MAN CHILD ============================= -->
        <section class="doc-sd__band" id="the-man-child" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:5</p>
                <h2 class="doc-sd__h2">A whole life in one verse, and a rod that is not a sceptre.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_MAN_CHILD.quote}
                    <cite>{THE_MAN_CHILD.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_MAN_CHILD.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_MAN_CHILD.items as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_MAN_CHILD.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- =============================== THE DRAGON =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-dragon" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:3-4</p>
                <h2 class="doc-sd__h2">Seven heads, ten horns, and seven crowns in the wrong place.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_DRAGON.quote}
                    <cite>{THE_DRAGON.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_DRAGON.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_DRAGON.marks as mark}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title">{mark.term}</h3>
                            <p class="doc-sd__body">{mark.meaning}</p>
                            <p class="doc-sd__refs">{mark.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_DRAGON.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">The tail, and a question put to it</p>
                        <blockquote class="doc-sd__quote">
                            {THE_TAIL.quote}
                            <cite>{THE_TAIL.refs}</cite>
                        </blockquote>
                        <p class="doc-sd__body doc-sd__body--after">{THE_TAIL.lede}</p>
                        {#each THE_TAIL.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                        <p class="doc-sd__body">{THE_TAIL.note}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================ THE WATCH ================================ -->
        <section class="doc-sd__band" id="the-watch" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:4</p>
                <h2 class="doc-sd__h2">Four thousand years, watching for one birth.</h2>

                <blockquote class="doc-sd__pull">
                    {FOUR_THOUSAND_YEARS.quote}
                    <cite>{FOUR_THOUSAND_YEARS.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{FOUR_THOUSAND_YEARS.lede}</p>

                <div class="doc-sd__split">
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each FOUR_THOUSAND_YEARS.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>

                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{FOUR_THOUSAND_YEARS.hand.k}</p>
                        {#each FOUR_THOUSAND_YEARS.hand.points as point}
                            <p class="doc-sd__body">{point}</p>
                        {/each}
                    </div>
                </div>
            </div>
        </section>

        <!-- ============================ THE SERPENT'S SEED ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-serpents-seed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The fourth party</p>
                <h2 class="doc-sd__h2">And his seed.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{THE_SERPENTS_SEED.lede}</p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each THE_SERPENTS_SEED.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <p class="doc-sd__note">{THE_SERPENTS_SEED.note}</p>
            </div>
        </section>

        <!-- ================================= CLOSE ================================= -->
        <section class="doc-sd__close" use:reveal>
            <p class="doc-sd__eyebrow">Next</p>
            <h2 class="doc-sd__close-title">{position?.next?.title} {position?.next?.titleEm}</h2>
            <p class="doc-sd__lede">{position?.next?.blurb}</p>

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
