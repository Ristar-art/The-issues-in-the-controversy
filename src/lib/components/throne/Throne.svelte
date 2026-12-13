<script>
    // The dais, the throne set upon it, and the One who sat on it.
    //
    // The figure is seated and robed, and where the face would be there is
    // only light: the chapter gives an appearance — jasper and sardine
    // stone — rather than features, so the scene stops where the text stops.
    import { T, useTask } from '@threlte/core';
    import * as THREE from 'three';
    import { archShape, extrude, seatedRobe } from './shapes.js';
    import { glowTexture, linenTexture } from './textures.js';

    let { gold, reduceMotion = false } = $props();

    // The dais: three steps of crystal over stone, each edged in gold.
    const dais = new THREE.MeshPhysicalMaterial({
        color: 0xeaf4f6,
        roughness: 0.18,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        sheen: 0.4,
        sheenColor: new THREE.Color(0xcfe8ff)
    });
    const steps = [0, 1, 2].map((i) => ({ r: 6.4 - i * 1.3, y: 0.35 + i * 0.7 }));

    // Jasper for the panels, gold for the frame.
    const jasper = new THREE.MeshPhysicalMaterial({
        color: 0xd98a52,
        roughness: 0.25,
        metalness: 0.2,
        clearcoat: 0.8,
        emissive: 0x6b2a10,
        emissiveIntensity: 0.25
    });
    const backFrame = extrude(archShape(4.6, 4.2, 2.6), 0.5);
    const backPanel = extrude(archShape(3.6, 3.8, 2.0), 0.55, 0.03);
    const spire = new THREE.ConeGeometry(0.28, 1.6, 8);
    const pillar = new THREE.CylinderGeometry(0.3, 0.36, 6.6, 16);
    const finial = new THREE.SphereGeometry(0.34, 16, 12);

    const linen = linenTexture();
    linen.repeat.set(3, 2);
    const robe = new THREE.MeshPhysicalMaterial({
        color: 0xfffaf0,
        map: linen,
        roughness: 0.7,
        sheen: 1,
        sheenColor: new THREE.Color(0xfff2d8),
        emissive: 0xfff0d0,
        emissiveIntensity: 0.08
    });
    const figure = seatedRobe();

    const glow = glowTexture();
    const presence = new THREE.SpriteMaterial({
        map: glow,
        color: new THREE.Color(2.4, 2.2, 1.8),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        toneMapped: false
    });
    const halo = new THREE.SpriteMaterial({
        map: glow,
        color: new THREE.Color(1.4, 1.25, 1),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.32
    });

    /** @type {THREE.Sprite | undefined} */ let core = $state();
    /** @type {THREE.PointLight | undefined} */ let light = $state();

    const base = steps[2].y + 0.35;

    useTask(() => {
        if (reduceMotion) return;
        const t = performance.now() / 1000;
        const breath = 1 + Math.sin(t * 1.1) * 0.06;
        core?.scale.setScalar(3.4 * breath);
        if (light) light.intensity = 420 + Math.sin(t * 1.1) * 50;
    });
</script>

<!-- The dais -->
{#each steps as step}
    <T.Mesh material={dais} position.y={step.y} receiveShadow castShadow>
        <T.CylinderGeometry args={[step.r, step.r + 0.15, 0.7, 72]} />
    </T.Mesh>
    <T.Mesh material={gold} position.y={step.y + 0.35} rotation.x={-Math.PI / 2}>
        <T.TorusGeometry args={[step.r, 0.05, 8, 96]} />
    </T.Mesh>
{/each}

<T.Group position.y={base}>
    <!-- The seat -->
    <T.Mesh material={gold} position.y={0.75} castShadow receiveShadow>
        <T.BoxGeometry args={[3.8, 1.5, 3.0]} />
    </T.Mesh>
    <T.Mesh material={jasper} position={[0, 0.75, 1.52]}>
        <T.BoxGeometry args={[3.0, 1.0, 0.06]} />
    </T.Mesh>

    <!-- The back: a pointed arch in gold, inlaid with jasper -->
    <T.Mesh geometry={backFrame} material={gold} position={[0, 1.4, -1.35]} castShadow />
    <T.Mesh geometry={backPanel} material={jasper} position={[0, 1.6, -1.2]} />

    <!-- Towers either side, crowned with spires -->
    {#each [-1, 1] as side}
        <T.Mesh geometry={pillar} material={gold} position={[side * 2.35, 3.3, -1.3]} castShadow />
        <T.Mesh geometry={finial} material={gold} position={[side * 2.35, 6.75, -1.3]} />
        <T.Mesh geometry={spire} material={gold} position={[side * 2.35, 7.7, -1.3]} />
        <!-- Arms of the throne -->
        <T.Mesh material={gold} position={[side * 1.95, 1.95, 0.1]} castShadow>
            <T.BoxGeometry args={[0.5, 0.35, 2.8]} />
        </T.Mesh>
        <T.Mesh material={gold} position={[side * 1.95, 1.95, 1.5]} rotation.z={Math.PI / 2}>
            <T.CylinderGeometry args={[0.26, 0.26, 0.56, 20]} />
        </T.Mesh>
        <T.Mesh material={gold} position={[side * 1.95, 1.2, 1.3]}>
            <T.CylinderGeometry args={[0.16, 0.2, 1.2, 14]} />
        </T.Mesh>
    {/each}
    <T.Mesh geometry={spire} material={gold} position={[0, 9.3, -1.35]} scale={1.3} />
    <T.Mesh geometry={finial} material={gold} position={[0, 8.35, -1.35]} scale={0.8} />

    <!-- The One seated: robe and form, and light where the face would be -->
    <T.Group position={[0, 0.25, 0]} scale={1.6}>
        <T.Mesh geometry={figure} material={robe} castShadow />
        {#each [-1, 1] as side}
            <T.Mesh material={robe} position={[side * 0.46, 1.25, 0.32]} rotation={[-1.1, 0, side * 0.12]}>
                <T.CapsuleGeometry args={[0.13, 0.7, 6, 12]} />
            </T.Mesh>
        {/each}
    </T.Group>

    <T.Sprite bind:ref={core} material={presence} position={[0, 3.75, 0]} scale={3.4} />
    <T.Sprite material={halo} position={[0, 3.6, -0.5]} scale={10} />
    <T.PointLight bind:ref={light} color={0xfff1d4} intensity={420} distance={90} decay={2} position={[0, 3.9, 1.4]} />
</T.Group>
