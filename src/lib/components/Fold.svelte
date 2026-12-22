<script>
    import { page } from '$app/stores';

    /**
     * Supporting detail, closed until asked for. A native <details>, so it works
     * without JavaScript and its text stays in the page for search engines.
     * `about` names the section for screen readers, where a list of identical
     * "Read more" controls would mean nothing.
     */
    /** @type {{ label?: string, about?: string, tight?: boolean, children?: import('svelte').Snippet }} */
    let { label = 'Read more', about = '', tight = false, children } = $props();
</script>

<!-- Keyed by route: the [slug] pages reuse this element, and a fold opened on
     one study should not arrive open on the next. -->
{#key $page.url.pathname}
    <details class="fold" class:fold--tight={tight}>
        <summary>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6" />
            </svg>
            <span>{label}{#if about}<span class="fold__about">: {about}</span>{/if}</span>
        </summary>
        <div class="fold__body">{@render children?.()}</div>
    </details>
{/key}

<style>
    .fold { margin: clamp(1.5rem, 3vw, 2.25rem) 0 1.35rem; }
    .fold--tight { margin: 0; }
    summary {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.6rem 0;
        cursor: pointer;
        list-style: none;
        font-family: 'Public Sans', sans-serif;
        font-size: 1rem;
        font-weight: 600;
        color: var(--doc-ink);
        border-bottom: 1px solid var(--doc-ember);
    }
    summary::-webkit-details-marker { display: none; }
    summary:hover { color: var(--doc-ember-soft); }
    summary:focus-visible { outline: 2px solid var(--doc-ember); outline-offset: 4px; }
    svg { width: 1.1rem; height: 1.1rem; flex: none; transition: transform 0.2s ease; }
    .fold[open] > summary svg { transform: rotate(180deg); }
    .fold__body { padding-top: 1.5rem; }
    .fold--tight > .fold__body { padding-top: 1rem; }
    /* The first block inside already has the gap above it. */
    .fold__body > :global(:first-child) { margin-top: 0; }
    .fold__about {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    @media (prefers-reduced-motion: reduce) { svg { transition: none; } }
</style>
