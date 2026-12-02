<script>
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import HeroExpand from '$lib/components/HeroExpand.svelte';
    import {
        SUBTITLE,
        CONTINUITY,
        THE_TEMPLE,
        THE_GOVERNMENT,
        THE_COMMISSION,
        NOT_TWO_BOOKS,
        TWO_PROPHETS,
        WORD_AND_SPIRIT,
        THE_PROBLEM,
        FINISHED,
        THE_BEAST,
        NOT_THE_WOMAN,
        THE_CITY,
        PLACEMENT,
        WHAT_REMAINS,
        VERDICT
    } from '$lib/data/the-two-witnesses.js';

    // The same reveal treatment the seals, churches, 144,000 and little book
    // pages use, so a reader moving between the studies meets the same rhythm.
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
    title="The Two Witnesses"
    description="Revelation 11 read straight on from the opened little book: the temple measured is the judgment of the kingdom of Christ, and the two witnesses are the word of God and the Spirit of God, given power again and prophesying through a people."
    keywords="two witnesses, revelation 11, two olive trees, two candlesticks, zechariah 4, moses and elijah, malachi 4, word and spirit, measure the temple, 1260 days, sackcloth, beast from the bottomless pit, close of probation, sodom and egypt"
    image="/the two witnesses.jpg"
/>

