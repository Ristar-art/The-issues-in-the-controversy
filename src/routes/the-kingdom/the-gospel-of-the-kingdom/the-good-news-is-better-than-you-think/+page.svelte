<script>
    import Seo from '$lib/components/Seo.svelte';
    import BookReader from '$lib/components/BookReader.svelte';
    import { GOOD_NEWS_BOOK, GOSPEL_HREF } from '$lib/data/the-kingdom.js';

    const book = GOOD_NEWS_BOOK;
</script>

<Seo
    title={book.title}
    description="{book.title}, by {book.author}: the gospel of the kingdom set out at length. Read it here as a book."
    keywords="the good news is better than you think, david clayton, gospel of the kingdom, christ in you"
    type="book"
/>

<div class="doc-bk">
    <header class="doc-bk__head">
        <nav class="doc-bk__crumbs" aria-label="Breadcrumb">
            <a href="/the-kingdom">The Kingdom</a>
            <span aria-hidden="true">·</span>
            <a href={GOSPEL_HREF}>The gospel of the kingdom</a>
        </nav>
        <h1 class="doc-bk__title">{book.title}</h1>
        <p class="doc-bk__by">by {book.author}</p>
    </header>

    <BookReader src={book.pdf} title={book.title} />

    <p class="doc-bk__foot">
        <a href={GOSPEL_HREF}>← Back to the gospel of the kingdom</a>
        <span aria-hidden="true">·</span>
        <a href={book.pdf} download>Download the PDF</a>
    </p>
</div>

<style>
    .doc-bk {
        --nav-h: 5.2rem;
        --doc-bg: #2a1670;
        min-height: 100vh;
        background: radial-gradient(ellipse at 50% 40%, #35208a, var(--doc-bg) 65%);
        color: var(--doc-ink);
        font-family: 'Public Sans', sans-serif;
        padding: calc(var(--nav-h) + 1.25rem) clamp(1rem, 4vw, 3rem) 3rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }
    :global(:root[data-doc-theme='light']) .doc-bk {
        --doc-bg: #f3cf7a;
        background: radial-gradient(ellipse at 50% 40%, #f7dc96, var(--doc-bg) 65%);
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-dim: #4a3a1c;
        --doc-ember: #7a3410;
        --doc-ember-soft: #6a2c0c;
        --doc-line: rgba(31, 22, 8, 0.3);
        --doc-line-soft: rgba(31, 22, 8, 0.18);
    }
    .doc-bk__head { text-align: center; }
    .doc-bk__crumbs {
        display: flex;
        justify-content: center;
        gap: 0.6rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-muted);
        margin-bottom: 0.75rem;
    }
    .doc-bk a { color: inherit; text-decoration: none; transition: color 0.3s ease; }
    .doc-bk a:hover { color: var(--doc-ember-soft); }
    .doc-bk__title {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        font-size: clamp(1.8rem, 4.5vw, 3rem);
        line-height: 1.15;
        color: var(--doc-ink);
        margin: 0 0 0.5rem;
    }
    .doc-bk__by {
        font-family: 'Newsreader', Georgia, serif;
        font-style: italic;
        font-size: 1.1rem;
        color: var(--doc-muted);
        margin: 0;
    }
    .doc-bk__foot {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
        justify-content: center;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin: 0;
    }
</style>
