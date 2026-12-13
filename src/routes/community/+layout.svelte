<script>
    import { onMount } from 'svelte';
    import { initAuth } from '$lib/auth.svelte.js';

    let { children } = $props();

    onMount(initAuth);
</script>

<div class="doc-cm">
    <main>
        {@render children()}
    </main>
</div>

<style>
    /* Same landing palette as /contact: purple in dark, gold in light. */
    .doc-cm {
        --nav-h: 5.2rem;
        --doc-bg: #2a1670;
        --doc-bg-2: #140836;
        --doc-bg-3: #1e0e50;
        min-height: 100vh;
        /* The title lockup's extruded depth layers spill past narrow screens. */
        overflow-x: clip;
        background: var(--doc-bg);
        color: var(--doc-ink);
        padding-top: var(--nav-h);
        font-family: 'Public Sans', sans-serif;
        transition: background 0.4s ease, color 0.4s ease;
    }
    :global(:root[data-doc-theme='light']) .doc-cm {
        --doc-bg: #f3cf7a;
        --doc-bg-2: #e6ba5c;
        --doc-bg-3: #d9a94a;
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-dim: #4a3a1c;
        --doc-ember: #7a3410;
        --doc-ember-soft: #6a2c0c;
        --doc-line: rgba(31, 22, 8, 0.3);
        --doc-line-soft: rgba(31, 22, 8, 0.18);
    }

    /* Shared pieces used by both forum pages. */
    .doc-cm :global(.cm-head) {
        padding: clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 6vw, 7rem) clamp(2rem, 4vw, 3rem);
        max-width: 64rem;
    }
    .doc-cm :global(.cm-section) {
        padding: 0 clamp(1.5rem, 6vw, 7rem) clamp(4rem, 9vw, 8rem);
        border-top: 1px solid var(--doc-line);
        padding-top: clamp(2rem, 4vw, 3rem);
    }
    .doc-cm :global(.cm-eyebrow) {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.34em;
        text-transform: uppercase;
        color: var(--doc-ember);
        margin: 0 0 1.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.85rem;
    }
    .doc-cm :global(.cm-eyebrow::before) {
        content: '';
        width: 28px;
        height: 1px;
        background: var(--doc-ember);
        opacity: 0.7;
    }
    .doc-cm :global(.cm-lede) {
        font-size: clamp(1rem, 1.6vw, 1.2rem);
        color: var(--doc-muted);
        max-width: 42rem;
        line-height: 1.7;
        margin: 0;
    }
    .doc-cm :global(.cm-label) {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-dim);
    }
    .doc-cm :global(.cm-meta) {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.08em;
        color: var(--doc-dim);
        margin: 0;
    }
    .doc-cm :global(.cm-body) {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        line-height: 1.75;
        color: var(--doc-ink);
        margin: 0;
    }

    /* Form — underlines rather than boxes, matching /contact. */
    .doc-cm :global(.cm-form) { display: flex; flex-direction: column; gap: 1.75rem; max-width: 42rem; }
    .doc-cm :global(.cm-field) { display: flex; flex-direction: column; gap: 0.6rem; }
    .doc-cm :global(.cm-field :where(input, textarea)) {
        width: 100%;
        background: transparent;
        border: none;
        border-bottom: 1px solid var(--doc-line);
        padding: 0.75rem 0;
        font-family: 'Public Sans', sans-serif;
        font-size: 1rem;
        color: var(--doc-ink);
        outline: none;
        border-radius: 0;
        transition: border-color 0.3s ease;
    }
    .doc-cm :global(.cm-field :where(input, textarea):focus) { border-bottom-color: var(--doc-ember); }
    .doc-cm :global(.cm-field textarea) { resize: vertical; line-height: 1.7; min-height: 8rem; }
    .doc-cm :global(.cm-alert) {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.06em;
        color: var(--doc-ember);
        border-left: 2px solid var(--doc-ember);
        padding: 0.75rem 1rem;
        background: var(--doc-line-soft);
        line-height: 1.6;
        margin: 0;
    }
    .doc-cm :global(.cm-btn) {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--doc-ink);
        background: transparent;
        border: 1px solid var(--doc-ember);
        padding: 0.95rem 1.6rem;
        cursor: pointer;
        transition: background 0.3s ease, color 0.3s ease;
    }
    .doc-cm :global(.cm-btn:hover:not(:disabled)) { background: var(--doc-ember); color: var(--doc-bg-2); }
    .doc-cm :global(.cm-btn:disabled) { opacity: 0.55; cursor: progress; }
    .doc-cm :global(.cm-btn--ghost) { border-color: var(--doc-line); }
    .doc-cm :global(.cm-link) {
        color: var(--doc-ember-soft);
        text-decoration: none;
        border-bottom: 1px solid var(--doc-line);
        transition: border-color 0.3s ease;
    }
    .doc-cm :global(.cm-link:hover) { border-bottom-color: var(--doc-ember); }
    .doc-cm :global(.cm-empty) { color: var(--doc-muted); padding: 2rem 0; margin: 0; }

    /* Small text buttons for secondary actions (report, delete, moderate). */
    .doc-cm :global(.cm-mini) {
        background: none;
        border: none;
        padding: 0.15rem 0;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.6875rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--doc-muted);
        text-decoration: none;
        border-bottom: 1px solid transparent;
        cursor: pointer;
        transition: color 0.2s ease, border-color 0.2s ease;
    }
    .doc-cm :global(.cm-mini:hover:not(:disabled)) { color: var(--doc-ember-soft); border-bottom-color: var(--doc-ember); }
    .doc-cm :global(.cm-mini:disabled) { opacity: 0.5; cursor: progress; }
    .doc-cm :global(.cm-mini.danger) { color: var(--doc-ember); }

    /* Status chips: "Awaiting review", "Removed", "Locked", "Moderator". */
    .doc-cm :global(.cm-badge) {
        display: inline-block;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--doc-ink);
        border: 1px solid var(--doc-line);
        padding: 0.2rem 0.55rem;
        line-height: 1.4;
        white-space: nowrap;
    }
    .doc-cm :global(.cm-badge.held) { border-color: var(--doc-ember); color: var(--doc-ember-soft); }
    .doc-cm :global(.cm-badge.removed) { color: var(--doc-dim); text-decoration: line-through; }
</style>
