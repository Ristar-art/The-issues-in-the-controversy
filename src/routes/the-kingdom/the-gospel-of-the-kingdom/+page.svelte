<script>
    import KingdomArticle from '$lib/components/KingdomArticle.svelte';
    import { GOSPEL_OF_THE_KINGDOM, GOSPEL_HREF, KINGDOM_HREF, GOOD_NEWS_BOOK } from '$lib/data/the-kingdom.js';
    import { PARABLES } from '$lib/data/kingdom-parables.js';
</script>

<KingdomArticle
    study={GOSPEL_OF_THE_KINGDOM}
    path={GOSPEL_HREF}
    book={GOOD_NEWS_BOOK}
    walk={{
        back: { href: KINGDOM_HREF, dir: '← Back to the kingdom', title: 'What the kingdom is, and when it came' },
        next: {
            href: `${KINGDOM_HREF}/${PARABLES[0].slug}`,
            dir: 'The parables →',
            title: PARABLES[0].name
        }
    }}
/>
