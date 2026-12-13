<script>
    // The four and twenty elders (Revelation 4:4): seated on golden seats in
    // a ring round about the throne, clothed in white, crowned in gold.
    //
    // Each part of an elder and his seat is one instanced mesh, so the whole
    // ring is a handful of draw calls rather than two hundred.
    import { T } from '@threlte/core';
    import * as THREE from 'three';
    import { archShape, crown, extrude, seatedRobe } from './shapes.js';
    import { linenTexture } from './textures.js';

    let { gold } = $props();

    const COUNT = 24;
    const RADIUS = 17.5;

    const linen = linenTexture();
    linen.repeat.set(3, 2);
    const raiment = new THREE.MeshPhysicalMaterial({
        color: 0xfbf8f1,
        map: linen,
        roughness: 0.7,
        sheen: 1,
        sheenColor: new THREE.Color(0xfff4e0)
    });
    const cushion = new THREE.MeshStandardMaterial({ color: 0xe8e0cf, roughness: 0.85 });
    const skin = new THREE.MeshStandardMaterial({ color: 0xd8a682, roughness: 0.6 });
    const silver = new THREE.MeshStandardMaterial({ color: 0xe9e6e0, roughness: 0.9 });

    /** @type {{ geometry: THREE.BufferGeometry, material: THREE.Material, local: THREE.Matrix4 }[]} */
    const parts = [];
    /**
     * @param {THREE.BufferGeometry} geometry @param {THREE.Material} material
     * @param {[number, number, number]} position @param {[number, number, number]} [rotation] @param {number} [scale]
     */
    function part(geometry, material, position, rotation = [0, 0, 0], scale = 1) {
        const local = new THREE.Matrix4().compose(
            new THREE.Vector3(...position),
            new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
            new THREE.Vector3(scale, scale, scale)
        );
        parts.push({ geometry, material, local });
    }

    // The seat: a gold frame with a pointed back and a cushioned panel.
    part(new THREE.BoxGeometry(1.5, 0.85, 1.35), gold, [0, 0.42, 0]);
    part(extrude(archShape(1.5, 1.6, 0.8), 0.18, 0.04), gold, [0, 0.8, -0.62]);
    part(extrude(archShape(1.1, 1.35, 0.55), 0.2, 0.02), cushion, [0, 0.9, -0.55]);
    for (const side of [-1, 1]) {
        part(new THREE.CylinderGeometry(0.07, 0.07, 1.6, 10), gold, [side * 0.72, 1.65, -0.6]);
        part(new THREE.SphereGeometry(0.1, 12, 10), gold, [side * 0.72, 2.5, -0.6]);
    }

    // The elder: robed, white-haired and bearded, crowned.
    part(seatedRobe(), raiment, [0, 0.02, 0.05]);
    part(new THREE.SphereGeometry(0.22, 20, 16), skin, [0, 2.15, 0.08]);
    part(new THREE.SphereGeometry(0.235, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.6), silver, [0, 2.18, 0.04]);
    part(new THREE.ConeGeometry(0.16, 0.42, 14), silver, [0, 1.92, 0.22], [Math.PI, 0, 0]);
    part(crown(), gold, [0, 2.36, 0.06]);

    const meshes = parts.map(({ geometry, material, local }) => {
        const mesh = new THREE.InstancedMesh(geometry, material, COUNT);
        const placed = new THREE.Matrix4();
        for (let i = 0; i < COUNT; i++) {
            const angle = (i / COUNT) * Math.PI * 2 + Math.PI / COUNT;
            const seat = new THREE.Object3D();
            seat.position.set(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS);
            seat.lookAt(0, 0, 0);
            seat.scale.setScalar(1.25);
            seat.updateMatrix();
            mesh.setMatrixAt(i, placed.multiplyMatrices(seat.matrix, local));
        }
        mesh.instanceMatrix.needsUpdate = true;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.computeBoundingSphere();
        return mesh;
    });
</script>

{#each meshes as mesh}
    <T is={mesh} />
{/each}
