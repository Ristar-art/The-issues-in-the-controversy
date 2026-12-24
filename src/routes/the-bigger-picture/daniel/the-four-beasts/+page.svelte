<script>
    import Seo from '$lib/components/Seo.svelte';
    import VisionStudy from '$lib/components/VisionStudy.svelte';
    import { SITE_URL, absolute } from '$lib/seo';
    import { getVisionStudy } from '$lib/data/daniel-chapters.js';

    const study = /** @type {NonNullable<ReturnType<typeof getVisionStudy>>} */ (
        getVisionStudy('the-four-beasts')
    );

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
    title="Daniel 7 — The Four Beasts and the Court"
    description="Daniel 7 read as the political restoration: four beasts out of a troubled sea, the little horn, and a court that sits before the second advent and returns two verdicts."
    keywords="daniel 7, four beasts, little horn, papacy, ancient of days, pre-advent judgment, son of man, judgment of the two kingdoms, ten horns"
    image="/courtroom.jpg"
    type="article"
    {jsonld}
/>

<VisionStudy {study} />
