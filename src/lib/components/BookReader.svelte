<script>
    import LinkedText from '$lib/components/LinkedText.svelte';
    import { onMount, untrack } from 'svelte';

    // Shows a PDF as a book: two pages side by side with a page that turns
    // across the spine, or one page at a time on a narrow screen. Pages are
    // drawn with pdf.js into images a few at a time around where the reader
    // is, so a long book opens quickly.
    /** @type {{ src: string, title: string, start?: number }} */
    let { src, title, start = 0 } = $props();

    /** @type {any} */
    let pdf = null;
    let total = $state(0);
    let error = $state('');
    /** Page number (1-based) → image URL once drawn. */
    /** @type {Record<number, string>} */
    let images = $state({});
    /** @type {Set<number>} */
    const drawing = new Set();
    let aspect = $state(612 / 396);

    let single = $state(false);
    // Spread mode: spread s shows pages 2s (left) and 2s + 1 (right), so the
    // cover sits alone on the right like a closed book. Single mode: `at` is
    // the page shown.
    let at = $state(0);

    /** The leaf in motion, if any. */
    /** @typedef {{ dir: 1 | -1, front: number, back: number, under: [number, number] }} Turn */
    let turning = $state(/** @type {Turn | null} */ (null));
    /** @type {HTMLElement | undefined} */
    let leafEl = $state();

    const last = $derived(single ? total : Math.floor(total / 2));
    const first = $derived(single ? 1 : 0);
    const shown = $derived(
        turning
            ? turning.under
            : single
              ? /** @type {[number, number]} */ ([0, at])
              : /** @type {[number, number]} */ ([2 * at, 2 * at + 1])
    );
    // Closed at either end, the book slides to sit centred.
    const shift = $derived(
        single || !total ? 0 : at === 0 ? -25 : 2 * at >= total ? 25 : 0
    );
    const label = $derived(
        !total
            ? ''
            : single
              ? `Page ${at} of ${total}`
              : [2 * at, 2 * at + 1]
                    .filter((p) => p >= 1 && p <= total)
                    .join('–') + ` of ${total}`
    );

    /** @param {number} p */
    const real = (p) => p >= 1 && p <= total;

    /** @param {number} p */
    async function draw(p) {
        if (!pdf || !real(p) || images[p] || drawing.has(p)) return;
        drawing.add(p);
        try {
            const page = await pdf.getPage(p);
            const base = page.getViewport({ scale: 1 });
            // Enough pixels for a sharp page on a high-density screen.
            const scale = Math.min(3, (900 / base.width) * Math.min(2, window.devicePixelRatio || 1));
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            await page.render({ canvasContext: ctx, viewport }).promise;
            /** @type {Blob | null} */
            const blob = await new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.88));
            if (blob) images[p] = URL.createObjectURL(blob);
        } finally {
            drawing.delete(p);
        }
    }

    // Keep the pages either side of the reader ready to turn to.
    $effect(() => {
        if (!total) return;
        const centre = single ? at : 2 * at;
        const near = /** @type {number[]} */ ([]);
        for (let d = 0; d <= 6; d++) near.push(centre + d, centre - d);
        untrack(() => near.forEach((p) => draw(p)));
    });

    /** @param {1 | -1} dir */
    async function turn(dir) {
        if (turning || !total) return;
        const to = at + dir;
        if (to < first || to > last) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            at = to;
            return;
        }
        // The leaf is always hinged on the spine on the right half: forward
        // it swings from 0 to -180°, backward from -180° to 0.
        if (single) {
            turning =
                dir === 1
                    ? { dir, front: at, back: 0, under: [0, to] }
                    : { dir, front: to, back: 0, under: [0, at] };
        } else {
            const L = 2 * at;
            turning =
                dir === 1
                    ? { dir, front: L + 1, back: L + 2, under: [L, L + 3] }
                    : { dir, front: L - 1, back: L, under: [L - 2, L + 1] };
        }
        await Promise.resolve();
        await new Promise(requestAnimationFrame);
        const frames = [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }];
        if (dir === -1) frames.reverse();
        try {
            await leafEl?.animate(frames, {
                duration: single ? 550 : 800,
                easing: 'cubic-bezier(0.45, 0.05, 0.25, 1)',
                fill: 'forwards'
            }).finished;
        } catch {
            /* interrupted: land on the page anyway */
        }
        at = to;
        turning = null;
    }

    /** @param {number} to */
    function jump(to) {
        if (turning) return;
        at = Math.max(first, Math.min(last, to));
    }

    /** @param {KeyboardEvent} e */
    function onkey(e) {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === 'ArrowRight' || e.key === 'PageDown') turn(1);
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') turn(-1);
        else if (e.key === 'Home') jump(first);
        else if (e.key === 'End') jump(last);
        else return;
        e.preventDefault();
    }

    let touchX = 0;
    /** @param {TouchEvent} e */
    const ontouchstart = (e) => (touchX = e.touches[0].clientX);
    /** @param {TouchEvent} e */
    function ontouchend(e) {
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
    }

    onMount(() => {
        const narrow = window.matchMedia('(max-width: 760px)');
        /** @param {boolean} isSingle */
        const setMode = (isSingle) => {
            // Keep the reader on the same page when the layout changes.
            const page = single ? at : Math.max(1, 2 * at);
            single = isSingle;
            at = single ? Math.max(1, page) : Math.floor(page / 2);
        };
        setMode(narrow.matches);
        /** @param {MediaQueryListEvent} e */
        const onchange = (e) => setMode(e.matches);
        narrow.addEventListener('change', onchange);

        let cancelled = false;
        /** @type {any} */
        let task = null;
        (async () => {
            try {
                const lib = await import('pdfjs-dist');
                const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
                lib.GlobalWorkerOptions.workerSrc = worker.default;
                task = lib.getDocument({ url: src });
                const doc = await task.promise;
                if (cancelled) return;
                pdf = doc;
                const view = (await doc.getPage(1)).getViewport({ scale: 1 });
                aspect = view.height / view.width;
                total = doc.numPages;
                // Open at a chapter when a study page sent the reader here.
                if (start > 1) {
                    const page = Math.min(start, total);
                    at = single ? page : Math.floor(page / 2);
                }
            } catch (e) {
                console.error(e);
                error = 'The book could not be opened.';
            }
        })();

        return () => {
            cancelled = true;
            narrow.removeEventListener('change', onchange);
            task?.destroy();
            Object.values(images).forEach((url) => URL.revokeObjectURL(url));
        };
    });
