/**
 * The fade-up every study page uses as a section comes into view. It was
 * copied into each page while there was one page per study; the dragon study
 * is four pages, so it lives here now.
 * @param {HTMLElement} node
 */
export function reveal(node) {
	if (typeof window === 'undefined') return;
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduce) {
		node.classList.add('is-in');
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-in');
					io.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);
	return {
		destroy() {
			io.disconnect();
		}
	};
}
