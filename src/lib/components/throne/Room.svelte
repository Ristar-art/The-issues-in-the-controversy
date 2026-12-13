<script>
    // The throne room of Revelation 4, assembled: camera and light, the sea of
    // glass, and each thing the chapter names, in its place.
    import { T, useTask, useThrelte } from '@threlte/core';
    import { OrbitControls, Sparkles } from '@threlte/extras';
    import { onMount } from 'svelte';
    import * as THREE from 'three';
    import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
    import { THRONE_ELEMENTS } from '$lib/data/revelation-4.js';
    import Company from './Company.svelte';
    import Creatures from './Creatures.svelte';
    import Effects from './Effects.svelte';
    import Elders from './Elders.svelte';
    import Heavens from './Heavens.svelte';
    import Lamps from './Lamps.svelte';
    import Lightning from './Lightning.svelte';
    import Throne from './Throne.svelte';
    import { seaTexture } from './textures.js';

    /** @type {{ reduceMotion?: boolean, onmarkers?: (markers: { id: string, x: number, y: number, visible: boolean }[]) => void }} */
    let { reduceMotion = false, onmarkers = () => {} } = $props();

    const { scene, renderer, camera, size } = useThrelte();

    // Haze rather than darkness: the far ranks recede into light, the way
    // the room is described.
    scene.fog = new THREE.FogExp2(0xe8dcc2, 0.0042);

    // A procedural environment, so the gold and the glass have something to
    // reflect without shipping an HDRI.
    onMount(() => {
        const pmrem = new THREE.PMREMGenerator(/** @type {THREE.WebGLRenderer} */ (renderer));
        const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = env;
        scene.environmentIntensity = 0.45;
        return () => {
            scene.environment = null;
            scene.fog = null;
            env.dispose();
            pmrem.dispose();
        };
    });

    const gold = new THREE.MeshPhysicalMaterial({
        color: 0xe7b24c,
        roughness: 0.2,
        metalness: 1,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2
    });

    // The sea of glass, like unto crystal.
    const seaMap = seaTexture();
    const sea = new THREE.MeshPhysicalMaterial({
        map: seaMap,
        emissiveMap: seaMap,
        emissive: 0xffffff,
        emissiveIntensity: 0.14,
        roughness: 0.06,
        metalness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        iridescence: 0.35,
        envMapIntensity: 1.3
    });

    // -------------------------------------------------------------- hotspots
    const anchors = THRONE_ELEMENTS.map((element) => new THREE.Vector3(...element.anchor));
    const projected = new THREE.Vector3();

    useTask(
        () => {
            const { width, height } = size.current;
            onmarkers(
                THRONE_ELEMENTS.map((element, i) => {
                    projected.copy(anchors[i]).project(camera.current);
                    return {
                        id: element.id,
                        x: (projected.x * 0.5 + 0.5) * width,
                        y: (-projected.y * 0.5 + 0.5) * height,
                        // Behind the camera, or off the edge: don't draw it.
                        visible: projected.z < 1 && Math.abs(projected.x) < 0.92 && Math.abs(projected.y) < 0.92
                    };
                })
            );
        },
        { autoInvalidate: false }
    );
</script>

<T.PerspectiveCamera makeDefault position={[0, 11, 31]} fov={46} near={0.1} far={700}>
    <OrbitControls
        target={[0, 4.5, 0]}
        enableDamping
        dampingFactor={0.06}
        minDistance={12}
        maxDistance={42}
        minPolarAngle={0.45}
        maxPolarAngle={1.5}
        enablePan={false}
        autoRotate={!reduceMotion}
        autoRotateSpeed={0.3}
    />
</T.PerspectiveCamera>

<!-- Light: the throne is the source, the sky fills the rest -->
<T.HemisphereLight args={[0xfff5e2, 0x8fb2cc, 0.75]} />
<T.DirectionalLight
    color={0xfff0d0}
    intensity={2.0}
    position={[6, 34, -16]}
    castShadow
    shadow.mapSize={[2048, 2048]}
    shadow.camera.left={-26}
    shadow.camera.right={26}
    shadow.camera.top={26}
    shadow.camera.bottom={-26}
    shadow.camera.far={90}
    shadow.bias={-0.0004}
    shadow.normalBias={0.03}
/>
<T.DirectionalLight color={0xcfe2ff} intensity={0.6} position={[-20, 12, 30]} />

<Heavens {reduceMotion} />

<T.Mesh material={sea} rotation.x={-Math.PI / 2} receiveShadow>
    <T.CircleGeometry args={[30.5, 128]} />
</T.Mesh>

<Throne {gold} {reduceMotion} />
<Lamps {gold} {reduceMotion} />
<Creatures {gold} {reduceMotion} />
<Elders {gold} />
<Company />
<Lightning {reduceMotion} />

<!-- Motes of light hanging in the air of the room -->
<Sparkles count={260} scale={[44, 18, 44]} position={[0, 9, 0]} size={4} speed={reduceMotion ? 0 : 0.25} opacity={0.8} color={0xffe7a8} />

<Effects />
