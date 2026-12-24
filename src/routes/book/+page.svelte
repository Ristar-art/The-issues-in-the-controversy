<script>
    import { page } from '$app/stores';
    import Seo from '$lib/components/Seo.svelte';
    import BookPage from '$lib/components/BookPage.svelte';
    import { BOOK } from '$lib/data/book.js';

    const start = $derived(Number($page.url.searchParams.get('page')) || 0);
</script>

<Seo
    title={BOOK.title}
    description="{BOOK.title}, by {BOOK.author}: an illustrated study of Daniel and Revelation in seventeen chapters. Read it here as a book."
    keywords="daniel and revelation, the kingdom lost and restored, david clayton, illustrated bible prophecy study"
    type="book"
/>

<BookPage
    book={BOOK}
    {start}
    back={{ href: '/the-bigger-picture', label: 'Back to the bigger picture' }}
    crumbs={[{ href: '/', label: 'Home' }, { href: '/the-bigger-picture', label: 'The Bigger Picture' }]}
/>
