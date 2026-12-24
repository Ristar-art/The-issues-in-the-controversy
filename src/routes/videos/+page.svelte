<script>
    import Seo from '$lib/components/Seo.svelte';
    import VideoGrid from '$lib/components/VideoGrid.svelte';
    import { onMount } from 'svelte';
    import { getVideoId, getThumbnailUrl, episodeLabel } from '$lib/data/videos.js';

    let { data } = $props();

    // Pulled from the YouTube playlist server-side; see $lib/server/youtube.js.
    const videos = $derived(data.videos ?? []);
    // Episode 01 headlines the page; the rest fill the grid below it.
    const featureVideo = $derived(videos[0] ?? null);
    const featureId = $derived(featureVideo ? getVideoId(featureVideo.embedUrl) : null);
    const restVideos = $derived(videos.slice(1));

    let heroMuted = $state(true);
    let heroReady = $state(false);
    let stageEl = $state(null);
    let player = null;

    /**
     * Autoplay is only permitted while muted, so the hero starts silent and
     * stays that way until this runs off a real click — which also satisfies
     * the gesture requirement browsers put on unmuting.
     */
    function toggleSound() {
        if (!player) return;
        if (heroMuted) {
            player.unMute();
            player.setVolume(70);
            heroMuted = false;
        } else {
            player.mute();
            heroMuted = true;
        }
    }

    onMount(() => {
        let cancelled = false;
        // Autoplaying footage is motion; leave it paused if that's unwanted.
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function createPlayer() {
            if (cancelled || !stageEl || !featureId) return;
            // The API swaps this node for an iframe, so it's created outside
            // Svelte's control — Svelte must not be tracking a node that
            // disappears from under it.
            const target = document.createElement('div');
            stageEl.appendChild(target);

            player = new window.YT.Player(target, {
                videoId: featureId,
                playerVars: {
                    autoplay: reduceMotion ? 0 : 1,
                    mute: 1,
                    controls: 0,
                    loop: 1,
                    playlist: featureId,
                    modestbranding: 1,
                    playsinline: 1,
                    rel: 0,
                    iv_load_policy: 3
                },
                events: {
                    onReady: (e) => {
                        e.target.mute();
                        if (!reduceMotion) e.target.playVideo();
                        heroReady = true;
                    }
                }
            });
        }

        if (window.YT?.Player) {
            createPlayer();
        } else {
            // The API invokes this global exactly once when it finishes loading.
            const previous = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => {
                previous?.();
                createPlayer();
            };
            if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
                const script = document.createElement('script');
                script.src = 'https://www.youtube.com/iframe_api';
                document.head.appendChild(script);
            }
        }

        return () => {
            cancelled = true;
            player?.destroy?.();
            player = null;
        };
    });

</script>

<Seo
    title="Videos"
    description="The full documentary series — an immersive walkthrough of the prophecies of Daniel and Revelation, episode by episode."
    keywords="the endgame of heaven, prophecy documentary, daniel and revelation video series, bible prophecy episodes"
/>


