import { env } from '$env/dynamic/private';
import { GOOD_NEWS_PLAYLIST_ID } from '$lib/data/the-kingdom.js';
import { videos as fallbackVideos, cleanTitle, parseEpisode } from '$lib/data/videos.js';

/**
 * Reads the site's playlists from the YouTube Data API so publishing a new
 * episode on YouTube is enough to make it appear on the site — no redeploy.
 *
 * Every failure path degrades instead of throwing: a stale cache if we have
 * one, otherwise the playlist's fallback list. A missing API key
 * is treated as one of those failure paths, so the site keeps working before
 * the key is configured.
 */

const DEFAULT_PLAYLIST_ID = 'PLlIZlP9SdkUjz89y4GI1xRxyK77pA5ubQ';
const ENDPOINT = 'https://www.googleapis.com/youtube/v3/playlistItems';
const CACHE_TTL_MS = 30 * 60 * 1000;
// 50 items per page — enough for 500 episodes, and it stops a bad
// nextPageToken from looping forever.
const MAX_PAGES = 10;

/** Fresh results per playlist id. @type {Map<string, { at: number, videos: any[] }>} */
const caches = new Map();

/** Private and deleted entries stay in the playlist but can't be embedded. */
function isPlayable(item) {
    const title = item?.snippet?.title;
    const videoId = item?.contentDetails?.videoId;
    if (!videoId || !title) return false;
    if (title === 'Private video' || title === 'Deleted video') return false;
    return Boolean(item.snippet.thumbnails && Object.keys(item.snippet.thumbnails).length);
}

function toVideo(item) {
    const raw = item.snippet.title;
    return {
        title: cleanTitle(raw),
        embedUrl: `https://www.youtube.com/embed/${item.contentDetails.videoId}`,
        episode: parseEpisode(raw)
    };
}

/**
 * David Clayton's readings are titled "The Two Adams. The Good News Is Better
 * Than You Think Part 3"; keep the chapter name and the number. The last one
 * says "Final Part" instead of a number, so it falls back to its position.
 */
function toGoodNewsVideo(item, index) {
    const raw = item.snippet.title;
    const part = raw.match(/Part\s+(\d+)/i);
    return {
        title: raw.replace(/\.?\s*The Good News Is Better Than You Think.*$/i, '').trim() || raw,
        embedUrl: `https://www.youtube.com/embed/${item.contentDetails.videoId}`,
        episode: part ? Number(part[1]) : index + 1
    };
}

/**
 * The main series. Its playlist is arranged newest-first, so the last item
 * added leads. The site reads as a series, so flip it: trailer, then Episode
 * 01 up.
 */
const mainSeries = () => ({
    playlistId: env.YOUTUBE_PLAYLIST_ID || DEFAULT_PLAYLIST_ID,
    fallback: fallbackVideos,
    arrange: (items) => items.map(toVideo).reverse()
});

/** The book, read part by part. This playlist already runs first to last. */
const goodNews = () => ({
    playlistId: GOOD_NEWS_PLAYLIST_ID,
    fallback: [],
    arrange: (items) => items.map(toGoodNewsVideo)
});

/** @param {string} playlistId */
function freshCache(playlistId) {
    const cache = caches.get(playlistId);
    return cache && Date.now() - cache.at < CACHE_TTL_MS ? cache.videos : null;
}

/**
 * The playlist, if it can be answered without a network call: the bundled
 * list when no API key is configured, or the in-memory cache while fresh.
 * Returns null when getPlaylistVideos() would have to go to YouTube, so a
 * caller can render straight away in the common case and only stream (and
 * show a loader) when there is a real wait.
 *
 * @returns {{ videos: Array<{title: string, embedUrl: string}>, source: string } | null}
 */
export function getPlaylistVideosIfReady() {
    if (!env.YOUTUBE_API_KEY) return { videos: fallbackVideos, source: 'fallback' };
    const cached = freshCache(mainSeries().playlistId);
    return cached ? { videos: cached, source: 'cache' } : null;
}

/**
 * @param {typeof globalThis.fetch} [fetchImpl] SvelteKit's load fetch, when available.
 * @returns {Promise<{ videos: Array<{title: string, embedUrl: string}>, source: string }>}
 */
export function getPlaylistVideos(fetchImpl = globalThis.fetch) {
    return readPlaylist(mainSeries(), fetchImpl);
}

/** The readings of "The Good News Is Better Than You Think"; empty on failure. */
export function getGoodNewsVideos(fetchImpl = globalThis.fetch) {
    return readPlaylist(goodNews(), fetchImpl);
}

async function readPlaylist({ playlistId, fallback, arrange }, fetchImpl) {
    const key = env.YOUTUBE_API_KEY;
    if (!key) return { videos: fallback, source: 'fallback' };

    const cached = freshCache(playlistId);
    if (cached) return { videos: cached, source: 'cache' };

    try {
        const items = [];
        let pageToken = '';

        for (let page = 0; page < MAX_PAGES; page++) {
            const url = new URL(ENDPOINT);
            url.searchParams.set('part', 'snippet,contentDetails');
            url.searchParams.set('playlistId', playlistId);
            url.searchParams.set('maxResults', '50');
            url.searchParams.set('key', key);
            if (pageToken) url.searchParams.set('pageToken', pageToken);

            const response = await fetchImpl(url);
            if (!response.ok) {
                throw new Error(`YouTube API responded ${response.status}: ${await response.text()}`);
            }

            const body = await response.json();
            items.push(...(body.items ?? []));

            pageToken = body.nextPageToken ?? '';
            if (!pageToken) break;
        }

        const videos = arrange(items.filter(isPlayable));
        if (!videos.length) throw new Error('Playlist returned no playable videos');

        caches.set(playlistId, { at: Date.now(), videos });
        return { videos, source: 'youtube' };
    } catch (error) {
        console.error('[youtube] playlist fetch failed:', error);
        const stale = caches.get(playlistId);
        return stale
            ? { videos: stale.videos, source: 'stale' }
            : { videos: fallback, source: 'fallback' };
    }
}
