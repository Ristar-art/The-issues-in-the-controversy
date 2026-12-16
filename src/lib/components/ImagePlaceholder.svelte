<script>
    /**
     * A reserved space for an illustration that has not been made yet. It says
     * what the picture should show, so the gap reads as intended rather than
     * broken. Swap it for an <img> once the plate exists.
     */
    let {
        /** What the image should show. */
        brief = '',
        /** The file name it is expected under, in /static. */
        file = '',
        /** Shape of the space, as a CSS aspect-ratio. */
        ratio = '4 / 3'
    } = $props();
</script>

<figure class="img-slot" style:aspect-ratio={ratio}>
    <figcaption>
        <span class="img-slot__k">Illustration to come</span>
        <span class="img-slot__brief">{brief}</span>
        {#if file}<span class="img-slot__file">{file}</span>{/if}
    </figcaption>
</figure>

<style>
    .img-slot {
        margin: 0;
        width: 100%;
        display: grid;
        place-items: center;
        padding: clamp(1.25rem, 3vw, 2rem);
        border: 1px dashed var(--doc-line);
        border-radius: 2px;
        background: repeating-linear-gradient(
            -45deg,
            transparent 0 14px,
            var(--doc-line-soft, rgba(255, 255, 255, 0.06)) 14px 15px
        );
    }
    figcaption {
        display: grid;
        gap: 0.75rem;
        max-width: 26rem;
        text-align: center;
    }
    .img-slot__k,
    .img-slot__file {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-ember);
    }
    .img-slot__file { color: var(--doc-dim); letter-spacing: 0.12em; text-transform: none; }
    .img-slot__brief {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: 1rem;
        line-height: 1.55;
        color: var(--doc-muted);
    }
</style>
