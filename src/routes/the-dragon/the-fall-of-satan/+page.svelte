<script>
    import Seo from '$lib/components/Seo.svelte';
    import DragonNav from '$lib/components/DragonNav.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { SITE_URL, absolute } from '$lib/seo';
    import {
        getDragonPart,
        dragonPosition,
        THE_WAR,
        THE_ACCUSER,
        THE_HEAD,
        THE_FOURFOLD_NOW,
        THE_LAMB_SLAIN,
        HOW_THEY_OVERCAME,
        WOE_TO_THE_EARTH,
        WHY_HERE,
        THE_REMNANT,
        THE_NAME_CHANGES,
        WHY_THE_REMNANT,
        THE_COMMANDMENTS,
        THE_TESTIMONY,
        VERDICT
    } from '$lib/data/the-dragon.js';
    import '$lib/styles/dragon.css';

    const part = /** @type {NonNullable<ReturnType<typeof getDragonPart>>} */ (getDragonPart('fall'));
    const position = dragonPosition('fall');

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
    <DragonNav current="fall" />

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

        <!-- ================================ THE WAR ================================ -->
        <section class="doc-sd__band" id="when-was-the-war" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:5-9</p>
                <h2 class="doc-sd__h2">The war in heaven is dated by the chapter that tells it.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_WAR.quote}
                    <cite>{THE_WAR.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_WAR.lede}</p>

                <div class="doc-sd__claims doc-sd__claims--after">
                    {#each THE_WAR.rejected as item}
                        <article class="doc-sd__claim">
                            <p class="doc-sd__claim-text">“{item.claim}”</p>
                            <div class="doc-sd__claim-ans">
                                <p class="doc-sd__claim-k">What the text does</p>
                                <p class="doc-sd__body">{item.answer}</p>
                                <p class="doc-sd__refs">{item.refs}</p>
                            </div>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__note">{THE_WAR.note}</p>
            </div>
        </section>

        <!-- ============================== THE ACCUSER ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-accuser" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:10</p>
                <h2 class="doc-sd__h2">The title he lost says when he lost it.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_ACCUSER.quote}
                    <cite>{THE_ACCUSER.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_ACCUSER.lede}</p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_ACCUSER.items as item}
                        <div class="doc-sd__key">
                            <dt>{item.term}</dt>
                            <dd>
                                {item.meaning}
                                <span class="doc-sd__key-refs">{item.refs}</span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_ACCUSER.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- =============================== THE HEAD =============================== -->
        <section class="doc-sd__band" id="how-the-head-was-crushed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:9</p>
                <h2 class="doc-sd__h2">The head was not crushed with a weapon.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_HEAD.quote}
                    <cite>{THE_HEAD.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_HEAD.lede}</p>

                <div class="doc-sd__split">
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each THE_HEAD.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>

                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_HEAD.heel.k}</p>
                        <blockquote class="doc-sd__quote">
                            {THE_HEAD.heel.quote}
                            <cite>{THE_HEAD.heel.refs}</cite>
                        </blockquote>
                        <p class="doc-sd__body doc-sd__body--after">{THE_HEAD.heel.note}</p>
                    </div>
                </div>

                <p class="doc-sd__note">{THE_HEAD.note}</p>
            </div>
        </section>

        <!-- ============================ THE FOURFOLD NOW ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-fourfold-now" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:10</p>
                <h2 class="doc-sd__h2">Four things arrived, and the verse says when.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_FOURFOLD_NOW.quote}
                    <cite>{THE_FOURFOLD_NOW.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_FOURFOLD_NOW.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--4">
                    {#each THE_FOURFOLD_NOW.items as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_FOURFOLD_NOW.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_FOURFOLD_NOW.adams.k}</p>
                        {#each THE_FOURFOLD_NOW.adams.points as point}
                            <p class="doc-sd__body">{point}</p>
                        {/each}
                    </div>
                </div>

                <!-- The one verse the whole opposite case is built on. It
                     belongs here, because what it denies is this verse. -->
                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">Revelation 13:8 · Revelation 17:8</p>
                    <p class="doc-sd__body">{THE_LAMB_SLAIN.lede}</p>

                    <div class="doc-sd__pairs">
                        <div class="doc-sd__pairs-head">
                            <span>{THE_LAMB_SLAIN.head.left}</span>
                            <span>{THE_LAMB_SLAIN.head.right}</span>
                        </div>
                        {#each THE_LAMB_SLAIN.pairs as pair}
                            <div class="doc-sd__pair">
                                <p class="doc-sd__pair-side"><span class="doc-sd__pair-k">Revelation 13:8</span>{pair.a}</p>
                                <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k">Revelation 17:8</span>{pair.b}</p>
                            </div>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_LAMB_SLAIN.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_LAMB_SLAIN.why.k}</p>
                        {#each THE_LAMB_SLAIN.why.points as point}
                            <p class="doc-sd__body">{point}</p>
                        {/each}
                    </div>
                </div>
            </div>
        </section>

        <!-- ============================ HOW THEY OVERCAME ============================ -->
        <section class="doc-sd__band" id="how-they-overcame" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:11</p>
                <h2 class="doc-sd__h2">The one instruction in the chapter.</h2>

                <blockquote class="doc-sd__pull">
                    {HOW_THEY_OVERCAME.quote}
                    <cite>{HOW_THEY_OVERCAME.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{HOW_THEY_OVERCAME.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each HOW_THEY_OVERCAME.items as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each HOW_THEY_OVERCAME.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- =========================== WOE TO THE EARTH =========================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="woe-to-the-earth" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:12</p>
                <h2 class="doc-sd__h2">Heaven is told to rejoice. The earth is given a warning.</h2>

                <blockquote class="doc-sd__pull">
                    {WOE_TO_THE_EARTH.quote}
                    <cite>{WOE_TO_THE_EARTH.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{WOE_TO_THE_EARTH.lede}</p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each WOE_TO_THE_EARTH.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{WOE_TO_THE_EARTH.refusal.k}</p>
                        <blockquote class="doc-sd__quote">
                            {WOE_TO_THE_EARTH.refusal.quote}
                            <cite>{WOE_TO_THE_EARTH.refusal.refs}</cite>
                        </blockquote>
                        <p class="doc-sd__body doc-sd__body--after">{WOE_TO_THE_EARTH.refusal.note}</p>
                    </div>
                </div>

                <p class="doc-sd__note">{WOE_TO_THE_EARTH.note}</p>

                <!-- Why the war was moved down here rather than ended. -->
                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">Why here, and not an ending</p>
                    <p class="doc-sd__body">{WHY_HERE.lede}</p>

                    <ol class="doc-sd__reasons doc-sd__reasons--3 doc-sd__reasons--after">
                        {#each WHY_HERE.points as point, i}
                            <li class="doc-sd__reason">
                                <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                <p class="doc-sd__body">{point}</p>
                            </li>
                        {/each}
                    </ol>

                    <blockquote class="doc-sd__pull doc-sd__pull--quiet doc-sd__prose--after">
                        {WHY_HERE.quote}
                        <cite>{WHY_HERE.refs}</cite>
                    </blockquote>
                    <p class="doc-sd__body">{WHY_HERE.note}</p>
                </div>
            </div>
        </section>

        <!-- ============================== THE REMNANT ============================== -->
        <section class="doc-sd__band" id="the-remnant-of-the-seed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:17</p>
                <h2 class="doc-sd__h2">Angry with the woman. At war with the seed.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_REMNANT.quote}
                    <cite>{THE_REMNANT.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_REMNANT.lede}</p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each THE_REMNANT.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">Why the name changes</p>
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        <p class="doc-sd__body">{THE_NAME_CHANGES.lede}</p>
                        {#each THE_NAME_CHANGES.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_NAME_CHANGES.virgins.k}</p>
                        <blockquote class="doc-sd__quote">
                            {THE_NAME_CHANGES.virgins.quote}
                            <cite>{THE_NAME_CHANGES.virgins.refs}</cite>
                        </blockquote>
                        <p class="doc-sd__body doc-sd__body--after">{THE_NAME_CHANGES.virgins.note}</p>
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_REMNANT.notBabylon.k}</p>
                        <p class="doc-sd__body">{THE_REMNANT.notBabylon.note}</p>
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">Why he bothers</p>
                    <p class="doc-sd__body">{WHY_THE_REMNANT.lede}</p>
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each WHY_THE_REMNANT.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>
                    <p class="doc-sd__note">{WHY_THE_REMNANT.note}</p>
                </div>
            </div>
        </section>

        <!-- ============================== THE TWO MARKS ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-two-marks" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 12:17 · the last clause</p>
                <h2 class="doc-sd__h2">Two marks, and neither of them is a badge.</h2>

                <div class="doc-sd__aside">
                    <p class="doc-sd__aside-k">{THE_REMNANT.deferred.k}</p>
                    <p class="doc-sd__body">{THE_REMNANT.deferred.note}</p>
                </div>

                <!-- The first mark: keeping the commandments of God. -->
                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull">
                        {THE_COMMANDMENTS.quote}
                        <cite>{THE_COMMANDMENTS.refs}</cite>
                    </blockquote>

                    <p class="doc-sd__lede doc-sd__lede--tight">{THE_COMMANDMENTS.lede}</p>

                    <div class="doc-sd__chain">
                        {#each THE_COMMANDMENTS.chain as item}
                            <blockquote class="doc-sd__quote doc-sd__quote--chain">
                                {item.quote}
                                <cite>{item.refs}</cite>
                            </blockquote>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each THE_COMMANDMENTS.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>

                    <p class="doc-sd__note">{THE_COMMANDMENTS.note}</p>
                </div>

                <!-- The second mark: having the testimony of Jesus. -->
                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull">
                        {THE_TESTIMONY.quote}
                        <cite>{THE_TESTIMONY.refs}</cite>
                    </blockquote>

                    <p class="doc-sd__lede doc-sd__lede--tight">{THE_TESTIMONY.lede}</p>

                    <div class="doc-sd__pairs">
                        <div class="doc-sd__pairs-head">
                            <span>{THE_TESTIMONY.head.left}</span>
                            <span>{THE_TESTIMONY.head.right}</span>
                        </div>
                        {#each THE_TESTIMONY.pairs as pair}
                            <div class="doc-sd__pair">
                                <p class="doc-sd__pair-side"><span class="doc-sd__pair-k">Revelation 19:10</span>{pair.a}</p>
                                <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k">Revelation 22:9</span>{pair.b}</p>
                            </div>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_TESTIMONY.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_TESTIMONY.what.k}</p>
                        <p class="doc-sd__body">{THE_TESTIMONY.what.note}</p>
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k">{THE_TESTIMONY.ellenWhite.k}</p>
                        <p class="doc-sd__body">{THE_TESTIMONY.ellenWhite.note}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================= VERDICT ================================= -->
        <section class="doc-sd__close" id="what-the-chapter-is-for" use:reveal>
            <p class="doc-sd__eyebrow">What the chapter is for</p>
            <h2 class="doc-sd__close-title">An opening statement, and a record already entered.</h2>
            <p class="doc-sd__lede">{VERDICT.lede}</p>

            <div class="doc-sd__prose doc-sd__prose--wide">
                {#each VERDICT.points as point}
                    <p class="doc-sd__body">{point}</p>
                {/each}
            </div>

            <div class="doc-sd__actions">
                <a href="/the-two-witnesses" class="doc-sd__btn">
                    The two witnesses
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href={position?.previous?.href} class="doc-sd__btn doc-sd__btn--quiet">Back to {position?.previous?.title}</a>
                <a href="/the-dragon" class="doc-sd__btn doc-sd__btn--quiet">The chapter as a whole</a>
                <a href="/the-144000" class="doc-sd__btn doc-sd__btn--quiet">The 144,000</a>
                <a href="/symbols" class="doc-sd__btn doc-sd__btn--quiet">The lexicon</a>
            </div>
        </section>
    </main>
</div>
