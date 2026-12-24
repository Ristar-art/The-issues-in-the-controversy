import { getGoodNewsVideos } from '$lib/server/youtube.js';

export async function load({ fetch, setHeaders }) {
    const { videos, source } = await getGoodNewsVideos(fetch);

    // Same CDN caching as the videos page; skipped when YouTube can't be read.
    if (source === 'youtube' || source === 'cache') {
        setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=1800' });
    }

    return { videos };
}
