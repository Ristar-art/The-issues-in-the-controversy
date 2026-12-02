<script>
    import { page } from '$app/state';
    import Seo from '$lib/components/Seo.svelte';
    import ForumAccount from '$lib/components/forum/ForumAccount.svelte';
    import PostActions from '$lib/components/forum/PostActions.svelte';
    import StatusBadge from '$lib/components/forum/StatusBadge.svelte';
    import { ApiError } from '$lib/api.js';
    import { session } from '$lib/auth.svelte.js';
    import { getThread, createReply, lockThread, formatDate, errorText } from '$lib/forum.js';

    let id = $derived(page.params.id ?? '');

    let thread = $state(/** @type {import('$lib/forum.js').Thread | null} */ (null));
    /** @type {import('$lib/forum.js').Reply[]} */
    let replies = $state([]);
    let loading = $state(true);
    let loadError = $state('');
    let notFound = $state(false);

    let body = $state('');
    let website = $state(''); // honeypot
    let submitting = $state(false);
    let submitError = $state('');
    let submitNotice = $state('');

    let admin = $derived(!!session.me?.is_admin);
    let canPost = $derived(
        !!session.me && !session.me.banned && (session.me.email_verified || admin)
    );
    let repliesOpen = $derived(!!thread && (admin || (thread.status === 'visible' && !thread.locked)));

    /** @param {string} threadId @param {boolean} [quiet] */
    async function load(threadId, quiet = false) {
        if (!quiet) loading = true;
        loadError = '';
        notFound = false;
        try {
            const d = await getThread(threadId);
            thread = d.thread;
            replies = d.replies;
        } catch (e) {
            thread = null;
            if (e instanceof ApiError && e.status === 404) notFound = true;
            else loadError = errorText(e, 'Could not load this discussion.');
        } finally {
            loading = false;
        }
    }

    const reload = () => load(id, true);

    /** @param {SubmitEvent} e */
    async function submit(e) {
        e.preventDefault();
        submitError = '';
        submitNotice = '';
        submitting = true;
        try {
            const r = await createReply(id, { body, website });
            replies = [...replies, r];
            body = '';
            if (r.status === 'held') {
                submitNotice = 'Your reply is awaiting review and will appear for others once approved.';
            }
        } catch (err) {
            submitError = errorText(err, 'Could not post your reply.');
        } finally {
            submitting = false;
        }
    }

    async function toggleLock() {
        if (!thread) return;
        try {
            await lockThread(thread.id, !thread.locked);
            await reload();
        } catch (e) {
            loadError = errorText(e, 'Could not change the lock.');
        }
    }

    // Reload when the route changes and when the signed-in user changes
    // (authors and moderators can see posts that others can't).
    $effect(() => {
        if (session.ready) {
            session.me?.uid;
            load(id);
        }
    });
</script>

<Seo
    title={thread ? `${thread.title} — Community` : 'Community'}
    description={thread ? thread.body.slice(0, 155) : 'A discussion in the Open Face Fellowship community forum.'}
    keywords="community, forum, discussion"
/>

<section class="cm-head">
    <a href="/community" class="cm-link back">← All discussions</a>
    {#if loading}
        <p class="cm-meta">Loading…</p>
    {:else if notFound}
        <p class="cm-eyebrow">Not found</p>
        <h1 class="title">This discussion doesn't exist or has been removed.</h1>
    {:else if loadError}
        <p class="cm-alert" role="alert">
            {loadError}
            <button class="cm-mini" onclick={() => load(id)}>Try again</button>
        </p>
    {:else if thread}
        <p class="cm-eyebrow">Discussion</p>
        <h1 class="title">{thread.title}</h1>
        <p class="meta-row">
            <span class="cm-meta">{thread.author} · {formatDate(thread.created_at)}</span>
            <StatusBadge status={thread.status} reason={thread.hold_reason} locked={thread.locked} />
        </p>
    {/if}
</section>

{#if thread}
    <section class="cm-section">
        <article class="post">
            <p class="cm-body">{thread.body}</p>
            <div class="post-actions">
                <PostActions
                    kind="thread"
                    post={thread}
                    onchange={(what) => (what === 'report' ? null : reload())}
                />
                {#if admin}
                    <button class="cm-mini" onclick={toggleLock}>{thread.locked ? 'Unlock' : 'Lock'} discussion</button>
                {/if}
            </div>
        </article>

        <p class="cm-label count">
            {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
        </p>

        <ol class="replies">
            {#each replies as r (r.id)}
                <li class="reply" class:dim={r.status !== 'visible'}>
                    <p class="meta-row">
                        <span class="cm-meta">{r.author} · {formatDate(r.created_at)}</span>
                        <StatusBadge status={r.status} reason={r.hold_reason} />
                    </p>
                    <p class="cm-body">{r.body}</p>
                    <PostActions kind="reply" post={r} onchange={(what) => (what === 'report' ? null : reload())} />
                </li>
            {/each}
        </ol>

        {#if !session.ready}
            <!-- waiting for sign-in state -->
        {:else if !repliesOpen}
            <p class="cm-meta">
                {thread.locked ? 'This discussion is locked.' : 'Replies open once this discussion has been approved.'}
            </p>
        {:else if canPost}
            <form class="cm-form" onsubmit={submit}>
                <p class="cm-label">Reply as {session.me?.display_name}</p>
                {#if submitError}<p class="cm-alert" role="alert">{submitError}</p>{/if}
                {#if submitNotice}<p class="cm-meta">{submitNotice}</p>{/if}
                <div class="cm-field">
                    <label class="cm-label" for="rp-body">Message</label>
                    <textarea id="rp-body" bind:value={body} maxlength="10000" rows="5" required></textarea>
                </div>
                <div class="trap" aria-hidden="true">
                    <label for="rp-website">Website</label>
                    <input id="rp-website" bind:value={website} tabindex="-1" autocomplete="off" />
                </div>
                <button class="cm-btn" type="submit" disabled={submitting}>
                    {submitting ? 'Posting…' : 'Post reply'}
                </button>
            </form>
        {:else}
            <ForumAccount prompt="Sign in to join this discussion." />
        {/if}
    </section>
{/if}

<style>
    .back {
        display: block;
        width: fit-content;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        margin-bottom: 2.5rem;
    }
    .title {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        font-size: clamp(2rem, 5vw, 3.5rem);
        line-height: 1.05;
        letter-spacing: -0.018em;
        color: var(--doc-ink);
        margin: 0 0 1.25rem;
        overflow-wrap: anywhere;
    }
    .meta-row { display: flex; align-items: center; gap: 0.5rem 0.9rem; flex-wrap: wrap; margin: 0; }
    .post { max-width: 46rem; font-size: 1.075rem; margin-bottom: 3.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
    .post-actions { display: flex; align-items: center; gap: 0.5rem 1.1rem; flex-wrap: wrap; }
    .count { display: block; margin-bottom: 1rem; }
    .replies { list-style: none; margin: 0 0 3.5rem; padding: 0; max-width: 46rem; }
    .reply {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: 1.5rem 0 1.5rem 1.25rem;
        border-left: 1px solid var(--doc-line);
        border-bottom: 1px solid var(--doc-line-soft);
    }
    .reply.dim { opacity: 0.7; border-left-color: var(--doc-ember); }
    .trap { position: absolute; width: 1px; height: 1px; overflow: hidden; left: -9999px; }
</style>
