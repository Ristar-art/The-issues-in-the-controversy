<script>
    import Seo from '$lib/components/Seo.svelte';
    import VisionStudy from '$lib/components/VisionStudy.svelte';
    import { SITE_URL, absolute } from '$lib/seo';
    import { getVisionStudy } from '$lib/data/daniel-chapters.js';

    const study = /** @type {NonNullable<ReturnType<typeof getVisionStudy>>} */ (
        getVisionStudy('ram-goat-and-horn')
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
    title="Daniel 8 — The Ram, the Goat and the Horn"
    description="Daniel 8 read as the religious restoration: sanctuary animals, the horn that takes away the daily, why Antiochus does not fit, and the 2,300 days to a sanctuary restored."
    keywords="daniel 8, ram and he goat, little horn, the daily, tamid, 2300 days, sanctuary restored, antiochus epiphanes, time of the end, year day principle"
    image="/courtroom.jpg"
    type="article"
    {jsonld}
/>

<VisionStudy {study} />
