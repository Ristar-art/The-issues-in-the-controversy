<script>
    // The innumerable company round about (Revelation 5:11). Ten thousand
    // times ten thousand is not a count anyone renders, so the ranks are
    // banked thick enough to read as a multitude, rising away like the tiers
    // of an amphitheatre into cloud. One instanced draw call carries the lot.
    import { T } from '@threlte/core';
    import * as THREE from 'three';
    import { mergeGeometries, standingRobe, wing } from './shapes.js';
    import { featherTexture, linenTexture } from './textures.js';

    const INNER = 30;
    const OUTER = 92;
    const RISE = 0.42;

    /** Height of the tier at a given radius. */
    const tier = (/** @type {number} */ r) => Math.max(0, r - INNER) * RISE;

    const body = mergeGeometries([
        standingRobe(10).toNonIndexed(),
        new THREE.SphereGeometry(0.22, 8, 6).translate(0, 2.42, 0).toNonIndexed()
    ]);

    /** @type {{ x: number, y: number, z: number, angle: number, scale: number }[]} */
    const places = [];
    let ring = 0;
    for (let r = INNER + 1.5; r <= OUTER; r += 2.6, ring++) {
        const perRing = Math.round(r * 1.7);
        for (let i = 0; i < perRing; i++) {
            // Jitter on both axes, or the ranks read as a wire grid.
            const angle = (i / perRing) * Math.PI * 2 + (ring % 2 ? Math.PI / perRing : 0) + (Math.random() - 0.5) * 0.02;
            const radius = r + (Math.random() - 0.5) * 0.6;
            places.push({
                x: Math.sin(angle) * radius,
                z: Math.cos(angle) * radius,
                y: tier(r - 1.3),
                angle,
                scale: 0.9 + Math.random() * 0.2
            });
        }
    }

    const linen = linenTexture();
    linen.repeat.set(2, 1);
    const raiment = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: linen,
        roughness: 0.75,
        emissive: 0xfff4e2,
        emissiveIntensity: 0.04
    });
    const company = new THREE.InstancedMesh(body, raiment, places.length);

    // Wings, folded behind the shoulders, on the same instances.
    const wings = new THREE.InstancedMesh(
        wing(),
        new THREE.MeshStandardMaterial({
            map: featherTexture(),
            alphaTest: 0.5,
            side: THREE.DoubleSide,
            roughness: 0.8,
            emissive: 0xfff4e2,
            emissiveIntensity: 0.04
        }),
        places.length * 2
    );

    const dummy = new THREE.Object3D();
    const wingLocal = [-1, 1].map((side) =>
        new THREE.Matrix4().compose(
            new THREE.Vector3(side * 0.15, 1.45, -0.28),
            new THREE.Quaternion().setFromEuler(new THREE.Euler(0, side * 0.9, side * 0.22)),
            new THREE.Vector3(side * 0.5, 0.5, 0.5)
        )
    );
    const placed = new THREE.Matrix4();
    const tint = new THREE.Color();
    places.forEach((place, i) => {
        dummy.position.set(place.x, place.y, place.z);
        dummy.rotation.set(0, place.angle + Math.PI, 0);
        dummy.scale.setScalar(place.scale);
        dummy.updateMatrix();
        company.setMatrixAt(i, dummy.matrix);
        wingLocal.forEach((local, s) => wings.setMatrixAt(i * 2 + s, placed.multiplyMatrices(dummy.matrix, local)));
        // A little warmth nearer the throne, cooler further out.
        const warmth = 1 - Math.min(1, (Math.hypot(place.x, place.z) - INNER) / (OUTER - INNER));
        tint.setRGB(1, 0.96 + warmth * 0.04, 0.9 + (1 - warmth) * 0.1);
        company.setColorAt(i, tint);
    });
    for (const mesh of [company, wings]) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.frustumCulled = false;
        mesh.receiveShadow = true;
    }
    if (company.instanceColor) company.instanceColor.needsUpdate = true;

    // The tiers they stand on: a stepped bank of white stone, turned in one piece.
    /** @type {THREE.Vector2[]} */
    const profile = [new THREE.Vector2(INNER - 2, 0)];
    for (let r = INNER; r <= OUTER + 3; r += 2.6) {
        const y = tier(r - 1.3);
        profile.push(new THREE.Vector2(r - 2.6, y), new THREE.Vector2(r, y));
    }
    profile.push(new THREE.Vector2(OUTER + 6, tier(OUTER)), new THREE.Vector2(OUTER + 6, -1));
    const terraces = new THREE.LatheGeometry(profile, 160);
    const stone = new THREE.MeshStandardMaterial({ color: 0xf1ebdf, roughness: 0.55, side: THREE.DoubleSide });
</script>

<T.Mesh geometry={terraces} material={stone} receiveShadow />
<T is={company} />
<T is={wings} />
