import { adminDb } from '$lib/firebase/admin';
import { getPlaylistVideos, getPlaylistVideosIfReady } from '$lib/server/youtube.js';

/**
 * Search-bar copy from the CMS. Never rejects: the bar has built-in defaults,
 * so a failed read just means it keeps them.
 */
async function loadSearchBar() {
    try {
        const doc = await adminDb.collection('landing').doc('config').get();
        const searchBar = doc.exists ? doc.data()?.searchBar : null;
        // Round-trip through JSON so Firestore types (Timestamps and the
        // like) can't trip SvelteKit's serializer.
        return searchBar ? JSON.parse(JSON.stringify(searchBar)) : null;
    } catch (err) {
        console.error('Failed to load landing data:', err);
        return null;
    }
}

/**
 * Nothing here is awaited. The page is almost entirely static, so it must
 * not wait on Firestore or YouTube before it can render: both are returned
 * as promises, which SvelteKit streams to the browser as they resolve while
 * the page shows a loader in their place.
 *
 * (There used to be a +page.js that fetched /api/landing after this load
 * finished - two round trips in series on every navigation to the home page,
 * which is what made it slower than every other route.)
 */
export function load({ fetch, setHeaders }) {
    const searchBar = loadSearchBar();

    // Usual case: the playlist is already in memory, so send it inline (no
    // loader flash) and let the CDN cache the response as before.
    const ready = getPlaylistVideosIfReady();
    if (ready) {
        if (ready.source === 'cache') {
            setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=1800' });
        }
        return { videos: ready.videos, searchBar };
    }

    // Cold cache: stream the playlist. Headers are already sent by the time
    // it resolves, so this response goes uncached; the next request finds the
    // cache warm and takes the branch above.
    return {
        videos: getPlaylistVideos(fetch).then((result) => result.videos),
        searchBar
    };
}
