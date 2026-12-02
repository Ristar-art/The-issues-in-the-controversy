import { error } from '@sveltejs/kit';
import { getParable, getAspect, getParableNeighbours, PARABLES } from '$lib/data/kingdom-parables.js';

export function load({ params }) {
	const parable = getParable(params.slug);
	if (!parable) throw error(404, 'That parable is not in the study of the kingdom.');

	const { index, previous, next } = getParableNeighbours(parable.slug);

	return {
		parable,
		aspect: getAspect(parable.aspect),
		position: { number: index + 1, total: PARABLES.length },
		previous,
		next
	};
}
