<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import BeastNav from '$lib/components/BeastNav.svelte';
    import { reveal } from '$lib/actions/reveal.js';
    import { SITE_URL, absolute } from '$lib/seo';
    import { getBeastPart, beastPosition } from '$lib/data/the-beast.js';
    import '$lib/styles/dragon.css';

    /**
     * The frame every part of the beast study shares: the switcher, the header
     * with its contents list, and the close that points to the next part. The
     * part's own bands go in between, as children. `art` is the header's
     * picture (or a placeholder for one); `close` replaces the default ending.
     */
    /** @type {{ id: string, image?: string, art?: import('svelte').Snippet, close?: import('svelte').Snippet, children?: import('svelte').Snippet }} */
    let { id, image = '/the dragon and the beast.png', art, close, children } = $props();

    const part = $derived(/** @type {NonNullable<ReturnType<typeof getBeastPart>>} */ (getBeastPart(id)));
    const position = $derived(beastPosition(id));

    const jsonld = $derived({
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: `${part.title} ${part.titleEm} — ${part.passage}`,
                description: part.seo.description,
                articleSection: 'The Beast',
                isPartOf: { '@type': 'WebPage', '@id': absolute('/the-beast') },
                publisher: { '@id': `${SITE_URL}/#organization` }
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
                    { '@type': 'ListItem', position: 2, name: 'The Beast', item: absolute('/the-beast') },
                    { '@type': 'ListItem', position: 3, name: part.title, item: absolute(part.href) }
                ]
            }
        ]
    });
</script>

<Seo
    title={part.seo.title}
    description={part.seo.description}
    keywords={part.seo.keywords}
    {image}
    type="article"
    {jsonld}
/>

<div class="doc-sd doc-sd--part">
    <BeastNav current={id} />

    <main>
        <header class="doc-sd__head bp-head" class:bp-head--art={!!art}>
            <div>
                <nav class="doc-sd__crumbs" aria-label="Breadcrumb">
                    <a href="/the-beast">The beast</a>
                    <span aria-hidden="true">·</span>
                    <span>Part {position?.number} of {position?.total}</span>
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

            {#if art}
                <div class="bp-head__art">{@render art()}</div>
            {/if}
        </header>

        {@render children?.()}

        {#if close}
            {@render close()}
        {:else if position?.next}
            <section class="doc-sd__close" use:reveal>
                <p class="doc-sd__eyebrow">Next</p>
                <h2 class="doc-sd__close-title"><LinkedText text={position.next.title} /> <LinkedText text={position.next.titleEm} /></h2>
                <p class="doc-sd__lede"><LinkedText text={position.next.blurb} /></p>

                <div class="doc-sd__actions">
                    <a href={position.next.href} class="doc-sd__btn">
                        {position.next.kicker} · {position.next.passage}
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                        </svg>
                    </a>
                    {#if position.previous}
                        <a href={position.previous.href} class="doc-sd__btn doc-sd__btn--quiet">Back to {position.previous.title.toLowerCase()}</a>
                    {/if}
                    <a href="/the-beast" class="doc-sd__btn doc-sd__btn--quiet">The chapter as a whole</a>
                </div>
            </section>
        {/if}
    </main>
</div>

<style>
    /* Title, intro and contents on the left, the plate beside them when there
       is one. Below the breakpoint the plate follows the list. */
    .bp-head--art {
        display: grid;
        gap: clamp(2rem, 5vw, 5rem);
        align-items: center;
        max-width: 90rem;
    }
    .bp-head__art {
        width: 100%;
        max-width: 30rem;
    }
    .bp-head__art :global(img) {
        display: block;
        width: 100%;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    @media (min-width: 1000px) {
        .bp-head--art { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); }
        .bp-head__art { justify-self: end; }
    }
</style>