</script>

<svelte:window onkeydown={onkey} />

{#snippet face(/** @type {number} */ p, /** @type {string} */ side)}
    <div class="book__page book__page--{side}" class:book__page--blank={!real(p)}>
        {#if real(p)}
            {#if images[p]}
                <img src={images[p]} alt="{title}, page {p}" draggable="false" />
            {:else}
                <span class="book__loading" aria-hidden="true"></span>
            {/if}
        {/if}
    </div>
{/snippet}

<div class="book" class:book--single={single} style="--aspect: {aspect}">
    {#if error}
        <p class="book__status"><LinkedText text={error} /> <a href={src}>Open the PDF instead.</a></p>
    {:else if !total}
        <p class="book__status">Opening the book…</p>
    {:else}
        <div
            class="book__stage"
            role="region"
            aria-label="{title}, {label}"
            {ontouchstart}
            {ontouchend}
        >
            <div class="book__spread" style="transform: translateX({shift}%)">
                {#if !single}
                    <button
                        class="book__half book__half--left"
                        onclick={() => turn(-1)}
                        disabled={at <= first}
                        aria-label="Previous pages"
                    >
                        {#if real(shown[0])}{@render face(shown[0], 'left')}{/if}
                    </button>
                {/if}
                <button
                    class="book__half book__half--right"
                    onclick={() => turn(1)}
                    disabled={at >= last}
                    aria-label="Next page"
                >
                    {#if real(shown[1])}{@render face(shown[1], 'right')}{/if}
                </button>

                {#if turning}
                    <div class="book__leaf" bind:this={leafEl} aria-hidden="true">
                        <div class="book__leaf-front">{@render face(turning.front, 'right')}</div>
                        {#if !single}
                            <div class="book__leaf-back">{@render face(turning.back, 'left')}</div>
                        {/if}
                    </div>
                {/if}
            </div>
        </div>

        <div class="book__controls">
            <button class="book__btn" onclick={() => turn(-1)} disabled={at <= first || !!turning}>
                ← Back
            </button>
            <div class="book__where">
                <input
                    type="range"
                    min={first}
                    max={last}
                    value={at}
                    oninput={(e) => jump(+e.currentTarget.value)}
                    aria-label="Go to page"
                />
                <span aria-live="polite"><LinkedText text={label} /></span>
            </div>
            <button class="book__btn" onclick={() => turn(1)} disabled={at >= last || !!turning}>
                Next →
            </button>
        </div>
        <p class="book__hint">Click a page, swipe, or use the arrow keys to turn.</p>
    {/if}
</div>

<style>
    .book {
        --page-w: min(42vw, calc((100svh - 22rem) / var(--aspect)), 30rem);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }
    .book--single { --page-w: min(86vw, calc((100svh - 20rem) / var(--aspect))); }

    .book__status {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-dim);
        padding: 6rem 0;
    }
    .book__status a { color: var(--doc-ember); }

    .book__stage {
        touch-action: pan-y;
        user-select: none;
    }
    .book__spread {
        position: relative;
        display: flex;
        height: calc(var(--page-w) * var(--aspect));
        perspective: 2600px;
        transition: transform 0.7s cubic-bezier(0.45, 0.05, 0.25, 1);
    }
    .book__half {
        all: unset;
        width: var(--page-w);
        height: 100%;
        cursor: pointer;
    }
    .book__half:disabled { cursor: default; }
    .book__half:focus-visible { outline: 2px solid var(--doc-ember); outline-offset: 4px; }

    .book__page {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #fbf7ee;
        box-shadow: 0 24px 40px rgba(0, 0, 0, 0.4);
    }
    .book__page img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        pointer-events: none;
    }
    /* The gutter: a shadow falling into the spine on each side. */
    .book__page::after {
        content: '';
        position: absolute;
        inset: 0;
        pointer-events: none;
    }
    .book__page--left::after {
        background: linear-gradient(to left, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 9%),
            linear-gradient(to right, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0) 3%);
    }
    .book__page--right::after {
        background: linear-gradient(to right, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 9%),
            linear-gradient(to left, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0) 3%);
    }
    .book--single .book__page::after {
        background: linear-gradient(to right, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0) 4%);
    }

    .book__loading {
        position: absolute;
        inset: 0;
        background: linear-gradient(100deg, #fbf7ee 30%, #efe8d8 50%, #fbf7ee 70%);
        background-size: 300% 100%;
        animation: book-shimmer 1.4s linear infinite;
    }
    @keyframes book-shimmer { to { background-position: -150% 0; } }

    /* The turning leaf, hinged on the spine over the right-hand page. */
    .book__leaf {
        position: absolute;
        top: 0;
        right: 0;
        width: var(--page-w);
        height: 100%;
        transform-origin: left center;
        transform-style: preserve-3d;
        pointer-events: none;
    }
    .book__leaf-front,
    .book__leaf-back {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
    }
    .book__leaf-back { transform: rotateY(180deg); }

    .book__controls {
        display: flex;
        align-items: center;
        gap: 1.25rem;
        width: min(100%, calc(var(--page-w) * 2));
    }
    .book--single .book__controls { width: var(--page-w); }
    .book__where {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
    .book__where input { width: 100%; accent-color: var(--doc-ember); }
    .book__btn {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-ink);
        background: none;
        border: 1px solid var(--doc-line);
        padding: 0.7rem 1rem;
        cursor: pointer;
        white-space: nowrap;
        transition: border-color 0.3s ease, color 0.3s ease;
    }
    .book__btn:hover:not(:disabled) { border-color: var(--doc-ember); color: var(--doc-ember-soft); }
    .book__btn:disabled { opacity: 0.35; cursor: default; }
    .book__hint {
        margin: 0;
        font-size: 0.8rem;
        color: var(--doc-dim);
    }

    @media (prefers-reduced-motion: reduce) {
        .book__spread { transition: none; }
    }
</style>
