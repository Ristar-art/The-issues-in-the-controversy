<script>
    /**
     * Sign-in for the community forum, using the site's Firebase project.
     * Signed out: Google or email/password (sign in, create account, reset).
     * Signed in: who you are, rename, sign out, and email-verification /
     * suspension notices. Moderators also get a link to the queue.
     */
    import {
        session,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        resendVerification,
        reloadUser,
        setDisplayName,
        signOut,
        authErrorMessage
    } from '$lib/auth.svelte.js';
    import { errorText } from '$lib/forum.js';

    /** @type {{ prompt?: string }} */
    let { prompt = 'Sign in to start discussions, reply and report posts.' } = $props();

    /** @type {'closed' | 'signin' | 'signup' | 'reset'} */
    let mode = $state('closed');
    let name = $state('');
    let email = $state('');
    let password = $state('');
    let busy = $state(false);
    let error = $state('');
    let notice = $state('');

    let renaming = $state(false);
    let newName = $state('');

    let verified = $derived(session.me?.email_verified ?? session.user?.emailVerified ?? false);

    /** @param {() => Promise<void>} fn */
    async function run(fn) {
        busy = true;
        error = '';
        notice = '';
        try {
            await fn();
        } catch (e) {
            error = authErrorMessage(e);
        } finally {
            busy = false;
        }
    }

    const google = () => run(async () => { await signInWithGoogle(); mode = 'closed'; });

    /** @param {SubmitEvent} e */
    function submit(e) {
        e.preventDefault();
        if (mode === 'signin') run(async () => { await signInWithEmail(email, password); mode = 'closed'; });
        else if (mode === 'signup') run(async () => { await signUpWithEmail(name, email, password); mode = 'closed'; });
        else if (mode === 'reset') run(async () => {
            await resetPassword(email);
            notice = 'If an account exists for that address, a reset link is on its way.';
        });
    }

    /** @param {SubmitEvent} e */
    async function rename(e) {
        e.preventDefault();
        busy = true;
        error = '';
        try {
            await setDisplayName(newName);
            renaming = false;
        } catch (err) {
            error = errorText(err, 'Could not change your name.');
        } finally {
            busy = false;
        }
    }

    const resend = () => run(async () => {
        await resendVerification();
        notice = 'Verification email sent. Check your inbox (and spam folder).';
    });
    const recheck = () => run(async () => {
        await reloadUser();
        if (!session.user?.emailVerified) notice = 'Not verified yet — click the link in the email first.';
    });
</script>

