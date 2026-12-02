<script>
    /** @type {{ status: string; reason?: string; locked?: boolean }} */
    let { status, reason, locked = false } = $props();
</script>

{#if status === 'held'}
    <span class="cm-badge held" title={reason}>Awaiting review{reason ? ` · ${reason}` : ''}</span>
{:else if status === 'removed'}
    <span class="cm-badge removed" title={reason}>Removed{reason ? ` · ${reason}` : ''}</span>
{/if}
{#if locked}<span class="cm-badge">Locked</span>{/if}
