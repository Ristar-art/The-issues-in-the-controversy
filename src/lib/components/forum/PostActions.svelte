<script>
    /**
     * Actions under a forum post: report (members), delete (author), and
     * approve / remove / restore / ban (moderators). Destructive moderator
     * actions use an inline second step rather than a browser dialog.
     */
    import { session } from '$lib/auth.svelte.js';
    import { reportPost, deletePost, moderate, banUser, REPORT_REASONS, errorText } from '$lib/forum.js';

    /**
     * @type {{
     *   kind: 'thread' | 'reply';
     *   post: { id: number; mine: boolean; status: string; author_uid?: string; open_reports?: number };
     *   onchange?: (what: string) => void;
     * }}
     */
    let { kind, post, onchange } = $props();

    /** @type {'' | 'report' | 'delete' | 'ban'} */
    let step = $state('');
    let reason = $state(REPORT_REASONS[0]);
    let busy = $state(false);
    let error = $state('');
    let done = $state('');

    let admin = $derived(!!session.me?.is_admin);
    let canReport = $derived(!!session.user && !!session.me && !session.me.banned && !post.mine && post.status === 'visible');

    /** @param {() => Promise<unknown>} fn @param {string} what */
    async function act(fn, what) {
        busy = true;
        error = '';
        try {
            await fn();
            step = '';
            onchange?.(what);
        } catch (e) {
            error = errorText(e, 'That did not work.');
        } finally {
            busy = false;
        }
    }

    const sendReport = () =>
        act(async () => {
            const r = await reportPost(kind, post.id, reason);
            done = r.hidden ? 'Reported — hidden until a moderator reviews it.' : 'Reported. Thank you.';
        }, 'report');
</script>

{#if canReport || post.mine || admin}
    <div class="pa">
        {#if admin && (post.open_reports ?? 0) > 0}
            <span class="cm-badge warn">{post.open_reports} {post.open_reports === 1 ? 'report' : 'reports'}</span>
        {/if}

        {#if step === ''}
            {#if done}
                <span class="cm-meta">{done}</span>
            {:else if canReport}
                <button class="cm-mini" onclick={() => (step = 'report')}>Report</button>
            {/if}
            {#if (post.mine || admin) && post.status !== 'removed'}
                <button class="cm-mini" onclick={() => (step = 'delete')}>{post.mine ? 'Delete' : 'Remove'}</button>
            {/if}
            {#if admin}
                {#if post.status === 'held'}
                    <button class="cm-mini" disabled={busy} onclick={() => act(() => moderate(kind, post.id, 'approve'), 'approve')}>Approve</button>
                {:else if post.status === 'removed'}
                    <button class="cm-mini" disabled={busy} onclick={() => act(() => moderate(kind, post.id, 'restore'), 'restore')}>Restore</button>
                {/if}
                {#if (post.open_reports ?? 0) > 0 && post.status === 'visible'}
                    <button class="cm-mini" disabled={busy} onclick={() => act(() => moderate(kind, post.id, 'dismiss'), 'dismiss')}>Dismiss reports</button>
                {/if}
                {#if post.author_uid && !post.mine}
                    <button class="cm-mini" onclick={() => (step = 'ban')}>Ban author</button>
                {/if}
            {/if}
        {:else if step === 'report'}
            <label class="cm-label" for={`rr-${kind}-${post.id}`}>Why?</label>
            <select id={`rr-${kind}-${post.id}`} bind:value={reason}>
                {#each REPORT_REASONS as r}<option value={r}>{r}</option>{/each}
            </select>
            <button class="cm-mini" disabled={busy} onclick={sendReport}>Send report</button>
            <button class="cm-mini" onclick={() => (step = '')}>Cancel</button>
        {:else if step === 'delete'}
            <span class="cm-meta">{post.mine ? 'Delete this post?' : 'Remove this post?'}</span>
            <button
                class="cm-mini danger"
                disabled={busy}
                onclick={() => act(() => (post.mine ? deletePost(kind, post.id) : moderate(kind, post.id, 'remove')), 'remove')}
            >Yes, {post.mine ? 'delete' : 'remove'}</button>
            <button class="cm-mini" onclick={() => (step = '')}>Cancel</button>
        {:else if step === 'ban'}
            <span class="cm-meta">Ban this member from posting?</span>
            <button class="cm-mini danger" disabled={busy} onclick={() => act(() => banUser(post.author_uid ?? '', true, true), 'ban')}>Ban &amp; remove their posts</button>
            <button class="cm-mini" disabled={busy} onclick={() => act(() => banUser(post.author_uid ?? '', true, false), 'ban')}>Ban only</button>
            <button class="cm-mini" onclick={() => (step = '')}>Cancel</button>
        {/if}
        {#if error}<span class="cm-meta err" role="alert">{error}</span>{/if}
    </div>
{/if}

<style>
    .pa { display: flex; align-items: center; gap: 0.5rem 1.1rem; flex-wrap: wrap; margin-top: 0.25rem; }
    select {
        background: transparent;
        color: var(--doc-ink);
        border: none;
        border-bottom: 1px solid var(--doc-line);
        font: inherit;
        font-size: 0.85rem;
        padding: 0.2rem 0;
    }
    select option { background: var(--doc-bg-2); color: var(--doc-ink); }
    .err { color: var(--doc-ember); }
    .warn { border-color: var(--doc-ember); color: var(--doc-ember); }
</style>
