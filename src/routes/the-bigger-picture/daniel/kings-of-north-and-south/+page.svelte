<script>
    import Seo from '$lib/components/Seo.svelte';
    import VisionStudy from '$lib/components/VisionStudy.svelte';
    import { SITE_URL, absolute } from '$lib/seo';
    import { getVisionStudy } from '$lib/data/daniel-chapters.js';

    const study = /** @type {NonNullable<ReturnType<typeof getVisionStudy>>} */ (
        getVisionStudy('kings-of-north-and-south')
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
    title="Daniel 11–12 — The Kings of the North and the South"
    description="Daniel 11 and 12 read as the demographic restoration: literal kings, the king who honours the God of forces, the 1260, 1290 and 1335 days, and a people delivered."
    keywords="daniel 11, daniel 12, king of the north, king of the south, god of forces, michael stands up, 1290 days, 1335 days, time of the end, close of probation"
    image="/courtroom.jpg"
    type="article"
    {jsonld}
/>

<VisionStudy {study} />
