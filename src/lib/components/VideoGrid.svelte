<script>
    import { getVideoId, getThumbnailUrl, episodeLabel } from '$lib/data/videos.js';

    /**
     * Thumbnail cards that open a player over the page. Shared by the videos
     * page and the book page; colours come from the --doc-* variables.
     * @type {{
     *   videos: any[],
     *   label?: (video: any) => string,
     *   onopen?: () => void,
     *   onclose?: () => void
     * }}
     */
    let { videos, label = episodeLabel, onopen, onclose } = $props();

    /** @type {any} */
    let selectedVideo = $state(null);

    /** @param {any} video */
    function openModal(video) {
        selectedVideo = video;
        onopen?.();
    }
    function closeModal() {
        if (!selectedVideo) return;
        selectedVideo = null;
        onclose?.();
    }

    /** @param {KeyboardEvent} e */
    function onKeydown(e) {
        if (e.key === 'Escape') closeModal();
    }
</script>

<svelte:window onkeydown={onKeydown} />

<div class="vg__grid">
    {#each videos as video}
        {@const id = getVideoId(video.embedUrl)}
        <button
            type="button"
            class="vg__card"
            onclick={() => openModal(video)}
            aria-label={`Play ${video.title}`}
        >
            <span class="vg__thumb">
                {#if id}
                    <img src={getThumbnailUrl(id)} alt="" loading="lazy" />
                {/if}
                <span class="vg__veil" aria-hidden="true"></span>
                <span class="vg__play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
            </span>
            <span class="vg__meta">
                <span class="vg__tag">{label(video)}</span>
                <span class="vg__name">{video.title}</span>
            </span>
        </button>
    {/each}
</div>

{#if selectedVideo}
    <div class="vg-modal" role="dialog" aria-modal="true" aria-label={selectedVideo.title}>
        <button type="button" class="vg-modal__backdrop" aria-label="Close" onclick={closeModal}></button>
        <div class="vg-modal__inner">
            <button type="button" class="vg-modal__close" onclick={closeModal}>Close ✕</button>
            <div class="vg-modal__frame">
                <iframe
                    src={`${selectedVideo.embedUrl}?autoplay=1`}
                    title={selectedVideo.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowfullscreen
                ></iframe>
            </div>
            <h2 class="vg-modal__title">{selectedVideo.title}</h2>
        </div>
    </div>
{/if}

<style>
    .vg__grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
        gap: clamp(1.5rem, 3vw, 2.5rem);
    }

    .vg__card {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 0;
        background: none;
        border: none;
        text-align: left;
        cursor: pointer;
        color: inherit;
        font: inherit;
    }
    .vg__thumb {
        position: relative;
        display: block;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        background: var(--doc-bg-2);
        border: 1px solid var(--doc-line);
        border-radius: 2px;
    }
    .vg__thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: saturate(0.75) contrast(1.05) brightness(0.85);
        transition: transform 0.6s ease, filter 0.4s ease;
    }
    .vg__veil {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(11, 11, 13, 0.55), transparent 60%);
    }
    .vg__play {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 999px;
        background: var(--doc-ember);
        color: #160d07;
        transition: transform 0.3s ease, background 0.3s ease;
    }
    .vg__play svg { width: 1.4rem; height: 1.4rem; margin-left: 2px; }

    .vg__card:hover .vg__thumb img,
    .vg__card:focus-visible .vg__thumb img {
        transform: scale(1.05);
        filter: saturate(0.9) contrast(1.08) brightness(0.95);
    }
    .vg__card:hover .vg__play,
    .vg__card:focus-visible .vg__play {
        transform: translate(-50%, -50%) scale(1.1);
        background: var(--doc-ember-soft);
    }
    .vg__card:focus-visible .vg__thumb { outline: 2px solid var(--doc-ember); outline-offset: 3px; }
    .vg__card:focus-visible { outline: none; }

    .vg__meta { display: flex; flex-direction: column; gap: 0.5rem; }
    .vg__name {
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1.5rem;
        line-height: 1.2;
        color: var(--doc-ink);
        transition: color 0.3s ease;
    }
    .vg__card:hover .vg__name,
    .vg__card:focus-visible .vg__name { color: var(--doc-ember-soft); }

    .vg__tag {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }

    /* ---------- Modal ---------- */
    .vg-modal {
        position: fixed;
        inset: 0;
        z-index: 80;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
    }
    .vg-modal__backdrop {
        position: absolute;
        inset: 0;
        background: rgba(5, 5, 7, 0.94);
        backdrop-filter: blur(8px);
        border: none;
        cursor: pointer;
    }
    .vg-modal__inner { position: relative; z-index: 1; width: 100%; max-width: 64rem; }
    .vg-modal__close {
        background: none;
        border: none;
        cursor: pointer;
        color: #cfc7ba;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        margin-bottom: 0.75rem;
        padding: 0;
    }
    .vg-modal__close:hover { color: var(--doc-ember); }
    .vg-modal__frame {
        aspect-ratio: 16 / 9;
        background: #000;
        overflow: hidden;
        border: 1px solid var(--doc-line);
    }
    .vg-modal__frame iframe { width: 100%; height: 100%; border: 0; }
    .vg-modal__title {
        margin: 1rem 0 0;
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-size: 1.2rem;
        font-weight: 400;
        line-height: 1.18;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        /* The backdrop is dark in both themes. */
        color: #f1ebe0;
    }

    @media (prefers-reduced-motion: reduce) {
        .vg__thumb img,
        .vg__play { transition: none; }
        .vg__card:hover .vg__thumb img { transform: none; }
        .vg__card:hover .vg__play { transform: translate(-50%, -50%); }
    }
</style>