<div class="acct" aria-live="polite">
    {#if !session.ready}
        <p class="cm-meta">Checking sign-in…</p>
    {:else if session.user}
        <div class="acct-row">
            {#if renaming}
                <form class="rename" onsubmit={rename}>
                    <label class="cm-label" for="acct-name">Display name</label>
                    <input id="acct-name" bind:value={newName} minlength="2" maxlength="40" required />
                    <button class="cm-mini" type="submit" disabled={busy}>Save</button>
                    <button class="cm-mini" type="button" onclick={() => (renaming = false)}>Cancel</button>
                </form>
            {:else}
                <p class="who">
                    <span class="cm-label">Signed in as</span>
                    <strong>{session.me?.display_name ?? session.user.displayName ?? session.user.email}</strong>
                    {#if session.me?.is_admin}<span class="cm-badge">Moderator</span>{/if}
                </p>
                <div class="acct-links">
                    {#if session.me?.is_admin}
                        <a class="cm-mini" href="/community/moderation">Moderation queue</a>
                    {/if}
                    <button class="cm-mini" onclick={() => { newName = session.me?.display_name ?? ''; renaming = true; }}>
                        Change name
                    </button>
                    <button class="cm-mini" onclick={() => signOut()}>Sign out</button>
                </div>
            {/if}
        </div>

        {#if session.me?.banned}
            <p class="cm-alert">Your account has been suspended from the forum. You can still read discussions.</p>
        {:else if !verified}
            <p class="cm-alert">
                Please verify your email address to post. We sent a link to {session.user.email}.
                <button class="cm-mini" onclick={recheck} disabled={busy}>I've verified</button>
                <button class="cm-mini" onclick={resend} disabled={busy}>Resend email</button>
            </p>
        {/if}
        {#if session.meError}<p class="cm-alert">{session.meError}</p>{/if}
    {:else if mode === 'closed'}
        <div class="acct-row">
            <p class="cm-lede small">{prompt}</p>
            <div class="acct-links">
                <button class="cm-btn" onclick={google} disabled={busy}>Continue with Google</button>
                <button class="cm-btn cm-btn--ghost" onclick={() => (mode = 'signin')}>Use email</button>
            </div>
        </div>
    {:else}
        <form class="cm-form" onsubmit={submit}>
            <p class="cm-label">
                {mode === 'signin' ? 'Sign in with email' : mode === 'signup' ? 'Create an account' : 'Reset your password'}
            </p>
            {#if mode === 'signup'}
                <div class="cm-field">
                    <label class="cm-label" for="acct-dn">Display name</label>
                    <input id="acct-dn" bind:value={name} minlength="2" maxlength="40" required autocomplete="nickname" />
                </div>
            {/if}
            <div class="cm-field">
                <label class="cm-label" for="acct-email">Email</label>
                <input id="acct-email" type="email" bind:value={email} required autocomplete="email" />
            </div>
            {#if mode !== 'reset'}
                <div class="cm-field">
                    <label class="cm-label" for="acct-pw">Password</label>
                    <input
                        id="acct-pw"
                        type="password"
                        bind:value={password}
                        minlength="6"
                        required
                        autocomplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    />
                </div>
            {/if}
            <div class="acct-links">
                <button class="cm-btn" type="submit" disabled={busy}>
                    {busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
                </button>
                <button class="cm-btn cm-btn--ghost" type="button" onclick={() => (mode = 'closed')}>Cancel</button>
            </div>
            <div class="acct-links">
                {#if mode !== 'signin'}<button class="cm-mini" type="button" onclick={() => (mode = 'signin')}>Have an account? Sign in</button>{/if}
                {#if mode !== 'signup'}<button class="cm-mini" type="button" onclick={() => (mode = 'signup')}>New here? Create an account</button>{/if}
                {#if mode !== 'reset'}<button class="cm-mini" type="button" onclick={() => (mode = 'reset')}>Forgot password?</button>{/if}
            </div>
        </form>
    {/if}

    {#if error}<p class="cm-alert" role="alert">{error}</p>{/if}
    {#if notice}<p class="cm-meta notice">{notice}</p>{/if}
</div>

<style>
    .acct {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.5rem 0;
        border-bottom: 1px solid var(--doc-line);
        margin-bottom: 2rem;
    }
    .acct-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem 2rem;
        flex-wrap: wrap;
    }
    .acct-links { display: flex; align-items: center; gap: 0.75rem 1.25rem; flex-wrap: wrap; }
    .who { display: flex; align-items: baseline; gap: 0.75rem; flex-wrap: wrap; margin: 0; }
    .who strong { font-family: 'Newsreader', Georgia, serif; font-weight: 400; font-size: 1.2rem; color: var(--doc-ink); }
    .small { font-size: 1rem; }
    .rename { display: flex; align-items: center; gap: 0.75rem 1rem; flex-wrap: wrap; }
    .rename input {
        background: transparent;
        border: none;
        border-bottom: 1px solid var(--doc-line);
        padding: 0.4rem 0;
        font: inherit;
        color: var(--doc-ink);
        outline: none;
        min-width: 12rem;
    }
    .rename input:focus { border-bottom-color: var(--doc-ember); }
    .notice { color: var(--doc-muted); }
    .cm-alert :global(.cm-mini) { margin-left: 0.75rem; }
</style>
