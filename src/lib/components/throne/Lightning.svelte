<script>
    // "Out of the throne proceeded lightnings and thunderings and voices"
    // (Revelation 4:5). Each bolt is re-forked every time it strikes, from
    // the throne down across the dais and out over the sea of glass.
    import { T, useTask } from '@threlte/core';
    import * as THREE from 'three';

    let { reduceMotion = false } = $props();

    const DEPTH = 6;
    const POINTS = 2 ** DEPTH + 1;
    const ORIGIN = new THREE.Vector3(0, 6.2, 0.4);

    /**
     * Midpoint displacement, written into a flat position array.
     * @param {Float32Array} out @param {THREE.Vector3} a @param {THREE.Vector3} b @param {number} spread
     */
    function fork(out, a, b, spread) {
        const pts = new Array(POINTS);
        pts[0] = a.clone();
        pts[POINTS - 1] = b.clone();
        for (let step = POINTS - 1, s = spread; step > 1; step /= 2, s *= 0.55) {
            for (let i = 0; i < POINTS - 1; i += step) {
                const m = pts[i].clone().lerp(pts[i + step], 0.5);
                m.x += (Math.random() - 0.5) * s;
                m.y += (Math.random() - 0.5) * s * 0.6;
                m.z += (Math.random() - 0.5) * s;
                // Lightning runs over the glass, never through it.
                m.y = Math.max(m.y, 0.06);
                pts[i + step / 2] = m;
            }
        }
        pts.forEach((p, i) => p.toArray(out, i * 3));
    }

    const material = new THREE.LineBasicMaterial({
        color: new THREE.Color(3.2, 3.6, 4.2),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
    });

    const bolts = Array.from({ length: 10 }, () => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(POINTS * 3), 3));
        return {
            line: new THREE.Line(geometry, material.clone()),
            next: Math.random() * 4,
            life: 0
        };
    });

    const end = new THREE.Vector3();
    /** @param {{ line: THREE.Line, life: number }} bolt */
    function strike(bolt) {
        const a = Math.random() * Math.PI * 2;
        const r = 5 + Math.random() * 16;
        end.set(Math.sin(a) * r, 0.06, Math.cos(a) * r);
        const attr = /** @type {THREE.BufferAttribute} */ (bolt.line.geometry.getAttribute('position'));
        fork(/** @type {Float32Array} */ (attr.array), ORIGIN, end, r * 0.45);
        attr.needsUpdate = true;
        bolt.line.geometry.computeBoundingSphere();
        bolt.life = 1;
    }

    /** @type {THREE.PointLight | undefined} */ let flash = $state();

    useTask((delta) => {
        if (reduceMotion) return;
        let lit = 0;
        for (const bolt of bolts) {
            bolt.next -= delta;
            if (bolt.next <= 0) {
                strike(bolt);
                // At intervals rather than on a beat — never a metronome.
                bolt.next = 0.6 + Math.random() * 3.5;
            }
            bolt.life = Math.max(0, bolt.life - delta * 3.2);
            // A flicker while it lives, the way a real stroke restrikes.
            const m = /** @type {THREE.LineBasicMaterial} */ (bolt.line.material);
            m.opacity = bolt.life * (0.55 + Math.random() * 0.45);
            lit = Math.max(lit, bolt.life);
        }
        if (flash) flash.intensity = lit * 260;
    });
</script>

{#each bolts as bolt}
    <T is={bolt.line} frustumCulled={false} />
{/each}
<T.PointLight bind:ref={flash} color={0xcfe6ff} intensity={0} distance={50} decay={2} position={[0, 7, 2]} />
