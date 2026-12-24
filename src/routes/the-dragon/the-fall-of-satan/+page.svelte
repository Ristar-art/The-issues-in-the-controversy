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

        <!-- ================================ THE WAR ================================ -->
        <section class="doc-sd__band" id="when-was-the-war" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:5-9" /></p>
                <h2 class="doc-sd__h2">The war in heaven is dated by the chapter that tells it.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_WAR.quote} />
                    <cite><LinkedText text={THE_WAR.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_WAR.lede} /></p>

                <StudyPlate id="war-in-heaven" />

                <div class="doc-sd__claims doc-sd__claims--after">
                    {#each THE_WAR.rejected as item}
                        <article class="doc-sd__claim">
                            <p class="doc-sd__claim-text">“<LinkedText text={item.claim} />”</p>
                            <div class="doc-sd__claim-ans">
                                <p class="doc-sd__claim-k">What the text does</p>
                                <p class="doc-sd__body"><LinkedText text={item.answer} /></p>
                                <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                            </div>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_WAR.note} /></p>
            </div>
        </section>

        <!-- ============================== THE ACCUSER ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-accuser" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:10" /></p>
                <h2 class="doc-sd__h2">The title he lost says when he lost it.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_ACCUSER.quote} />
                    <cite><LinkedText text={THE_ACCUSER.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_ACCUSER.lede} /></p>

                <StudyPlate id="the-accuser" />

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_ACCUSER.items as item}
                        <div class="doc-sd__key">
                            <dt><LinkedText text={item.term} /></dt>
                            <dd>
                                <LinkedText text={item.meaning} />
                                <span class="doc-sd__key-refs"><LinkedText text={item.refs} /></span>
                            </dd>
                        </div>
                    {/each}
                </dl>

                <Fold about="The title he lost says when he lost it">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_ACCUSER.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =============================== THE HEAD =============================== -->
        <section class="doc-sd__band" id="how-the-head-was-crushed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:9" /></p>
                <h2 class="doc-sd__h2">The head was not crushed with a weapon.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_HEAD.quote} />
                    <cite><LinkedText text={THE_HEAD.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_HEAD.lede} /></p>

                <StudyPlate id="serpent-crushed" />

                <div class="doc-sd__split">
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each THE_HEAD.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <div class="doc-sd__aside">
                        <p class="doc-sd__aside-k"><LinkedText text={THE_HEAD.heel.k} /></p>
                        <blockquote class="doc-sd__quote">
                            <LinkedText text={THE_HEAD.heel.quote} />
                            <cite><LinkedText text={THE_HEAD.heel.refs} /></cite>
                        </blockquote>
                        <p class="doc-sd__body doc-sd__body--after"><LinkedText text={THE_HEAD.heel.note} /></p>
                    </div>
                </div>

                <p class="doc-sd__note"><LinkedText text={THE_HEAD.note} /></p>
            </div>
        </section>

        <!-- ============================ THE FOURFOLD NOW ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-fourfold-now" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:10" /></p>
                <h2 class="doc-sd__h2">Four things arrived, and the verse says when.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_FOURFOLD_NOW.quote} />
                    <cite><LinkedText text={THE_FOURFOLD_NOW.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_FOURFOLD_NOW.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--4">
                    {#each THE_FOURFOLD_NOW.items as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="Four things arrived, and the verse says when">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_FOURFOLD_NOW.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_FOURFOLD_NOW.adams.k} /></p>
                            {#each THE_FOURFOLD_NOW.adams.points as point}
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            {/each}
                        </div>
                    </div>

                    <!-- The one verse the whole opposite case is built on. It
                         belongs here, because what it denies is this verse. -->
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow"><LinkedText text="Revelation 13:8" /> · <LinkedText text="Revelation 17:8" /></p>
                        <p class="doc-sd__body"><LinkedText text={THE_LAMB_SLAIN.lede} /></p>

                        <div class="doc-sd__pairs">
                            <div class="doc-sd__pairs-head">
                                <span><LinkedText text={THE_LAMB_SLAIN.head.left} /></span>
                                <span><LinkedText text={THE_LAMB_SLAIN.head.right} /></span>
                            </div>
                            {#each THE_LAMB_SLAIN.pairs as pair}
                                <div class="doc-sd__pair">
                                    <p class="doc-sd__pair-side"><span class="doc-sd__pair-k"><LinkedText text="Revelation 13:8" /></span><LinkedText text={pair.a} /></p>
                                    <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k"><LinkedText text="Revelation 17:8" /></span><LinkedText text={pair.b} /></p>
                                </div>
                            {/each}
                        </div>

                        <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                            {#each THE_LAMB_SLAIN.reading as para}
                                <p class="doc-sd__body"><LinkedText text={para} /></p>
                            {/each}
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_LAMB_SLAIN.why.k} /></p>
                            {#each THE_LAMB_SLAIN.why.points as point}
                                <p class="doc-sd__body"><LinkedText text={point} /></p>
                            {/each}
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================ HOW THEY OVERCAME ============================ -->
        <section class="doc-sd__band" id="how-they-overcame" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:11" /></p>
                <h2 class="doc-sd__h2">The one instruction in the chapter.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={HOW_THEY_OVERCAME.quote} />
                    <cite><LinkedText text={HOW_THEY_OVERCAME.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={HOW_THEY_OVERCAME.lede} /></p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each HOW_THEY_OVERCAME.items as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title"><LinkedText text={item.term} /></h3>
                            <p class="doc-sd__body"><LinkedText text={item.meaning} /></p>
                            <p class="doc-sd__refs"><LinkedText text={item.refs} /></p>
                        </article>
                    {/each}
                </div>

                <Fold about="The one instruction in the chapter">
                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each HOW_THEY_OVERCAME.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </Fold>
            </div>
        </section>

        <!-- =========================== WOE TO THE EARTH =========================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="woe-to-the-earth" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:12" /></p>
                <h2 class="doc-sd__h2">Heaven is told to rejoice. The earth is given a warning.</h2>

                <StudyPlate id="devil-cast-out" />

                <blockquote class="doc-sd__pull">
                    <LinkedText text={WOE_TO_THE_EARTH.quote} />
                    <cite><LinkedText text={WOE_TO_THE_EARTH.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={WOE_TO_THE_EARTH.lede} /></p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each WOE_TO_THE_EARTH.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <Fold about="Heaven is told to rejoice. The earth is given a warning">
                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={WOE_TO_THE_EARTH.refusal.k} /></p>
                            <blockquote class="doc-sd__quote">
                                <LinkedText text={WOE_TO_THE_EARTH.refusal.quote} />
                                <cite><LinkedText text={WOE_TO_THE_EARTH.refusal.refs} /></cite>
                            </blockquote>
                            <p class="doc-sd__body doc-sd__body--after"><LinkedText text={WOE_TO_THE_EARTH.refusal.note} /></p>
                        </div>
                    </div>

                    <p class="doc-sd__note"><LinkedText text={WOE_TO_THE_EARTH.note} /></p>

                    <!-- Why the war was moved down here rather than ended. -->
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">Why here, and not an ending</p>
                        <p class="doc-sd__body"><LinkedText text={WHY_HERE.lede} /></p>

                        <ol class="doc-sd__reasons doc-sd__reasons--3 doc-sd__reasons--after">
                            {#each WHY_HERE.points as point, i}
                                <li class="doc-sd__reason">
                                    <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                    <p class="doc-sd__body"><LinkedText text={point} /></p>
                                </li>
                            {/each}
                        </ol>

                        <blockquote class="doc-sd__pull doc-sd__pull--quiet doc-sd__prose--after">
                            <LinkedText text={WHY_HERE.quote} />
                            <cite><LinkedText text={WHY_HERE.refs} /></cite>
                        </blockquote>
                        <p class="doc-sd__body"><LinkedText text={WHY_HERE.note} /></p>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================== THE REMNANT ============================== -->
        <section class="doc-sd__band" id="the-remnant-of-the-seed" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:17" /></p>
                <h2 class="doc-sd__h2">Angry with the woman. At war with the seed.</h2>

                <blockquote class="doc-sd__pull">
                    <LinkedText text={THE_REMNANT.quote} />
                    <cite><LinkedText text={THE_REMNANT.refs} /></cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_REMNANT.lede} /></p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each THE_REMNANT.reading as para}
                        <p class="doc-sd__body"><LinkedText text={para} /></p>
                    {/each}
                </div>

                <Fold about="Angry with the woman. At war with the seed">
                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">Why the name changes</p>
                        <div class="doc-sd__prose doc-sd__prose--wide">
                            <p class="doc-sd__body"><LinkedText text={THE_NAME_CHANGES.lede} /></p>
                            {#each THE_NAME_CHANGES.reading as para}
                                <p class="doc-sd__body"><LinkedText text={para} /></p>
                            {/each}
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_NAME_CHANGES.virgins.k} /></p>
                            <blockquote class="doc-sd__quote">
                                <LinkedText text={THE_NAME_CHANGES.virgins.quote} />
                                <cite><LinkedText text={THE_NAME_CHANGES.virgins.refs} /></cite>
                            </blockquote>
                            <p class="doc-sd__body doc-sd__body--after"><LinkedText text={THE_NAME_CHANGES.virgins.note} /></p>
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_REMNANT.notBabylon.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={THE_REMNANT.notBabylon.note} /></p>
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <p class="doc-sd__eyebrow">Why he bothers</p>
                        <p class="doc-sd__body"><LinkedText text={WHY_THE_REMNANT.lede} /></p>
                        <div class="doc-sd__prose doc-sd__prose--wide">
                            {#each WHY_THE_REMNANT.reading as para}
                                <p class="doc-sd__body"><LinkedText text={para} /></p>
                            {/each}
                        </div>
                        <p class="doc-sd__note"><LinkedText text={WHY_THE_REMNANT.note} /></p>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ============================== THE TWO MARKS ============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-two-marks" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow"><LinkedText text="Revelation 12:17" /> · the last clause</p>
                <h2 class="doc-sd__h2">Two marks, and neither of them is a badge.</h2>

                <!-- The first mark: keeping the commandments of God. -->
                <div>
                    <blockquote class="doc-sd__pull">
                        <LinkedText text={THE_COMMANDMENTS.quote} />
                        <cite><LinkedText text={THE_COMMANDMENTS.refs} /></cite>
                    </blockquote>

                    <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_COMMANDMENTS.lede} /></p>

                    <div class="doc-sd__chain">
                        {#each THE_COMMANDMENTS.chain as item}
                            <blockquote class="doc-sd__quote doc-sd__quote--chain">
                                <LinkedText text={item.quote} />
                                <cite><LinkedText text={item.refs} /></cite>
                            </blockquote>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each THE_COMMANDMENTS.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>

                    <p class="doc-sd__note"><LinkedText text={THE_COMMANDMENTS.note} /></p>
                </div>

                <!-- The second mark: having the testimony of Jesus. -->
                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull">
                        <LinkedText text={THE_TESTIMONY.quote} />
                        <cite><LinkedText text={THE_TESTIMONY.refs} /></cite>
                    </blockquote>

                    <p class="doc-sd__lede doc-sd__lede--tight"><LinkedText text={THE_TESTIMONY.lede} /></p>

                    <div class="doc-sd__pairs">
                        <div class="doc-sd__pairs-head">
                            <span><LinkedText text={THE_TESTIMONY.head.left} /></span>
                            <span><LinkedText text={THE_TESTIMONY.head.right} /></span>
                        </div>
                        {#each THE_TESTIMONY.pairs as pair}
                            <div class="doc-sd__pair">
                                <p class="doc-sd__pair-side"><span class="doc-sd__pair-k"><LinkedText text="Revelation 19:10" /></span><LinkedText text={pair.a} /></p>
                                <p class="doc-sd__pair-side doc-sd__pair-side--answer"><span class="doc-sd__pair-k"><LinkedText text="Revelation 22:9" /></span><LinkedText text={pair.b} /></p>
                            </div>
                        {/each}
                    </div>

                    <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                        {#each THE_TESTIMONY.reading as para}
                            <p class="doc-sd__body"><LinkedText text={para} /></p>
                        {/each}
                    </div>
                </div>

                <Fold about="Two marks, and neither of them is a badge">
                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_TESTIMONY.what.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={THE_TESTIMONY.what.note} /></p>
                        </div>
                    </div>

                    <div class="doc-sd__turn">
                        <div class="doc-sd__aside">
                            <p class="doc-sd__aside-k"><LinkedText text={THE_TESTIMONY.ellenWhite.k} /></p>
                            <p class="doc-sd__body"><LinkedText text={THE_TESTIMONY.ellenWhite.note} /></p>
                        </div>
                    </div>
                </Fold>
            </div>
        </section>

        <!-- ================================= VERDICT ================================= -->
        <section class="doc-sd__close" id="what-the-chapter-is-for" use:reveal>
            <p class="doc-sd__eyebrow">What the chapter is for</p>
            <h2 class="doc-sd__close-title">An opening statement, and a record already entered.</h2>
            <p class="doc-sd__lede"><LinkedText text={VERDICT.lede} /></p>

            <div class="doc-sd__prose doc-sd__prose--wide">
                {#each VERDICT.points as point}
                    <p class="doc-sd__body"><LinkedText text={point} /></p>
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