<div class="doc-vid">
    <main>
        <!-- ======================================================== -->
        <!-- HERO — Episode 01 plays muted behind the title             -->
        <!-- ======================================================== -->
        <section class="doc-vid__hero">
            <!-- The poster sits underneath so there's no black gap while the
                 player boots, and it stands in entirely if YouTube is blocked. -->
            <div
                class="doc-vid__stage"
                class:is-ready={heroReady}
                bind:this={stageEl}
                style={featureId ? `background-image: url(${getThumbnailUrl(featureId)})` : undefined}
            ></div>
            <div class="doc-vid__heroscrim" aria-hidden="true"></div>

            <div class="doc-vid__herocontent">
                <!-- The footage carries the hero, so the page's heading is kept
                     for document structure and assistive tech only. -->
                <h1 class="doc-vid__srtitle">Videos</h1>

                <div class="doc-vid__herobar">
                    <button
                        type="button"
                        class="doc-vid__sound"
                        onclick={toggleSound}
                        disabled={!heroReady}
                        aria-pressed={!heroMuted}
                    >
                        {#if heroMuted}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 5L6 9H2v6h4l5 4V5z" />
                                <path stroke-linecap="round" stroke-width="1.8" d="M22 9l-6 6M16 9l6 6" />
                            </svg>
                            Sound off
                        {:else}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 5L6 9H2v6h4l5 4V5z" />
                                <path stroke-linecap="round" stroke-width="1.8" d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
                            </svg>
                            Sound on
                        {/if}
                    </button>
                    {#if featureVideo}
                        <span class="doc-tc doc-vid__nowplaying">
                            {episodeLabel(featureVideo)} · {featureVideo.title}
                        </span>
                    {/if}
                </div>
            </div>

            <div class="doc-vid__cue" aria-hidden="true">
                <span>Scroll</span>
                <span class="doc-vid__cueline"></span>
            </div>
        </section>

        <!-- ======================================================== -->
        <!-- EPISODE GRID                                               -->
        <!-- ======================================================== -->
        <section class="doc-vid__body">
            <header class="doc-vid__sectionhead">
                <h2 class="doc-vid__sectiontitle">The Rest of the Series</h2>
                <span class="doc-tc">
                    Series 01 · {videos.length} {videos.length === 1 ? 'Episode' : 'Episodes'}
                </span>
            </header>

            <!-- Don't leave two soundtracks competing with the hero. -->
            <VideoGrid
                videos={restVideos}
                onopen={() => player?.pauseVideo?.()}
                onclose={() => player?.playVideo?.()}
            />

            <div class="doc-vid__foot">
                <a href="/topics" class="doc-btn doc-btn--ghost">Browse Written Studies</a>
                <a href="/" class="doc-vid__home">Return Home</a>
            </div>
        </section>
    </main>

</div>

<style>
    /* Follows the documentary theme used by the landing and topics pages.
       Those pages scope their own doc-* classes, so the shared pieces are
       restated here rather than imported. */
    .doc-vid {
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
        /* No top padding: the video hero runs up under the fixed header, which
           stays see-through over it (see HERO_ROUTES in Navigation.svelte). */
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
    }
    .doc-vid :where(h1, h2) {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        color: var(--doc-ink);
        letter-spacing: -0.018em;
        line-height: 1.02;
        margin: 0;
    }

    /* Light theme: the landing gold, with near-black text so body copy keeps
     its contrast. */
    :global(:root[data-doc-theme='light']) .doc-vid {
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
    .doc-vid :where(h1, h2) {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        line-height: 1.18;
    }


    /* ---------- Hero ---------- */
    /* One height drives both the section and the player. At normal window
       shapes it resolves to the video's own 16:9, so nothing is cropped; the
       viewport and mobile bounds only take over at the extremes. */
    .doc-vid__hero {
        /* The hero now starts at the top of the screen, behind the header, so
           it can take the full viewport height rather than what's below the bar. */
        --hero-h: max(32rem, min(calc(100vw * 9 / 16), 100svh));
        /* The hero sits on dark footage — pin the palette to the dark context
           so the overlay text stays legible in both themes, matching how the
           landing hero handles the same problem. */
        --doc-bg: #0b0b0d;
        --doc-ink: #f1ebe0;
        --doc-muted: #cfc7ba;
        --doc-dim: #9a9384;
        --doc-ember: #d97a43;
        --doc-ember-soft: #e7b083;
        --doc-line: rgba(241, 235, 224, 0.18);
        position: relative;
        height: var(--hero-h);
        display: flex;
        align-items: flex-end;
        overflow: hidden;
    }
    .doc-vid__stage {
        position: absolute;
        inset: 0;
        background-color: #000;
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
    }
    /* The iframe is injected by the YouTube API, so it sits outside Svelte's
       style scoping. Sizing it from the same --hero-h keeps it exactly 16:9
       while still covering the box in both directions. */
    .doc-vid__stage :global(iframe) {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: max(100vw, calc(var(--hero-h) * 16 / 9));
        height: max(calc(100vw * 9 / 16), var(--hero-h));
        border: 0;
        /* Our own control handles sound; don't let the embed swallow clicks. */
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.8s ease;
    }
    .doc-vid__stage.is-ready :global(iframe) { opacity: 1; }

    .doc-vid__heroscrim {
        position: absolute;
        inset: 0;
        background:
            linear-gradient(to top, var(--doc-bg) 2%, rgba(11, 11, 13, 0.12) 45%, rgba(11, 11, 13, 0.22) 100%),
            radial-gradient(110% 90% at 12% 72%, rgba(11, 11, 13, 0.62), transparent 58%);
    }
    .doc-vid__herocontent {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 64rem;
        padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 6vw, 7rem);
    }

    .doc-vid__herobar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1.25rem;
    }
    .doc-vid__sound {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        font-weight: 500;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-ink);
        background: rgba(11, 11, 13, 0.55);
        border: 1px solid var(--doc-line);
        border-radius: 999px;
        padding: 0.7rem 1.25rem;
        cursor: pointer;
        backdrop-filter: blur(6px);
        transition: border-color 0.3s ease, color 0.3s ease, background 0.3s ease;
    }
    .doc-vid__sound svg { width: 1rem; height: 1rem; }
    .doc-vid__sound:hover:not(:disabled) {
        border-color: var(--doc-ember);
        color: var(--doc-ember-soft);
    }
    .doc-vid__sound[aria-pressed='true'] {
        border-color: var(--doc-ember);
        color: var(--doc-ember);
    }
    .doc-vid__sound:disabled { opacity: 0.45; cursor: default; }
    .doc-vid__nowplaying { color: var(--doc-muted); }

    /* Scroll cue — matches the one on the landing hero. */
    .doc-vid__cue {
        position: absolute;
        bottom: clamp(40px, 9vh, 90px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 3;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6rem;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: var(--doc-muted);
        pointer-events: none;
    }
    .doc-vid__cueline {
        width: 1px;
        height: 46px;
        background: linear-gradient(to bottom, var(--doc-ember), transparent);
        animation: docVidPulse 2.2s ease-in-out infinite;
    }
    @keyframes docVidPulse {
        0%, 100% { opacity: 0.35; }
        50% { opacity: 1; }
    }
    /* Below this the control bar spans the full width and would collide. */
    @media (max-width: 640px) {
        .doc-vid__cue { display: none; }
    }

    /* ---------- Section head ---------- */
    .doc-vid__sectionhead {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
        padding: clamp(3rem, 7vw, 5rem) 0 clamp(1.75rem, 3vw, 2.5rem);
    }
    .doc-vid__sectiontitle { font-size: clamp(1.75rem, 4vw, 2.75rem); }
    /* Kept in the accessibility tree, taken out of the visual layout. */
    .doc-vid__srtitle {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
        border: 0;
    }
    .doc-tc {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
    /* ---------- Grid ---------- */
    .doc-vid__body { padding: 0 clamp(1.5rem, 6vw, 7rem) clamp(4rem, 9vw, 8rem); }
    /* ---------- Footer actions ---------- */
    .doc-vid__foot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1.5rem;
        margin-top: clamp(3rem, 6vw, 5rem);
        padding-top: 2rem;
        border-top: 1px solid var(--doc-line);
    }
    .doc-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        font-weight: 500;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        text-decoration: none;
        padding: 1rem 1.6rem;
        border-radius: 2px;
        transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }
    .doc-btn--ghost { color: var(--doc-ink); border: 1px solid var(--doc-line); }
    .doc-btn--ghost:hover { border-color: var(--doc-ember); color: var(--doc-ember-soft); }
    .doc-vid__home {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-muted);
        text-decoration: none;
        transition: color 0.3s ease;
    }
    .doc-vid__home:hover { color: var(--doc-ember-soft); }

    @media (prefers-reduced-motion: reduce) {
        .doc-vid__cueline { animation: none; opacity: 0.7; }
    }
</style>
