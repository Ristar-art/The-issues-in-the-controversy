<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { STUDY_PLATES } from '$lib/data/study-plates.js';

    /** @type {{ id: string }} */
    let { id } = $props();
    const plate = $derived(STUDY_PLATES[id]);
</script>

{#if plate}
    <figure class="study-plate" class:study-plate--tall={plate.height > plate.width}>
        <img src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} loading="lazy" decoding="async" />
        <figcaption><LinkedText text={plate.caption} /></figcaption>
    </figure>
{/if}

<style>
    .study-plate { margin: clamp(1.5rem, 3vw, 2.25rem) 0; max-width: 52rem; }
    .study-plate--tall { max-width: 24rem; }
    img {
        display: block;
        width: 100%;
        height: auto;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        background: var(--doc-bg-2);
    }
    figcaption {
        margin-top: 0.75rem;
        font-family: 'Public Sans', sans-serif;
        font-size: 0.95rem;
        line-height: 1.5;
        color: var(--doc-muted);
    }
</style>
