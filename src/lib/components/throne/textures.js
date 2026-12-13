// Procedural textures for the throne room. Every surface is painted onto a
// canvas at load, so the scene ships no image assets and stays one request.

import * as THREE from 'three';

/** @param {number} w @param {number} [h] */
function canvas(w, h = w) {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	return /** @type {[HTMLCanvasElement, CanvasRenderingContext2D]} */ ([c, c.getContext('2d')]);
}

/** @param {HTMLCanvasElement} c @param {boolean} [color] */
function toTexture(c, color = true) {
	const texture = new THREE.CanvasTexture(c);
	if (color) texture.colorSpace = THREE.SRGBColorSpace;
	texture.anisotropy = 8;
	return texture;
}

/**
 * A jagged line, split recursively — the same midpoint displacement the
 * live lightning uses, flattened onto the canvas.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x1 @param {number} y1 @param {number} x2 @param {number} y2
 * @param {number} spread @param {number} depth
 */
function crack(ctx, x1, y1, x2, y2, spread, depth) {
	if (depth === 0) {
		ctx.lineTo(x2, y2);
		return;
	}
	const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * spread;
	const my = (y1 + y2) / 2 + (Math.random() - 0.5) * spread;
	crack(ctx, x1, y1, mx, my, spread / 2, depth - 1);
	crack(ctx, mx, my, x2, y2, spread / 2, depth - 1);
}

/**
 * The sea of glass: pale crystal laid in tiles, rings of light spreading
 * from the throne, and lightning running through it.
 */
export function seaTexture() {
	const size = 2048;
	const [c, ctx] = canvas(size);
	const mid = size / 2;

	const base = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid);
	base.addColorStop(0, '#fffaf0');
	base.addColorStop(0.18, '#dff4fb');
	base.addColorStop(0.55, '#a9d6ea');
	base.addColorStop(1, '#e9f3f6');
	ctx.fillStyle = base;
	ctx.fillRect(0, 0, size, size);

	// Diamond tiles, as the crystal is laid.
	ctx.strokeStyle = 'rgba(255,255,255,0.28)';
	ctx.lineWidth = 1.5;
	for (let i = -size; i < size * 2; i += 64) {
		ctx.beginPath();
		ctx.moveTo(i, 0);
		ctx.lineTo(i + size, size);
		ctx.moveTo(i, 0);
		ctx.lineTo(i - size, size);
		ctx.stroke();
	}

	// Rings round about the throne.
	ctx.lineWidth = 3;
	for (let r = 120; r < mid; r += 70 + Math.random() * 40) {
		ctx.strokeStyle = `rgba(255,255,255,${0.75 - r / mid * 0.5})`;
		ctx.shadowColor = '#ffffff';
		ctx.shadowBlur = 18;
		ctx.beginPath();
		ctx.arc(mid, mid, r, 0, Math.PI * 2);
		ctx.stroke();
	}

	// Rays out from the centre.
	ctx.shadowBlur = 0;
	ctx.lineWidth = 2;
	for (let i = 0; i < 48; i++) {
		const a = (i / 48) * Math.PI * 2;
		ctx.strokeStyle = 'rgba(255,255,255,0.22)';
		ctx.beginPath();
		ctx.moveTo(mid + Math.cos(a) * 110, mid + Math.sin(a) * 110);
		ctx.lineTo(mid + Math.cos(a) * mid, mid + Math.sin(a) * mid);
		ctx.stroke();
	}

	// Lightning crazed through the glass.
	ctx.shadowColor = '#cfe9ff';
	ctx.shadowBlur = 14;
	for (let i = 0; i < 26; i++) {
		const a = Math.random() * Math.PI * 2;
		const r1 = 110 + Math.random() * 80;
		const r2 = r1 + 200 + Math.random() * 520;
		ctx.strokeStyle = `rgba(255,255,255,${0.5 + Math.random() * 0.45})`;
		ctx.lineWidth = 1.2 + Math.random() * 1.6;
		ctx.beginPath();
		const x1 = mid + Math.cos(a) * r1;
		const y1 = mid + Math.sin(a) * r1;
		ctx.moveTo(x1, y1);
		crack(ctx, x1, y1, mid + Math.cos(a + (Math.random() - 0.5) * 0.6) * r2, mid + Math.sin(a + (Math.random() - 0.5) * 0.6) * r2, 160, 7);
		ctx.stroke();
	}

	return toTexture(c);
}

/** A soft round glow — flames, the presence, bloom cards. */
export function glowTexture() {
	const size = 256;
	const [c, ctx] = canvas(size);
	const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
	g.addColorStop(0, 'rgba(255,255,255,1)');
	g.addColorStop(0.18, 'rgba(255,248,225,0.85)');
	g.addColorStop(0.45, 'rgba(255,225,160,0.28)');
	g.addColorStop(1, 'rgba(255,210,140,0)');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, size, size);
	return toTexture(c);
}

/** A tongue of flame, tapering upward. */
export function flameTexture() {
	const [c, ctx] = canvas(128, 256);
	const g = ctx.createRadialGradient(64, 190, 4, 64, 160, 110);
	g.addColorStop(0, 'rgba(255,255,255,1)');
	g.addColorStop(0.25, 'rgba(255,236,170,0.95)');
	g.addColorStop(0.6, 'rgba(255,170,60,0.5)');
	g.addColorStop(1, 'rgba(255,120,20,0)');
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.moveTo(64, 8);
	ctx.bezierCurveTo(110, 110, 112, 200, 64, 246);
	ctx.bezierCurveTo(16, 200, 18, 110, 64, 8);
	ctx.fill();
	return toTexture(c);
}

