// Geometry for the throne room. Figures are turned on a lathe from a
// silhouette, the way a robe hangs, rather than stacked from capsules.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** @param {[number, number][]} points @param {number} [segments] */
const lathe = (points, segments = 32) =>
	new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), segments);

/**
 * A standing figure in a long robe, hem to shoulder. About 2.5 tall with the head.
 * @param {number} [segments]
 */
export function standingRobe(segments = 32) {
	return lathe(
		[
			[0, 0],
			[0.62, 0],
			[0.6, 0.12],
			[0.5, 0.7],
			[0.4, 1.3],
			[0.34, 1.55],
			[0.38, 1.85],
			[0.42, 2.0],
			[0.3, 2.12],
			[0.12, 2.18],
			[0, 2.18]
		],
		segments
	);
}

/**
 * A seated figure: the robe falls from the shoulders over the knees to the
 * floor, so the lap is a slab pushed forward from the torso.
 */
export function seatedRobe() {
	const torso = lathe([
		[0, 0.75],
		[0.48, 0.75],
		[0.42, 1.2],
		[0.36, 1.55],
		[0.42, 1.75],
		[0.3, 1.88],
		[0.12, 1.94],
		[0, 1.94]
	]);
	const lap = new THREE.BoxGeometry(0.92, 0.32, 0.9).translate(0, 0.86, 0.4);
	const drape = lathe(
		[
			[0, 0],
			[0.42, 0],
			[0.4, 0.4],
			[0.38, 0.8],
			[0, 0.8]
		],
		20
	).translate(0, 0, 0.72);
	const merged = mergeGeometries([torso.toNonIndexed(), lap.toNonIndexed(), drape.toNonIndexed()]);
	merged.computeVertexNormals();
	return merged;
}

/** A golden lampstand bowl, turned. About 2.4 tall. */
export function chalice() {
	return lathe(
		[
			[0, 0],
			[0.5, 0],
			[0.48, 0.07],
			[0.22, 0.16],
			[0.1, 0.38],
			[0.08, 1.15],
			[0.18, 1.26],
			[0.18, 1.32],
			[0.08, 1.42],
			[0.08, 1.62],
			[0.22, 1.72],
			[0.44, 1.96],
			[0.52, 2.2],
			[0.48, 2.24],
			[0.4, 2.02],
			[0, 1.96]
		],
		40
	);
}

/**
 * A pointed (gothic) arch as a flat shape, base on y = 0.
 * @param {number} w @param {number} h straight height before the arch springs
 * @param {number} rise height of the arch above the springing line
 */
export function archShape(w, h, rise) {
	const s = new THREE.Shape();
	s.moveTo(-w / 2, 0);
	s.lineTo(w / 2, 0);
	s.lineTo(w / 2, h);
	s.quadraticCurveTo(w / 2, h + rise * 0.7, 0, h + rise);
	s.quadraticCurveTo(-w / 2, h + rise * 0.7, -w / 2, h);
	s.lineTo(-w / 2, 0);
	return s;
}

/** @param {THREE.Shape} shape @param {number} depth @param {number} [bevel] */
export function extrude(shape, depth, bevel = 0.06) {
	const g = new THREE.ExtrudeGeometry(shape, {
		depth,
		bevelEnabled: true,
		bevelThickness: bevel,
		bevelSize: bevel,
		bevelSegments: 2,
		curveSegments: 18
	});
	g.translate(0, 0, -depth / 2);
	return g;
}

/** An open crown: a band with points round its rim. */
export function crown() {
	const parts = [new THREE.CylinderGeometry(0.27, 0.24, 0.16, 20, 1, true).toNonIndexed()];
	for (let i = 0; i < 8; i++) {
		const a = (i / 8) * Math.PI * 2;
		parts.push(
			new THREE.ConeGeometry(0.045, 0.16, 6)
				.translate(Math.sin(a) * 0.27, 0.15, Math.cos(a) * 0.27)
				.toNonIndexed()
		);
	}
	const g = mergeGeometries(parts);
	g.computeVertexNormals();
	return g;
}

/**
 * One wing: a fan of feathers merged into a single geometry, so all
 * twenty-four wings in the room share it.
 */
export function wing() {
	const feathers = [];
	const count = 11;
	for (let i = 0; i < count; i++) {
		const t = i / (count - 1);
		const len = 1.1 + Math.sin(t * Math.PI * 0.9) * 1.9;
		const f = new THREE.PlaneGeometry(0.42, len);
		f.translate(0, len / 2, 0);
		// Fanned out from the root, each a hair behind the last.
		f.rotateZ(-0.15 - t * 1.25);
		f.translate(t * 0.9, t * 0.35, -i * 0.012);
		feathers.push(f);
	}
	return mergeGeometries(feathers);
}

export { mergeGeometries };
