<script>
    import KingdomArticle from '$lib/components/KingdomArticle.svelte';
    import { KINGDOM_HREF, GOSPEL_HREF, KINGDOM_STUDY } from '$lib/data/the-kingdom.js';
    import { isWritten } from '$lib/data/kingdom-parables.js';

    let { data } = $props();

    // A parable is read in the same article layout as the gospel of the
    // kingdom; the aspect it belongs to stands where that page's answer does.
    const study = $derived({
        ...data.parable,
        eyebrow: `Parable ${data.position.number} of ${data.position.total}`,
        question: `The parable of ${data.parable.name.replace(/^The /, 'the ')}`,
        title: `The Parable of ${data.parable.name.replace(/^The /, 'the ')}`,
        subtitle: data.aspect?.lede ?? '',
        answerLabel: 'The aspect of the kingdom',
        answerShort: data.aspect?.title,
        hero: KINGDOM_STUDY.hero,
        keywords: `parable of ${data.parable.name.toLowerCase().replace(/^the /, 'the ')}, ${data.parable.reference.toLowerCase()}, kingdom of heaven is like, parables of the kingdom`,
        related: [
            { label: 'All the parables of the kingdom', href: `${KINGDOM_HREF}#parables` },
            { label: 'The kingdom of God', href: KINGDOM_HREF },
            { label: 'The gospel of the kingdom', href: GOSPEL_HREF }
        ]
    });

    const walk = $derived({
        back: data.previous
            ? { href: `${KINGDOM_HREF}/${data.previous.slug}`, dir: '← Previous parable', title: data.previous.name }
            : { href: `${KINGDOM_HREF}#parables`, dir: '← Back to the kingdom', title: 'All the parables' },
        next: data.next
            ? { href: `${KINGDOM_HREF}/${data.next.slug}`, dir: 'Next parable →', title: data.next.name }
            : { href: GOSPEL_HREF, dir: 'Onward →', title: 'The gospel of the kingdom' }
    });
</script>

{#key data.parable.slug}
    <KingdomArticle
        {study}
        path={`${KINGDOM_HREF}/${data.parable.slug}`}
        section="The Parables of the Kingdom"
        within={{ href: `${KINGDOM_HREF}#${data.parable.aspect}`, label: data.aspect?.title ?? 'The kingdom of God' }}
        {walk}
        picture={false}
        pending={isWritten(data.parable) ? '' : 'The full study of this parable is still being written.'}
    />
{/key}
