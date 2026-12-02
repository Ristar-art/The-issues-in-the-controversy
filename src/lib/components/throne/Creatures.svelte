<script>
    // The four living creatures (Revelation 4:6–8): robed, full of eyes
    // before and behind, six wings apiece, and each with its own face —
    // a lion, a calf, a man, a flying eagle.
    import { T, useTask } from '@threlte/core';
    import * as THREE from 'three';
    import { LIVING_CREATURES } from '$lib/data/revelation-4.js';
    import { standingRobe, wing } from './shapes.js';
    import { eyedRobeTexture, featherTexture } from './textures.js';

    let { gold, reduceMotion = false } = $props();

    const robeMap = eyedRobeTexture();
    robeMap.repeat.set(3, 2);
    const robe = new THREE.MeshPhysicalMaterial({
        map: robeMap,
        roughness: 0.65,
        sheen: 1,
        sheenColor: new THREE.Color(0xfff1d6)
    });
    const body = standingRobe();
    const feathers = new THREE.MeshStandardMaterial({
        map: featherTexture(),
        alphaTest: 0.5,
        side: THREE.DoubleSide,
        roughness: 0.7
    });
    const wingGeometry = wing();

    const skin = new THREE.MeshStandardMaterial({ color: 0xd9a47c, roughness: 0.6 });
    const hair = new THREE.MeshStandardMaterial({ color: 0x5a3b22, roughness: 0.8 });
    const tawny = new THREE.MeshStandardMaterial({ color: 0xc8913f, roughness: 0.75 });
    const mane = new THREE.MeshStandardMaterial({ color: 0xa8692a, roughness: 0.95 });
    const hide = new THREE.MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.8 });
    const horn = new THREE.MeshStandardMaterial({ color: 0xece2cc, roughness: 0.4 });
    const plume = new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.85 });
    const beak = new THREE.MeshStandardMaterial({ color: 0xe8b23a, roughness: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x15100a, roughness: 0.3 });

    // Six wings: two lifted high, two spread, two folded low.
    const wings = [
        { y: 2.05, z: -0.25, tilt: 0.25, spread: 0.35, size: 1.15 },
        { y: 1.85, z: -0.32, tilt: -0.35, spread: 0.55, size: 1.0 },
        { y: 1.6, z: -0.38, tilt: -1.05, spread: 0.75, size: 0.85 }
    ];

    /** @type {THREE.Group[]} */ const wingGroups = [];

    useTask(() => {
        if (reduceMotion) return;
        const t = performance.now() / 1000;
        // They rest not day and night: a slow beat through the wings.
        wingGroups.forEach((g, i) => {
            g.rotation.y = g.userData.base + Math.sin(t * 0.9 + i * 0.4) * 0.07 * g.userData.side;
        });
    });

    /** @param {number} angle */
    const place = (angle) => /** @type {[number, number, number]} */ ([Math.sin(angle) * 10.8, 0, Math.cos(angle) * 10.8]);
</script>

{#each LIVING_CREATURES as creature}
    <!-- Facing outward from the throne, toward those who look on. -->
    <T.Group position={place(creature.angle)} rotation.y={creature.angle * 0.55} scale={1.75}>
        <T.Mesh geometry={body} material={robe} castShadow receiveShadow />
        <T.Mesh material={gold} position.y={1.38}>
            <T.TorusGeometry args={[0.37, 0.035, 8, 32]} />
        </T.Mesh>
        {#each [-1, 1] as side}
            <T.Mesh material={robe} position={[side * 0.42, 1.55, 0.05]} rotation.z={side * 0.12} castShadow>
                <T.CapsuleGeometry args={[0.12, 0.85, 6, 12]} />
            </T.Mesh>
        {/each}

        {#each wings as w}
            {#each [-1, 1] as side}
                <T.Group
                    position={[side * 0.18, w.y, w.z]}
                    rotation={[0, side * w.spread, side * w.tilt]}
                    scale={[side * w.size, w.size, w.size]}
                    oncreate={(ref) => {
                        ref.userData.base = side * w.spread;
                        ref.userData.side = side;
                        wingGroups.push(ref);
                    }}
                >
                    <T.Mesh geometry={wingGeometry} material={feathers} castShadow />
                </T.Group>
            {/each}
        {/each}

        <!-- The faces -->
        <T.Group position.y={2.48}>
            {#if creature.id === 'lion'}
                <T.Mesh material={mane} position={[0, 0, -0.05]} scale={[1, 1.05, 0.8]}>
                    <T.IcosahedronGeometry args={[0.46, 2]} />
                </T.Mesh>
                <T.Mesh material={tawny} position.z={0.14}>
                    <T.SphereGeometry args={[0.3, 24, 18]} />
                </T.Mesh>
                <T.Mesh material={tawny} position={[0, -0.09, 0.38]} scale={[1, 0.8, 0.9]}>
                    <T.SphereGeometry args={[0.15, 16, 12]} />
                </T.Mesh>
                <T.Mesh material={dark} position={[0, -0.02, 0.51]}>
                    <T.SphereGeometry args={[0.045, 8, 8]} />
                </T.Mesh>
                {#each [-1, 1] as s}
                    <T.Mesh material={tawny} position={[s * 0.2, 0.25, 0.08]}>
                        <T.SphereGeometry args={[0.07, 10, 8]} />
                    </T.Mesh>
                {/each}
            {:else if creature.id === 'calf'}
                <T.Mesh material={hide} scale={[0.85, 1, 1.15]}>
                    <T.SphereGeometry args={[0.3, 24, 18]} />
                </T.Mesh>
                <T.Mesh material={hide} position={[0, -0.14, 0.3]} scale={[1, 0.75, 1]}>
                    <T.SphereGeometry args={[0.18, 16, 12]} />
                </T.Mesh>
                {#each [-1, 1] as s}
                    <T.Mesh material={horn} position={[s * 0.3, 0.2, 0]} rotation={[0, 0, s * -0.6]}>
                        <T.TorusGeometry args={[0.2, 0.04, 8, 16, Math.PI * 0.75]} />
                    </T.Mesh>
                    <T.Mesh material={hide} position={[s * 0.33, 0.05, -0.05]} rotation.z={s * 1.2} scale={[1, 0.5, 0.3]}>
                        <T.SphereGeometry args={[0.1, 10, 8]} />
                    </T.Mesh>
                {/each}
            {:else if creature.id === 'man'}
                <T.Mesh material={skin}>
                    <T.SphereGeometry args={[0.24, 24, 18]} />
                </T.Mesh>
                <T.Mesh material={hair} position={[0, 0.06, -0.04]} scale={[1.08, 1, 1.08]}>
                    <T.SphereGeometry args={[0.25, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
                </T.Mesh>
            {:else}
                <T.Mesh material={plume} scale={[0.9, 1, 1.05]}>
                    <T.SphereGeometry args={[0.26, 24, 18]} />
                </T.Mesh>
                <T.Mesh material={beak} position={[0, -0.04, 0.32]} rotation.x={Math.PI / 2 + 0.35}>
                    <T.ConeGeometry args={[0.08, 0.26, 12]} />
                </T.Mesh>
                {#each [-1, 1] as s}
                    <T.Mesh material={dark} position={[s * 0.13, 0.06, 0.2]}>
                        <T.SphereGeometry args={[0.03, 8, 8]} />
                    </T.Mesh>
                {/each}
            {/if}
        </T.Group>
    </T.Group>
{/each}
