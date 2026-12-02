<script>
    // Seven lamps of fire burning before the throne (Revelation 4:5):
    // golden bowls in an arc at the foot of the dais, each with a live flame.
    import { T, useTask } from '@threlte/core';
    import * as THREE from 'three';
    import { chalice } from './shapes.js';
    import { flameTexture, glowTexture } from './textures.js';

    let { gold, reduceMotion = false } = $props();

    const bowl = chalice();
    const flameMap = flameTexture();
    const glowMap = glowTexture();

    const lamps = Array.from({ length: 7 }, (_, i) => {
        const angle = -0.62 + (i / 6) * 1.24;
        return {
            position: /** @type {[number, number, number]} */ ([Math.sin(angle) * 8.6, 0, Math.cos(angle) * 8.6]),
            phase: i * 1.7,
            flame: new THREE.SpriteMaterial({
                map: flameMap,
                color: new THREE.Color(3, 2.4, 1.4),
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                transparent: true,
                toneMapped: false
            }),
            /** @type {THREE.Sprite | undefined} */ sprite: undefined,
            /** @type {THREE.PointLight | undefined} */ light: undefined
        };
    });
    const glow = new THREE.SpriteMaterial({
        map: glowMap,
        color: new THREE.Color(1.6, 1.1, 0.5),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.6
    });

    useTask(() => {
        if (reduceMotion) return;
        const t = performance.now() / 1000;
        for (const lamp of lamps) {
            // Burning, not glowing flatly: two sines out of step.
            const f = 0.88 + Math.sin(t * 6.1 + lamp.phase) * 0.08 + Math.sin(t * 13.7 + lamp.phase * 2) * 0.05;
            lamp.sprite?.scale.set(0.7 * f, 1.5 * (0.9 + f * 0.12), 1);
            if (lamp.light) lamp.light.intensity = 14 * f;
        }
    });
</script>

{#each lamps as lamp}
    <T.Group position={lamp.position}>
        <T.Mesh geometry={bowl} material={gold} castShadow />
        <T.Sprite oncreate={(ref) => { lamp.sprite = ref; }} material={lamp.flame} position.y={2.85} scale={[0.7, 1.5, 1]} />
        <T.Sprite material={glow} position.y={2.7} scale={2.6} />
        <T.PointLight oncreate={(ref) => { lamp.light = ref; }} color={0xffb35c} intensity={14} distance={9} decay={2} position.y={2.9} />
    </T.Group>
{/each}
