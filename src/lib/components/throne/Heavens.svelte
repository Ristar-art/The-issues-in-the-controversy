<script>
    // The heavens round the room: a sky that brightens toward the throne,
    // banks of cloud, the rays of glory, and the rainbow round about.
    import { T, useTask, useThrelte } from '@threlte/core';
    import * as THREE from 'three';
    import { cloudTexture, raysTexture } from './textures.js';

    let { reduceMotion = false } = $props();

    const { camera } = useThrelte();

    const sky = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
            zenith: { value: new THREE.Color(0x34507a) },
            horizon: { value: new THREE.Color(0xfbf1dc) },
            glory: { value: new THREE.Color(0xfff2c8) }
        },
        vertexShader: /* glsl */ `
            varying vec3 vDir;
            void main() {
                vDir = normalize(position);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: /* glsl */ `
            uniform vec3 zenith;
            uniform vec3 horizon;
            uniform vec3 glory;
            varying vec3 vDir;
            void main() {
                float h = clamp(vDir.y, 0.0, 1.0);
                vec3 col = mix(horizon, zenith, pow(h, 0.55));
                // Brightest where the throne stands against the sky.
                float toward = max(dot(vDir, normalize(vec3(0.0, 0.25, -1.0))), 0.0);
                col += glory * pow(toward, 6.0) * 0.35;
                gl_FragColor = vec4(col, 1.0);
                #include <colorspace_fragment>
            }
        `
    });

    // Banks of cloud: a low ring behind the company, and loose billows above.
    const cloudMap = cloudTexture();
    /** @type {{ position: [number, number, number], scale: number, opacity: number, mat: THREE.SpriteMaterial }[]} */
    const clouds = [];
    for (let i = 0; i < 70; i++) {
        const high = i >= 46;
        const a = Math.random() * Math.PI * 2;
        const r = high ? 40 + Math.random() * 70 : 95 + Math.random() * 60;
        const y = high ? 30 + Math.random() * 40 : 14 + Math.random() * 22;
        const mat = new THREE.SpriteMaterial({
            map: cloudMap,
            transparent: true,
            depthWrite: false,
            opacity: high ? 0.35 + Math.random() * 0.25 : 0.7 + Math.random() * 0.3,
            color: new THREE.Color().setHSL(0.11, 0.35, 0.92 + Math.random() * 0.08),
            rotation: Math.random() * Math.PI * 2,
            fog: false
        });
        clouds.push({
            position: [Math.sin(a) * r, y, Math.cos(a) * r],
            scale: high ? 30 + Math.random() * 30 : 45 + Math.random() * 40,
            opacity: mat.opacity,
            mat
        });
    }

    const rays = new THREE.MeshBasicMaterial({
        map: raysTexture(),
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.55,
        depthWrite: false,
        fog: false
    });

    // The rainbow round about the throne, in sight like unto an emerald:
    // a band drawn in the shader, so its colours bleed into each other.
    const rainbow = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { inner: { value: 0.72 }, strength: { value: 0.9 } },
        vertexShader: /* glsl */ `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: /* glsl */ `
            uniform float inner;
            uniform float strength;
            varying vec2 vUv;
            vec3 spectrum(float t) {
                // Violet within, red without — and leaning to emerald.
                vec3 c = vec3(
                    smoothstep(0.55, 0.95, t) + smoothstep(0.15, 0.0, t) * 0.5,
                    smoothstep(0.1, 0.45, t) * smoothstep(1.0, 0.65, t) * 1.15,
                    smoothstep(0.55, 0.15, t)
                );
                return c;
            }
            void main() {
                float r = length(vUv - 0.5) * 2.0;
                float t = (r - inner) / (1.0 - inner);
                if (t < 0.0 || t > 1.0) discard;
                float edge = smoothstep(0.0, 0.18, t) * smoothstep(1.0, 0.82, t);
                gl_FragColor = vec4(spectrum(t) * 1.4, edge * strength);
            }
        `
    });

    /** @type {THREE.Mesh | undefined} */ let rainbowMesh = $state();
    /** @type {THREE.Mesh | undefined} */ let raysMesh = $state();

    useTask((delta) => {
        // Kept facing the viewer, so it arcs behind the throne from wherever
        // the camera comes to rest.
        rainbowMesh?.quaternion.copy(camera.current.quaternion);
        if (raysMesh) {
            raysMesh.quaternion.copy(camera.current.quaternion);
            if (!reduceMotion) raysMesh.rotateZ((performance.now() / 1000) * 0.02);
        }
        if (!reduceMotion) for (const cloud of clouds) cloud.mat.rotation += delta * 0.004;
    });
</script>

<T.Mesh material={sky} renderOrder={-10}>
    <T.SphereGeometry args={[320, 48, 24]} />
</T.Mesh>

{#each clouds as cloud}
    <T.Sprite material={cloud.mat} position={cloud.position} scale={[cloud.scale, cloud.scale * 0.6, 1]} />
{/each}

<T.Mesh bind:ref={raysMesh} material={rays} position={[0, 8, -2]} renderOrder={-1}>
    <T.PlaneGeometry args={[60, 60]} />
</T.Mesh>

<T.Mesh bind:ref={rainbowMesh} material={rainbow} position={[0, 6.2, -1.5]}>
    <T.PlaneGeometry args={[25, 25]} />
</T.Mesh>