/** Rays of glory, fanned around the throne. */
export function raysTexture() {
	const size = 1024;
	const [c, ctx] = canvas(size);
	const mid = size / 2;
	ctx.translate(mid, mid);
	for (let i = 0; i < 90; i++) {
		const a = (i / 90) * Math.PI * 2 + Math.random() * 0.03;
		const w = 0.006 + Math.random() * 0.018;
		const len = mid * (0.55 + Math.random() * 0.45);
		const g = ctx.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
		g.addColorStop(0, 'rgba(255,246,215,0.55)');
		g.addColorStop(1, 'rgba(255,230,170,0)');
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.arc(0, 0, len, a - w, a + w);
		ctx.fill();
	}
	return toTexture(c);
}

/** A billow of cloud — overlapping soft lobes, lit from above. */
export function cloudTexture() {
	const size = 512;
	const [c, ctx] = canvas(size);
	for (let i = 0; i < 46; i++) {
		const x = size * (0.2 + Math.random() * 0.6);
		const y = size * (0.35 + Math.random() * 0.35);
		const r = size * (0.08 + Math.random() * 0.16);
		const g = ctx.createRadialGradient(x, y - r * 0.3, 0, x, y, r);
		g.addColorStop(0, 'rgba(255,255,255,0.55)');
		g.addColorStop(0.6, 'rgba(244,240,232,0.25)');
		g.addColorStop(1, 'rgba(230,226,220,0)');
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(x, y, r, 0, Math.PI * 2);
		ctx.fill();
	}
	return toTexture(c);
}

/**
 * A single feather with an eye set in it — "full of eyes within"
 * (Revelation 4:8). Alpha-cut, so a wing reads as feathers, not a card.
 */
export function featherTexture() {
	const [c, ctx] = canvas(128, 512);
	const g = ctx.createLinearGradient(0, 0, 0, 512);
	g.addColorStop(0, '#fbf3e1');
	g.addColorStop(0.6, '#e6d6b4');
	g.addColorStop(1, '#bfa77a');
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.moveTo(64, 4);
	ctx.bezierCurveTo(124, 120, 120, 380, 64, 508);
	ctx.bezierCurveTo(8, 380, 4, 120, 64, 4);
	ctx.fill();
	// A darker edge, so overlapping feathers read one from another.
	ctx.strokeStyle = 'rgba(120,95,60,0.55)';
	ctx.lineWidth = 5;
	ctx.stroke();

	// Barbs.
	ctx.strokeStyle = 'rgba(160,140,110,0.35)';
	ctx.lineWidth = 1;
	for (let y = 30; y < 490; y += 7) {
		ctx.beginPath();
		ctx.moveTo(64, y);
		ctx.lineTo(16, y - 26);
		ctx.moveTo(64, y);
		ctx.lineTo(112, y - 26);
		ctx.stroke();
	}
	ctx.strokeStyle = '#c9b48a';
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.moveTo(64, 20);
	ctx.lineTo(64, 508);
	ctx.stroke();

	eye(ctx, 64, 150, 20);
	return toTexture(c);
}

/** A robe of white linen scattered with eyes set in gold. */
export function eyedRobeTexture() {
	const size = 512;
	const [c, ctx] = canvas(size);
	ctx.fillStyle = '#f4efe4';
	ctx.fillRect(0, 0, size, size);
	// Folds.
	for (let x = 0; x < size; x += 18) {
		ctx.fillStyle = `rgba(150,130,100,${0.04 + Math.random() * 0.06})`;
		ctx.fillRect(x, 0, 6 + Math.random() * 6, size);
	}
	for (let row = 0; row < 7; row++) {
		for (let col = 0; col < 6; col++) {
			eye(ctx, col * 86 + (row % 2) * 43 + 20, row * 74 + 36, 11);
		}
	}
	const texture = toTexture(c);
	texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
	return texture;
}

/** @param {CanvasRenderingContext2D} ctx @param {number} x @param {number} y @param {number} r */
function eye(ctx, x, y, r) {
	ctx.fillStyle = '#c99a2e';
	ctx.beginPath();
	ctx.moveTo(x - r * 1.6, y);
	ctx.quadraticCurveTo(x, y - r * 1.3, x + r * 1.6, y);
	ctx.quadraticCurveTo(x, y + r * 1.3, x - r * 1.6, y);
	ctx.fill();
	ctx.fillStyle = '#2a5d6e';
	ctx.beginPath();
	ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = '#0b0b0d';
	ctx.beginPath();
	ctx.arc(x, y, r * 0.25, 0, Math.PI * 2);
	ctx.fill();
}

/** Woven linen for the elders' and the company's raiment. */
export function linenTexture() {
	const size = 256;
	const [c, ctx] = canvas(size);
	ctx.fillStyle = '#f6f2ea';
	ctx.fillRect(0, 0, size, size);
	for (let x = 0; x < size; x += 10) {
		ctx.fillStyle = `rgba(140,120,95,${0.05 + Math.random() * 0.08})`;
		ctx.fillRect(x, 0, 3 + Math.random() * 5, size);
	}
	const texture = toTexture(c);
	texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
	return texture;
}