<div class="doc-sd">
    <main>
        <!-- ============================== HERO ============================== -->
        <section class="doc-sd__hero">
            <img
                class="doc-sd__hero-img"
                src="/the two witnesses.jpg"
                alt="Two prophets standing in a modern city street, one holding fire and one holding the tables of stone, labelled Elijah and Moses"
                fetchpriority="high"
            />
            <span class="doc-sd__hero-veil" aria-hidden="true"></span>

            <!-- The hero crops the plate to a tall frame and veils it for the
                 type; this gives the whole of it back. -->
            <HeroExpand
                src="/the two witnesses.jpg"
                alt="Two prophets standing in a modern city street, one holding fire and one holding the tables of stone, labelled Elijah and Moses"
                caption="The two witnesses - Revelation 11"
            />

            <div class="doc-sd__hero-text">
                <p class="doc-sd__eyebrow">Revelation 11 · What the opened book produces</p>
                <TitleLockup lead="The Two" word="Witnesses" photo />
                <p class="doc-sd__lede">{SUBTITLE}</p>
            </div>
        </section>

        <!-- ============================= CONTINUITY ============================= -->
        <section class="doc-sd__band doc-sd__band--alt" id="read-straight-on" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 10:11 - 11:3</p>
                <h2 class="doc-sd__h2">He is told to prophesy. Then somebody prophesies.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{CONTINUITY.lede}</p>

                <blockquote class="doc-sd__pull">
                    {CONTINUITY.quote}
                    <cite>{CONTINUITY.refs}</cite>
                </blockquote>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each CONTINUITY.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <p class="doc-sd__note">{CONTINUITY.note}</p>
            </div>
        </section>

        <!-- ============================== THE TEMPLE ============================== -->
        <section class="doc-sd__band" id="measuring-the-temple" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:1-2</p>
                <h2 class="doc-sd__h2">A reed like a rod, and a temple to measure.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_TEMPLE.quote}
                    <cite>{THE_TEMPLE.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_TEMPLE.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_TEMPLE.candidates as item}
                        <article class="doc-sd__card">
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_TEMPLE.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                        {THE_TEMPLE.court.quote}
                        <cite>{THE_TEMPLE.court.refs}</cite>
                    </blockquote>
                    <p class="doc-sd__body">{THE_TEMPLE.court.note}</p>
                </div>
            </div>
        </section>

        <!-- ============================ THE GOVERNMENT ============================ -->
        <section class="doc-sd__band doc-sd__band--alt" id="who-is-on-trial" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">What the judgment is actually examining</p>
                <h2 class="doc-sd__h2">It is not you in the dock. It is the government of God.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{THE_GOVERNMENT.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each THE_GOVERNMENT.pair as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <p class="doc-sd__card-k">{item.who}</p>
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_GOVERNMENT.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                    <p class="doc-sd__refs">{THE_GOVERNMENT.refs}</p>
                </div>
            </div>
        </section>

        <!-- ============================ THE COMMISSION ============================ -->
        <section class="doc-sd__band" id="i-will-give-power" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:3</p>
                <h2 class="doc-sd__h2">I will give power unto my two witnesses.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_COMMISSION.quote}
                    <cite>{THE_COMMISSION.refs}</cite>
                </blockquote>

                <div class="doc-sd__split">
                    <div class="doc-sd__prose">
                        {#each THE_COMMISSION.reading as para}
                            <p class="doc-sd__body">{para}</p>
                        {/each}
                    </div>

                    <dl class="doc-sd__keys">
                        {#each THE_COMMISSION.keys as key}
                            <div class="doc-sd__key">
                                <dt>{key.term}</dt>
                                <dd>
                                    {key.meaning}
                                    <span class="doc-sd__key-refs">{key.refs}</span>
                                </dd>
                            </div>
                        {/each}
                    </dl>
                </div>
            </div>
        </section>

        <!-- ============================= NOT TWO BOOKS ============================= -->
        <section class="doc-sd__band doc-sd__band--alt" id="not-the-two-testaments" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:4 · Zechariah 4</p>
                <h2 class="doc-sd__h2">The olive trees were standing there already.</h2>

                <blockquote class="doc-sd__pull">
                    {NOT_TWO_BOOKS.quote}
                    <cite>{NOT_TWO_BOOKS.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{NOT_TWO_BOOKS.lede}</p>

                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                        {NOT_TWO_BOOKS.zechariah.quote}
                        <cite>{NOT_TWO_BOOKS.zechariah.refs}</cite>
                    </blockquote>
                    <p class="doc-sd__body">{NOT_TWO_BOOKS.zechariah.note}</p>
                </div>

                <!-- Three readings, and where each one breaks. -->
                <div class="doc-sd__claims doc-sd__claims--after">
                    {#each NOT_TWO_BOOKS.rejected as item}
                        <article class="doc-sd__claim">
                            <p class="doc-sd__claim-text">“{item.claim}”</p>
                            <div class="doc-sd__claim-ans">
                                <span class="doc-sd__claim-k">Why not</span>
                                <p class="doc-sd__body">{item.fails}</p>
                            </div>
                        </article>
                    {/each}
                </div>

                <p class="doc-sd__note">{NOT_TWO_BOOKS.note}</p>
            </div>
        </section>

        <!-- ============================= TWO PROPHETS ============================= -->
        <section class="doc-sd__band" id="moses-and-elijah" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:5-6</p>
                <h2 class="doc-sd__h2">Two prophets, named without being named.</h2>

                <blockquote class="doc-sd__pull">
                    {TWO_PROPHETS.quote}
                    <cite>{TWO_PROPHETS.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{TWO_PROPHETS.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--2">
                    {#each TWO_PROPHETS.pair as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <p class="doc-sd__card-k">{item.who}</p>
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <blockquote class="doc-sd__pull doc-sd__pull--quiet">
                        {TWO_PROPHETS.malachi.quote}
                        <cite>{TWO_PROPHETS.malachi.refs}</cite>
                    </blockquote>
                    <p class="doc-sd__body">{TWO_PROPHETS.malachi.note}</p>
                </div>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">But sending Elijah never meant Elijah</p>
                    <p class="doc-sd__lede doc-sd__lede--tight">{TWO_PROPHETS.spirit.lede}</p>

                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each TWO_PROPHETS.spirit.points as point}
                            <p class="doc-sd__body">{point}</p>
                        {/each}
                        <p class="doc-sd__refs">{TWO_PROPHETS.spirit.refs}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- =========================== WORD AND SPIRIT =========================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-word-and-the-spirit" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The identification</p>
                <h2 class="doc-sd__h2">Christ named the two that testify of him.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{WORD_AND_SPIRIT.lede}</p>

                <div class="doc-sd__chain">
                    {#each WORD_AND_SPIRIT.witnesses as w}
                        <blockquote class="doc-sd__quote doc-sd__quote--chain">
                            {w.quote}
                            <cite>{w.refs}</cite>
                        </blockquote>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each WORD_AND_SPIRIT.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                    <p class="doc-sd__refs">{WORD_AND_SPIRIT.refs}</p>
                </div>

                <p class="doc-sd__note">{WORD_AND_SPIRIT.note}</p>
            </div>
        </section>

        <!-- ============================== THE PROBLEM ============================== -->
        <section class="doc-sd__band" id="the-1260-days" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The objection, stated by the study itself</p>
                <h2 class="doc-sd__h2">The 1,260 days, and no finished answer.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{THE_PROBLEM.lede}</p>

                <div class="doc-sd__cols">
                    {#each THE_PROBLEM.statement as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each THE_PROBLEM.threads as item}
                        <div class="doc-sd__key">
                            <dt>{item.term}</dt>
                            <dd>
                                {item.meaning}
                                {#if item.refs}<span class="doc-sd__key-refs">{item.refs}</span>{/if}
                            </dd>
                        </div>
                    {/each}
                </dl>
            </div>
        </section>

        <!-- =============================== FINISHED =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="finished-their-testimony" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:7</p>
                <h2 class="doc-sd__h2">When they shall have finished their testimony.</h2>

                <blockquote class="doc-sd__pull">
                    {FINISHED.quote}
                    <cite>{FINISHED.refs}</cite>
                </blockquote>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">What the close of probation is</p>
                    <p class="doc-sd__lede doc-sd__lede--tight">{FINISHED.probation.lede}</p>
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each FINISHED.probation.points as point}
                            <p class="doc-sd__body">{point}</p>
                        {/each}
                    </div>
                </div>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">What is killed, and what is not</p>
                    <p class="doc-sd__lede doc-sd__lede--tight">{FINISHED.killing.lede}</p>
                    <div class="doc-sd__prose doc-sd__prose--wide">
                        {#each FINISHED.killing.points as point}
                            <p class="doc-sd__body">{point}</p>
                        {/each}
                    </div>
                </div>
            </div>
        </section>

        <!-- =============================== THE BEAST =============================== -->
        <section class="doc-sd__band" id="the-bottomless-pit" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">The beast that ascendeth out of the pit</p>
                <h2 class="doc-sd__h2">A bottomless pit is a condition, not a place.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_BEAST.quote}
                    <cite>{THE_BEAST.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_BEAST.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--4">
                    {#each THE_BEAST.pit as item}
                        <article class="doc-sd__card doc-sd__card--slim">
                            <h3 class="doc-sd__card-title doc-sd__card-title--sm">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__turn">
                    <p class="doc-sd__eyebrow">Why a state makes war on a church</p>
                    <p class="doc-sd__lede doc-sd__lede--tight">{THE_BEAST.why.lede}</p>
                    <p class="doc-sd__body">{THE_BEAST.why.note}</p>
                </div>
            </div>
        </section>

        <!-- ============================= NOT THE WOMAN ============================= -->
        <section class="doc-sd__band doc-sd__band--alt" id="the-final-enemy" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 17</p>
                <h2 class="doc-sd__h2">The beast destroys the woman. So the beast is not the woman.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{NOT_THE_WOMAN.lede}</p>

                <div class="doc-sd__prose doc-sd__prose--wide">
                    {#each NOT_THE_WOMAN.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                    <p class="doc-sd__refs">{NOT_THE_WOMAN.refs}</p>
                </div>
            </div>
        </section>

        <!-- ================================ THE CITY ================================ -->
        <section class="doc-sd__band" id="sodom-and-egypt" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:8</p>
                <h2 class="doc-sd__h2">One city, three names.</h2>

                <blockquote class="doc-sd__pull">
                    {THE_CITY.quote}
                    <cite>{THE_CITY.refs}</cite>
                </blockquote>

                <p class="doc-sd__lede doc-sd__lede--tight">{THE_CITY.lede}</p>

                <div class="doc-sd__grid doc-sd__grid--3">
                    {#each THE_CITY.names as item}
                        <article class="doc-sd__card doc-sd__card--face">
                            <h3 class="doc-sd__card-title">{item.term}</h3>
                            <p class="doc-sd__body">{item.meaning}</p>
                            <p class="doc-sd__refs">{item.refs}</p>
                        </article>
                    {/each}
                </div>

                <div class="doc-sd__prose doc-sd__prose--wide doc-sd__prose--after">
                    {#each THE_CITY.reading as para}
                        <p class="doc-sd__body">{para}</p>
                    {/each}
                </div>
            </div>
        </section>

        <!-- =============================== PLACEMENT =============================== -->
        <section class="doc-sd__band doc-sd__band--alt" id="where-it-belongs" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Where the ministry sits</p>
                <h2 class="doc-sd__h2">One window, and we are inside it.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{PLACEMENT.lede}</p>

                <dl class="doc-sd__keys doc-sd__keys--pair">
                    {#each PLACEMENT.items as item}
                        <div class="doc-sd__key">
                            <dt>{item.term}</dt>
                            <dd>
                                {item.meaning}
                                <span class="doc-sd__key-refs">{item.refs}</span>
                            </dd>
                        </div>
                    {/each}
                </dl>
            </div>
        </section>

        <!-- ============================== WHAT REMAINS ============================== -->
        <section class="doc-sd__band" id="what-remains" use:reveal>
            <div class="doc-sd__wrap">
                <p class="doc-sd__eyebrow">Revelation 11:9-15</p>
                <h2 class="doc-sd__h2">And then the rest of the chapter.</h2>
                <p class="doc-sd__lede doc-sd__lede--tight">{WHAT_REMAINS.lede}</p>

                <ol class="doc-sd__reasons doc-sd__reasons--3">
                    {#each WHAT_REMAINS.points as point, i}
                        <li class="doc-sd__reason">
                            <span class="doc-sd__reason-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            <p class="doc-sd__body">{point}</p>
                        </li>
                    {/each}
                </ol>
            </div>
        </section>

        <!-- ================================ VERDICT ================================ -->
        <section class="doc-sd__close" id="who-they-are" use:reveal>
            <p class="doc-sd__eyebrow">Who they are</p>
            <h2 class="doc-sd__close-title">The word of God and the Spirit of God.</h2>
            <p class="doc-sd__lede">{VERDICT.lede}</p>

            <div class="doc-sd__prose doc-sd__prose--wide">
                {#each VERDICT.points as point}
                    <p class="doc-sd__body">{point}</p>
                {/each}
            </div>

            <div class="doc-sd__actions">
                <a href="/the-little-book" class="doc-sd__btn">
                    The little book
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                    </svg>
                </a>
                <a href="/the-144000" class="doc-sd__btn doc-sd__btn--quiet">The 144,000</a>
                <a href="/beast" class="doc-sd__btn doc-sd__btn--quiet">The beast</a>
                <a href="/flashbacks" class="doc-sd__btn doc-sd__btn--quiet">The flashbacks</a>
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
        /* The two figures stand centred and fill the lower two thirds of the
           plate; holding the crop at 40% keeps both faces in frame. */
        object-position: center 40%;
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

    /* A quoted verse, set large; and the smaller one used inside chains. */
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
    /* Prose that follows a grid or a figure rather than opening a band. */
    .doc-sd__prose--after { margin-top: clamp(2.5rem, 5vw, 4rem); }

    .doc-sd__split {
        display: grid;
        gap: clamp(2rem, 4vw, 3.5rem);
    }
    @media (min-width: 960px) {
        .doc-sd__split { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); }
    }

    /* Something set off from the band it sits in — a follow-on point. */
    .doc-sd__turn {
        margin-top: clamp(2.5rem, 5vw, 4rem);
        padding-top: clamp(2rem, 4vw, 3rem);
        border-top: 1px solid var(--doc-line);
        max-width: 52rem;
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
        .doc-sd__grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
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
        .doc-sd__reasons--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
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

    /* -------------------------------- Claims -------------------------------- */
    .doc-sd__claims { display: grid; gap: clamp(1.25rem, 2.5vw, 1.75rem); }
    .doc-sd__claims--after { margin-top: clamp(2.5rem, 5vw, 4rem); }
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

    /* --------------------------------- Chain --------------------------------- */
    .doc-sd__chain {
        display: grid;
        gap: clamp(1.25rem, 2.5vw, 2rem);
    }
    @media (min-width: 1000px) {
        .doc-sd__chain { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 60rem; }
    }
    .doc-sd__quote--chain { border-left-color: var(--doc-ember); }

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
