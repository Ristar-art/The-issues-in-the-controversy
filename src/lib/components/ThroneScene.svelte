<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { onMount } from 'svelte';
    import { THRONE_ELEMENTS } from '$lib/data/revelation-4.js';

    /** Called with an element id when a hotspot is hovered, and null when it is left. */
    let { onactive = (/** @type {string | null} */ id) => {} } = $props();

    let ready = $state(false);
    let failed = $state(false);
    let reduceMotion = $state(false);
    /** @type {import('svelte').Component<any> | null} */
    let SceneCanvas = $state(null);
    /** Screen positions of the hotspots, recomputed each frame. */
    let markers = $state(
        THRONE_ELEMENTS.map((element) => ({ ...element, x: 0, y: 0, visible: false }))
    );
    let hovered = $state(/** @type {string | null} */ (null));

    function setHovered(/** @type {string | null} */ id) {
        hovered = id;
        onactive(id);
    }

    onMount(() => {
        reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Probe for WebGL before loading anything: the scene has nothing to
        // offer without it.
        const probe = document.createElement('canvas');
        if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) {
            failed = true;
            return;
        }

        // Threlte and three are loaded on demand: together they are far
        // larger than the rest of the site, and no other page needs them.
        let disposed = false;
        import('./throne/ThroneCanvas.svelte')
            .then((module) => {
                if (!disposed) SceneCanvas = module.default;
            })
            .catch(() => (failed = true));
        return () => (disposed = true);
    });

    /** @param {{ id: string, x: number, y: number, visible: boolean }[]} next */
    function placeMarkers(next) {
        markers = THRONE_ELEMENTS.map((element, i) => ({ ...element, ...next[i] }));
        ready = true;
    }
</script>

<div class="scene">
    <div class="scene__canvas">
        {#if SceneCanvas && !failed}
            <SceneCanvas {reduceMotion} onmarkers={placeMarkers} />
        {/if}
    </div>

    {#if failed}
        <div class="scene__fallback">
            <p class="scene__fallback-title">This scene needs WebGL.</p>
            <p class="scene__fallback-note">
                Your browser could not open a 3D context. The chapter itself is the better source:
                <LinkedText text="Revelation 4" />.
            </p>
        </div>
    {:else if !ready}
        <div class="scene__loading">
            <span class="scene__spinner" aria-hidden="true"></span>
            <p>Building the throne room</p>
        </div>
    {/if}

    <!-- Hotspots ride on top of the canvas, tracking their anchor in the scene. -->
    {#if ready}
        <div class="scene__markers">
            {#each markers as marker (marker.id)}
                {#if marker.visible}
                    <button
                        type="button"
                        class="scene__marker"
                        class:is-active={hovered === marker.id}
                        style="left: {marker.x}px; top: {marker.y}px;"
                        onmouseenter={() => setHovered(marker.id)}
                        onmouseleave={() => setHovered(null)}
                        onfocus={() => setHovered(marker.id)}
                        onblur={() => setHovered(null)}
                        onclick={() => setHovered(hovered === marker.id ? null : marker.id)}
                    >
                        <span class="scene__marker-dot" aria-hidden="true"></span>
                        <span class="scene__marker-label">
                            <span class="scene__marker-num">{marker.num}</span>
                            {marker.label}
                        </span>
                    </button>
                {/if}
            {/each}
        </div>

        <p class="scene__hint">Drag to orbit · scroll to draw near</p>
    {/if}
</div>

<style>
    .scene {
        position: relative;
        width: 100%;
        height: clamp(28rem, 70vh, 46rem);
        overflow: hidden;
        border: 1px solid var(--doc-line);
        border-radius: 3px;
        background: #05070c;
    }
    .scene__canvas { position: absolute; inset: 0; }
    .scene__canvas :global(canvas) { display: block; width: 100%; height: 100%; touch-action: none; }

    .scene__loading,
    .scene__fallback {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        text-align: center;
        padding: 2rem;
        color: rgba(241, 235, 224, 0.7);
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        background: #05070c;
    }
    .scene__spinner {
        width: 2.2rem;
        height: 2.2rem;
        border: 2px solid rgba(241, 235, 224, 0.16);
        border-top-color: var(--doc-ember);
        border-radius: 999px;
        animation: sceneSpin 0.9s linear infinite;
    }
    @keyframes sceneSpin { to { transform: rotate(360deg); } }
    .scene__fallback-title {
        font-family: 'Newsreader', Georgia, serif;
        font-size: 1.4rem;
        letter-spacing: normal;
        text-transform: none;
        color: #f1ebe0;
        margin: 0;
    }
    .scene__fallback-note {
        letter-spacing: 0.1em;
        text-transform: none;
        max-width: 28rem;
        line-height: 1.7;
        margin: 0;
    }

    /* Hotspots */
    .scene__markers { position: absolute; inset: 0; pointer-events: none; }
    .scene__marker {
        position: absolute;
        transform: translate(-50%, -50%);
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        pointer-events: auto;
        background: none;
        border: none;
        padding: 0.35rem;
        cursor: pointer;
        color: rgba(241, 235, 224, 0.82);
    }
    .scene__marker-dot {
        width: 0.7rem;
        height: 0.7rem;
        border-radius: 999px;
        border: 1px solid rgba(241, 235, 224, 0.7);
        background: rgba(11, 11, 13, 0.5);
        flex: none;
        transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
    }
    .scene__marker-label {
        display: inline-flex;
        align-items: baseline;
        gap: 0.5rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        white-space: nowrap;
        background: rgba(5, 7, 12, 0.68);
        border: 1px solid rgba(241, 235, 224, 0.16);
        border-radius: 2px;
        padding: 0.4rem 0.6rem;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        opacity: 0.9;
        transition: opacity 0.3s ease, border-color 0.3s ease, color 0.3s ease;
    }
    .scene__marker-num { color: var(--doc-ember); }
    .scene__marker:hover .scene__marker-dot,
    .scene__marker.is-active .scene__marker-dot {
        background: var(--doc-ember);
        border-color: var(--doc-ember);
        transform: scale(1.25);
    }
    .scene__marker:hover .scene__marker-label,
    .scene__marker.is-active .scene__marker-label {
        opacity: 1;
        border-color: var(--doc-ember);
        color: #ffffff;
    }

    .scene__hint {
        position: absolute;
        left: 50%;
        bottom: 0.9rem;
        transform: translateX(-50%);
        margin: 0;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: rgba(241, 235, 224, 0.45);
        pointer-events: none;
    }

    @media (prefers-reduced-motion: reduce) {
        .scene__spinner { animation: none; }
        .scene__marker-dot, .scene__marker-label { transition: none; }
    }
</style>
