<script>
    import Seo from '$lib/components/Seo.svelte';
    import ForumAccount from '$lib/components/forum/ForumAccount.svelte';
    import PostActions from '$lib/components/forum/PostActions.svelte';
    import StatusBadge from '$lib/components/forum/StatusBadge.svelte';
    import { session } from '$lib/auth.svelte.js';
    import { modQueue, banUser, formatDate, errorText } from '$lib/forum.js';

    /** @type {import('$lib/forum.js').Queue | null} */
    let queue = $state(null);
    let loading = $state(false);
    let error = $state('');

    let admin = $derived(!!session.me?.is_admin);

    async function load() {
        loading = true;
        error = '';
        try {
            queue = await modQueue();
        } catch (e) {
            error = errorText(e, 'Could not load the queue.');
        } finally {
            loading = false;
        }
    }

    /** @param {string} uid */
    async function unban(uid) {
        try {
            await banUser(uid, false);
            await load();
        } catch (e) {
            error = errorText(e, 'Could not lift the ban.');
        }
    }

    $effect(() => {
        if (admin) load();
    });
</script>

<Seo title="Moderation — Community" noindex />

<section class="cm-head">
    <a href="/community" class="cm-link back">← All discussions</a>
    <p class="cm-eyebrow">Moderation</p>
    <h1 class="title">Review queue</h1>
    <p class="cm-lede">
        Posts held by the spam filter or reported by members. Approve to publish, remove to take
        down. Three reports from different members hide a post until you review it.
    </p>
</section>

<section class="cm-section">
    {#if !session.ready || (session.user && !session.me && !session.meError)}
        <p class="cm-meta">Checking sign-in…</p>
    {:else if !admin}
        <ForumAccount prompt="Moderators: sign in to see the review queue." />
        {#if session.me}<p class="cm-alert">This account doesn't have moderator access.</p>{/if}
    {:else}
        <div class="bar">
            <p class="cm-label">
                {#if loading && !queue}Loading…{:else if queue}{queue.items.length} waiting{/if}
            </p>
            <button class="cm-mini" onclick={load} disabled={loading}>Refresh</button>
        </div>

        {#if error}<p class="cm-alert" role="alert">{error}</p>{/if}

        {#if queue}
            {#if queue.items.length === 0}
                <p class="cm-empty">Nothing to review. All clear.</p>
            {:else}
                <ul class="items">
                    {#each queue.items as item (`${item.kind}-${item.id}`)}
                        <li class="item">
                            <p class="row">
                                <span class="cm-badge">{item.kind === 'thread' ? 'Discussion' : 'Reply'}</span>
                                <StatusBadge status={item.status} reason={item.hold_reason} />
                                {#if item.open_reports > 0}
                                    <span class="cm-badge held">
                                        {item.open_reports} {item.open_reports === 1 ? 'report' : 'reports'}:
                                        {[...new Set(item.report_reasons)].join(', ')}
                                    </span>
                                {/if}
                            </p>
                            <a class="cm-link in" href={`/community/${item.thread_id}`}>
                                {item.kind === 'reply' ? 'Reply in: ' : ''}{item.thread_title}
                            </a>
                            <p class="cm-meta">{item.author} · {formatDate(item.created_at)}</p>
                            <p class="cm-body excerpt">{item.body}</p>
                            <PostActions
                                kind={item.kind}
                                post={{ id: item.id, mine: item.author_uid === session.me?.uid, status: item.status, author_uid: item.author_uid, open_reports: item.open_reports }}
                                onchange={load}
                            />
                        </li>
                    {/each}
                </ul>
            {/if}

            <h2 class="cm-label sub">Banned members</h2>
            {#if queue.banned_users.length === 0}
                <p class="cm-meta">No one is banned.</p>
            {:else}
                <ul class="banned">
                    {#each queue.banned_users as u (u.uid)}
                        <li>
                            <span>{u.display_name}</span>
                            <button class="cm-mini" onclick={() => unban(u.uid)}>Lift ban</button>
                        </li>
                    {/each}
                </ul>
            {/if}
        {/if}
    {/if}
</section>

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
        color: var(--doc-ink);
        margin: 0 0 1.25rem;
    }
    .bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; max-width: 52rem; }
    .items { list-style: none; margin: 0 0 4rem; padding: 0; max-width: 52rem; }
    .item {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: 1.5rem 0;
        border-bottom: 1px solid var(--doc-line-soft);
    }
    .row { display: flex; gap: 0.5rem; flex-wrap: wrap; margin: 0; }
    .in { width: fit-content; font-family: 'Newsreader', Georgia, serif; font-size: 1.15rem; overflow-wrap: anywhere; }
    .excerpt {
        color: var(--doc-muted);
        display: -webkit-box;
        -webkit-line-clamp: 6;
        line-clamp: 6;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .sub { display: block; margin: 0 0 1rem; }
    .banned { list-style: none; margin: 0; padding: 0; max-width: 30rem; }
    .banned li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px solid var(--doc-line-soft);
    }
</style>
