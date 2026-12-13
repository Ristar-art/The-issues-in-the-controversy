<script>
    import { goto } from '$app/navigation';
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import Seo from '$lib/components/Seo.svelte';
    import ForumAccount from '$lib/components/forum/ForumAccount.svelte';
    import StatusBadge from '$lib/components/forum/StatusBadge.svelte';
    import { session } from '$lib/auth.svelte.js';
    import { listThreads, createThread, formatDate, errorText } from '$lib/forum.js';

    /** @type {import('$lib/forum.js').Thread[]} */
    let threads = $state([]);
    let loading = $state(true);
    let loadError = $state('');

    let composing = $state(false);
    let title = $state('');
    let body = $state('');
    let website = $state(''); // honeypot
    let submitting = $state(false);
    let submitError = $state('');

    let canPost = $derived(
        !!session.me && !session.me.banned && (session.me.email_verified || session.me.is_admin)
    );

    async function refresh() {
        loading = true;
        loadError = '';
        try {
            threads = await listThreads();
        } catch (e) {
            loadError = errorText(e, 'Could not load discussions.');
        } finally {
            loading = false;
        }
    }

    /** @param {SubmitEvent} e */
    async function submit(e) {
        e.preventDefault();
        submitError = '';
        submitting = true;
        try {
            const t = await createThread({ title, body, website });
            title = body = '';
            await goto(`/community/${t.id}`);
        } catch (err) {
            submitError = errorText(err, 'Could not post.');
        } finally {
            submitting = false;
        }
    }

    // Load once auth has settled, and again on sign-in/out, since signed-in
    // authors (and moderators) also see their posts that await review.
    $effect(() => {
        if (session.ready) {
            session.me?.uid;
            refresh();
        }
    });
</script>

<Seo
    title="Community"
    description="Discuss the studies with others — questions, insights and conversation from the Open Face Fellowship community."
    keywords="community, forum, discussion, bible study, revelation, daniel"
/>

<section class="cm-head">
    <p class="cm-eyebrow">Community Forum</p>
    <TitleLockup lead="Join the" word="Discussion" />
    <p class="cm-lede">
        Questions raised by a study, a passage you have been weighing, a point you think we got
        wrong - start a discussion and reason it through together.
    </p>
</section>

<section class="cm-section">
    <ForumAccount />

    <div class="bar">
        <p class="cm-label">
            {#if loading}Loading…{:else}{threads.length} {threads.length === 1 ? 'discussion' : 'discussions'}{/if}
        </p>
        {#if canPost && !composing}
            <button class="cm-btn" onclick={() => (composing = true)}>Start a discussion</button>
        {/if}
    </div>

    {#if composing && canPost}
        <form class="cm-form compose" onsubmit={submit}>
            {#if submitError}<p class="cm-alert" role="alert">{submitError}</p>{/if}
            <p class="cm-meta">Posting as {session.me?.display_name}</p>
            <div class="cm-field">
                <label class="cm-label" for="th-title">Title</label>
                <input id="th-title" bind:value={title} maxlength="200" required />
            </div>
            <div class="cm-field">
                <label class="cm-label" for="th-body">Message</label>
                <textarea id="th-body" bind:value={body} maxlength="10000" rows="7" required></textarea>
            </div>
            <!-- Spam trap: hidden from people, tempting to bots. -->
            <div class="trap" aria-hidden="true">
                <label for="th-website">Website</label>
                <input id="th-website" bind:value={website} tabindex="-1" autocomplete="off" />
            </div>
            <p class="cm-meta">Be kind and stay on topic. Posts with links from new members are reviewed before they appear.</p>
            <div class="actions">
                <button class="cm-btn" type="submit" disabled={submitting}>
                    {submitting ? 'Posting…' : 'Post discussion'}
                </button>
                <button class="cm-btn cm-btn--ghost" type="button" onclick={() => (composing = false)}>
                    Cancel
                </button>
            </div>
        </form>
    {/if}

    {#if loadError}
        <p class="cm-alert" role="alert">
            {loadError}
            <button class="cm-mini" onclick={refresh}>Try again</button>
        </p>
    {:else if !loading && threads.length === 0}
        <p class="cm-empty">No discussions yet. Be the first to start one.</p>
    {:else}
        <ul class="list">
            {#each threads as t (t.id)}
                <li>
                    <a href={`/community/${t.id}`} class="item">
                        <h2 class="item-title">{t.title}</h2>
                        {#if t.status !== 'visible' || t.locked || (t.open_reports ?? 0) > 0}
                            <p class="badges">
                                <StatusBadge status={t.status} reason={t.hold_reason} locked={t.locked} />
                                {#if (t.open_reports ?? 0) > 0}<span class="cm-badge held">{t.open_reports} reports</span>{/if}
                            </p>
                        {/if}
                        <p class="item-excerpt">{t.body}</p>
                        <p class="cm-meta">
                            {t.author} · {formatDate(t.created_at)} ·
                            {t.reply_count} {t.reply_count === 1 ? 'reply' : 'replies'}
                            {#if t.reply_count > 0} · last {formatDate(t.last_activity)}{/if}
                        </p>
                    </a>
                </li>
            {/each}
        </ul>
    {/if}
</section>

<style>
    .bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 2rem;
    }
    .compose {
        margin-bottom: 3rem;
        padding-bottom: 3rem;
        border-bottom: 1px solid var(--doc-line);
    }
    .actions { display: flex; gap: 1rem; flex-wrap: wrap; }
    .trap { position: absolute; width: 1px; height: 1px; overflow: hidden; left: -9999px; }
    .badges { display: flex; gap: 0.5rem; flex-wrap: wrap; margin: 0; }
    .list { list-style: none; margin: 0; padding: 0; max-width: 56rem; }
    .list li { border-bottom: 1px solid var(--doc-line-soft); }
    .item {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: 1.6rem 0;
        text-decoration: none;
        color: inherit;
    }
    .item-title {
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 400;
        font-size: clamp(1.25rem, 2.2vw, 1.6rem);
        line-height: 1.2;
        margin: 0;
        color: var(--doc-ink);
        transition: color 0.3s ease;
        overflow-wrap: anywhere;
    }
    .item:hover .item-title { color: var(--doc-ember-soft); }
    .item-excerpt {
        color: var(--doc-muted);
        line-height: 1.65;
        margin: 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
    }
</style>
