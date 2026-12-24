<script>
    import Seo from '$lib/components/Seo.svelte';
    import VisionStudy from '$lib/components/VisionStudy.svelte';
    import { SITE_URL, absolute } from '$lib/seo';
    import { getVisionStudy } from '$lib/data/daniel-chapters.js';

    const study = /** @type {NonNullable<ReturnType<typeof getVisionStudy>>} */ (
        getVisionStudy('the-great-image')
    );

    // A vision sits one level down from the Daniel overview, so the breadcrumb
    // states the whole path rather than only the page.
    const jsonld = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: `${study.chapter} — ${study.title} ${study.titleEm}`,
                description: study.intro,
                articleSection: 'The Visions of Daniel',
                isPartOf: { '@type': 'WebPage', '@id': absolute('/the-bigger-picture/daniel') },
                publisher: { '@id': `${SITE_URL}/#organization` }
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
                    { '@type': 'ListItem', position: 2, name: 'The Bigger Picture', item: absolute('/the-bigger-picture') },
                    { '@type': 'ListItem', position: 3, name: 'Daniel', item: absolute('/the-bigger-picture/daniel') },
                    { '@type': 'ListItem', position: 4, name: study.title, item: absolute(study.href) }
                ]
            }
        ]
    };
</script>

<Seo
    title="Daniel 2 — The Great Image and the Stone"
    description="Daniel 2 read as the geographic restoration: gold to iron and clay, Rome divided rather than overthrown, and a stone cut out of a mountain without hands."
    keywords="daniel 2, great image, nebuchadnezzar dream, head of gold, feet of iron and clay, stone cut without hands, divided rome, kingdom of glory"
    image="/courtroom.jpg"
    type="article"
    {jsonld}
/>

<VisionStudy {study} />
