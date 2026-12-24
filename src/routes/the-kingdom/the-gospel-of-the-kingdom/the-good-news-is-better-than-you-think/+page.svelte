<script>
    import Seo from '$lib/components/Seo.svelte';
    import BookPage from '$lib/components/BookPage.svelte';
    import VideoGrid from '$lib/components/VideoGrid.svelte';
    import { GOOD_NEWS_BOOK, GOOD_NEWS_PLAYLIST_ID, GOSPEL_HREF } from '$lib/data/the-kingdom.js';

    let { data } = $props();
    const videos = $derived(data.videos ?? []);

    const book = GOOD_NEWS_BOOK;
    const playlistUrl = `https://www.youtube.com/playlist?list=${GOOD_NEWS_PLAYLIST_ID}`;
</script>

<Seo
    title={book.title}
    description="{book.title}, by {book.author}: the gospel of the kingdom set out at length. Read it here as a book."
    keywords="the good news is better than you think, david clayton, gospel of the kingdom, christ in you"
    type="book"
/>

<BookPage
    {book}
    back={{ href: GOSPEL_HREF, label: 'Back to the gospel of the kingdom' }}
    crumbs={[
        { href: '/the-kingdom', label: 'The Kingdom' },
        { href: GOSPEL_HREF, label: 'The gospel of the kingdom' }
    ]}
>
    <section class="doc-bk__videos" id="videos">
        <header class="doc-bk__vhead">
            <h2 class="doc-bk__title doc-bk__vtitle">Watch the series</h2>
            <a class="doc-bk__vlink" href={playlistUrl} target="_blank" rel="noopener">
                {videos.length ? `${videos.length} parts · ` : ''}Watch on YouTube ↗
            </a>
        </header>
        <VideoGrid {videos} label={(video) => `Part ${video.episode}`} />
    </section>
</BookPage>

<style>
    .doc-bk__videos {
        width: 100%;
        max-width: 80rem;
        margin-top: clamp(2rem, 5vw, 4rem);
        padding-top: clamp(2rem, 5vw, 4rem);
        border-top: 1px solid var(--doc-line);
    }
    .doc-bk__videos h2 {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-weight: 400;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--doc-ink);
    }
    .doc-bk__videos a { color: inherit; text-decoration: none; }
    .doc-bk__videos a:hover { color: var(--doc-ember-soft); }
    .doc-bk__vhead {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
    }
    .doc-bk__vtitle { font-size: clamp(1.75rem, 4vw, 2.75rem); margin: 0; }
    .doc-bk__vlink {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-muted);
    }
</style>
