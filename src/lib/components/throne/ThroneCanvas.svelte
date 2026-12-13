<script>
    import { Canvas } from '@threlte/core';
    import { NoToneMapping } from 'three';
    import Room from './Room.svelte';

    /** @type {{ reduceMotion?: boolean, onmarkers?: (markers: { id: string, x: number, y: number, visible: boolean }[]) => void }} */
    let { reduceMotion = false, onmarkers } = $props();
</script>

<!-- Tone mapping is left to the effect pass, after bloom. -->
<Canvas dpr={[1, 2]} toneMapping={NoToneMapping} shadows>
    <Room {reduceMotion} {onmarkers} />
</Canvas>
