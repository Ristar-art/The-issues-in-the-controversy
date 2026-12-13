<script>
	import { linkScripture } from '$lib/utils/biblehub.js';

	/** @type {{ text?: string }} */
	let { text = '' } = $props();
	const parts = $derived(linkScripture(String(text ?? '')));
</script>

{#each parts as part}{#if part.href}<a class="verse-ref" href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>{:else}{part.text}{/if}{/each}

<style>
	.verse-ref {
		color: inherit;
		text-decoration: underline;
		text-underline-offset: 0.2em;
		text-decoration-thickness: 1px;
	}
	.verse-ref:hover { opacity: 0.8; }
</style>
