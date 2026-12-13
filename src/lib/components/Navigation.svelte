<script lang="ts">
    import { onMount } from 'svelte';
    import { page } from '$app/stores';

    type NavChild = { href: string; label: string };
    // A dropdown is a set of titled columns rather than one flat list, so the
    // destinations read as collections instead of six equal siblings.
    type NavSection = { title: string; items: NavChild[] };
    type NavLink = { href: string; label: string; sections?: NavSection[] };

    let { landing = false } = $props();
    // Pages whose full-screen hero photo runs up under the bar: there the bar
    // stays a see-through veil until the page is scrolled. Add a route here
    // when its page takes a full-screen hero. Prefix match, so `/seals` also
    // covers `/seals/<slug>`.
    const HERO_ROUTES = [
        '/faoundations', '/the-kingdom', '/the-beast', '/the-false-prophet',
        '/the-dragon', '/the-little-book', '/the-144000', '/temple-measured', '/the-two-witnesses',
        '/seals', '/seventh-seal', '/beast', '/videos'
    ];
    let heroPage = $derived(
        landing || HERO_ROUTES.some((route) => $page.url.pathname.startsWith(route))
    );
    let isOpen = $state(false);
    let visible = $state(true);
    let scrolled = $state(false);
    let theme = $state<'dark' | 'light'>('dark');
    // Label of the desktop dropdown currently open, and of the expanded group
    // in the mobile sheet. Null means everything is collapsed.
    let openGroup = $state<string | null>(null);
    let openMobileGroup = $state<string | null>(null);
    let navEl = $state<HTMLElement | null>(null);
    let lastY = 0;
    const THRESHOLD = 8;

    const navLinks: NavLink[] = [
        { href: '/', label: 'Home' },
        { href: '/faoundations', label: 'Faoundations' },
        {
            href: '/topics',
            label: 'Explore',
            sections: [
                {
                    title: 'Studies',
                    items: [
                        { href: '/the-kingdom', label: 'The Kingdom' },
                        { href: '/overview', label: 'Overview' },
                        { href: '/symbols', label: 'Symbols' },
                        // { href: '/scene/revelation-4', label: 'Throne Room' },
                        { href: '/churches', label: 'The 7 Churches' }
                    ]
                },
                {
                    title: "Christ's Kingdom",
                    items: [
                        { href: '/seals', label: 'The 7 Seals' },
                        { href: '/seventh-seal', label: 'The 7th Seal' },
                        { href: '/flashbacks', label: 'Flashbacks' },
                        { href: '/the-144000', label: 'The 144,000' },
                        { href: '/the-little-book', label: 'The Little Book' },
                        { href: '/temple-measured', label: 'The Temple Measured' },
                        { href: '/the-two-witnesses', label: 'The Two Witnesses' },
                    ]
                },
                {
                    title: "Beast's Kingdom",
                    items: [
                        { href: '/the-dragon', label: 'The Dragon' },
                        // { href: '/the-beast', label: 'The Beast' },
                        // { href: '/the-false-prophet', label: 'The False Prophet'},
                        // { href: '/666', label: '666'}

                    ]
                }
            ]
        },
        { href: '/videos', label: 'Videos' },
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
                { href: '/community', label: 'Community' }

    ];

    let pathname = $derived($page.url.pathname);
    function isActive(href: string) {
        if (href === '/') return pathname === '/';
        return pathname === href || pathname.startsWith(href + '/');
    }
    function childLinks(link: NavLink): NavChild[] {
        return link.sections?.flatMap((s) => s.items) ?? [];
    }
    // A group reads as active whenever the route sits on any of its children,
    // whichever section that child happens to live in.
    function isGroupActive(link: NavLink) {
        const kids = childLinks(link);
        return kids.length ? kids.some((c) => isActive(c.href)) : isActive(link.href);
    }

    function toggle() { isOpen = !isOpen; }

    function toggleGroup(label: string) {
        openGroup = openGroup === label ? null : label;
    }
    function toggleMobileGroup(label: string) {
        openMobileGroup = openMobileGroup === label ? null : label;
    }
    function closeGroup() { openGroup = null; }

    function toggleTheme() {
        theme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-doc-theme', theme);
        try { localStorage.setItem('doc-theme', theme); } catch (e) { /* ignore */ }
    }

    onMount(() => {
        theme = document.documentElement.getAttribute('data-doc-theme') === 'light' ? 'light' : 'dark';
        lastY = window.scrollY;
        scrolled = lastY > 12;

        let scrollRaf = 0;
        function onScroll() {
            const y = window.scrollY;
            const dy = y - lastY;
            if (Math.abs(dy) >= THRESHOLD) {
                if (y <= 0) visible = true;
                else if (dy < 0) visible = true;
                else { visible = false; isOpen = false; openGroup = null; }
                lastY = y;
            }
            if (!scrollRaf) {
                scrollRaf = requestAnimationFrame(() => {
                    scrollRaf = 0;
                    scrolled = window.scrollY > 12;
                });
            }
        }
        // Dismiss the dropdown the way a menu is expected to dismiss: Escape,
        // or a click that lands anywhere outside the bar.
        function onKeydown(e: KeyboardEvent) {
            if (e.key === 'Escape') { openGroup = null; openMobileGroup = null; }
        }
        function onPointerDown(e: PointerEvent) {
            if (openGroup && navEl && !navEl.contains(e.target as Node)) openGroup = null;
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('keydown', onKeydown);
        document.addEventListener('pointerdown', onPointerDown);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('keydown', onKeydown);
            document.removeEventListener('pointerdown', onPointerDown);
        };
    });
</script>

<nav
    bind:this={navEl}
    class="doc-nav doc-nav--landing"
    class:doc-nav--hero={heroPage && !scrolled}
    class:doc-nav--hidden={!visible}
>
    <div class="doc-nav__inner">
        <a href="/" class="doc-nav__logo" aria-label="Home">
            <img src="/favicon.jpg" alt="The Endgame of Heaven" />
        </a>

        <div class="doc-nav__links">
            {#each navLinks as link}
                {#if link.sections}
                    <!-- Opens on hover for pointers, on click/Enter for
                         keyboard and touch, where hover never fires. -->
                    <div
                        class="doc-nav__group"
                        role="presentation"
                        on:mouseenter={() => (openGroup = link.label)}
                        on:mouseleave={closeGroup}
                    >
                        <button
                            type="button"
                            class="doc-nav__link doc-nav__trigger"
                            class:is-active={isGroupActive(link)}
                            aria-expanded={openGroup === link.label}
                            aria-haspopup="true"
                            on:click={() => toggleGroup(link.label)}
                        >
                            {link.label}
                            <svg
                                class="doc-nav__caret"
                                class:is-open={openGroup === link.label}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6" />
                            </svg>
                        </button>

                        {#if openGroup === link.label}
                            <div class="doc-nav__menu">
                                {#each link.sections as section}
                                    <div class="doc-nav__menucol">
                                        <p class="doc-nav__menutitle">{section.title}</p>
                                        {#each section.items as child}
                                            <a
                                                href={child.href}
                                                class="doc-nav__menuitem"
                                                class:is-active={isActive(child.href)}
                                                aria-current={isActive(child.href) ? 'page' : undefined}
                                                on:click={closeGroup}
                                            >
                                                {child.label}
                                            </a>
                                        {/each}
                                    </div>
                                {/each}
                            </div>
                        {/if}
                    </div>
                {:else}
                    <a
                        href={link.href}
                        class="doc-nav__link"
                        class:is-active={isActive(link.href)}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                    >
                        {link.label}
                    </a>
                {/if}
            {/each}
        </div>

        <div class="doc-nav__actions">
            <!-- <a href="/topics" class="doc-nav__search">Topics</a> -->
            <button
                class="doc-nav__theme"
                on:click={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
                {#if theme === 'dark'}
                    <!-- sun -->
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <circle cx="12" cy="12" r="4" stroke-width="1.6" />
                        <path stroke-linecap="round" stroke-width="1.6" d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M18.01 18.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M18.01 5.99l1.77-1.77" />
                    </svg>
                {:else}
                    <!-- moon -->
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                    </svg>
                {/if}
            </button>
            <button
                class="doc-nav__burger"
                on:click={toggle}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    {#if isOpen}
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
                    {:else}
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
                    {/if}
                </svg>
            </button>
        </div>
    </div>

    {#if isOpen}
        <div class="doc-nav__mobile">
            {#each navLinks as link}
                {#if link.sections}
                    <button
                        type="button"
                        class="doc-nav__mobiletrigger"
                        class:is-active={isGroupActive(link)}
                        aria-expanded={openMobileGroup === link.label}
                        on:click={() => toggleMobileGroup(link.label)}
                    >
                        {link.label}
                        <svg
                            class="doc-nav__caret"
                            class:is-open={openMobileGroup === link.label}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            aria-hidden="true"
                        >
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6" />
                        </svg>
                    </button>
                    {#if openMobileGroup === link.label}
                        <div class="doc-nav__mobilesub">
                            {#each link.sections as section}
                                <p class="doc-nav__mobilesubtitle">{section.title}</p>
                                {#each section.items as child}
                                    <a
                                        href={child.href}
                                        on:click={toggle}
                                        class:is-active={isActive(child.href)}
                                        aria-current={isActive(child.href) ? 'page' : undefined}
                                    >
                                        {child.label}
                                    </a>
                                {/each}
                            {/each}
                        </div>
                    {/if}
                {:else}
                    <a
                        href={link.href}
                        on:click={toggle}
                        class:is-active={isActive(link.href)}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                    >
                        {link.label}
                    </a>
                {/if}
            {/each}
        </div>
    {/if}
</nav>

<style>
    .doc-nav {
        position: fixed;
        top: 0; left: 0; right: 0;
        z-index: 50;
        /* border-bottom: 1px solid transparent; */
        background: var(--doc-nav-bg);
        backdrop-filter: blur(14px) saturate(1.1);
        -webkit-backdrop-filter: blur(14px) saturate(1.1);
        transition: transform 0.4s ease, background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease;
    }
    /* Every page now wears the landing page's palette, so the bar does too,
       instead of the
       site-wide one: the purple section ground in the dark theme, the gold
       ground with its darkened text tones in the light theme. Mirrors the
       --sec-* / light-theme values in src/routes/+page.svelte - keep the two
       in step. Everything below reads these variables, so the dropdown and
       the mobile sheet follow along. */
    .doc-nav--landing {
        --doc-nav-bg: rgba(20, 8, 54, 0.86);
        --doc-nav-veil: rgba(20, 8, 54, 0.6);
        --doc-nav-mobile-bg: rgba(20, 8, 54, 0.97);
    }
    :global(:root[data-doc-theme='light']) .doc-nav--landing {
        --doc-nav-bg: rgba(243, 207, 122, 0.9);
        --doc-nav-veil: rgba(243, 207, 122, 0.74);
        --doc-nav-mobile-bg: rgba(243, 207, 122, 0.98);
        --doc-ink: #1f1608;
        --doc-muted: #3f3420;
        --doc-dim: #5c4a26;
        --doc-ember: #7a3410;
        --doc-ember-soft: #6a2c0c;
        --doc-line: rgba(31, 22, 8, 0.28);
        --doc-line-soft: rgba(31, 22, 8, 0.16);
    }
    /* Transparent cinematic veil — only over the landing hero at the top */
    .doc-nav--hero {
        background: linear-gradient(to bottom, var(--doc-nav-veil), transparent);
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        border-bottom-color: transparent;
    }
    .doc-nav--hidden { transform: translateY(-100%); }

    .doc-nav__inner {
        max-width: 80rem;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.9rem clamp(1.5rem, 5vw, 3.5rem);
    }

    .doc-nav__logo { display: inline-flex; align-items: center; }
    .doc-nav__logo img {
        width: 3.4rem; height: auto; border-radius: 4px;
        filter: contrast(1.05);
    }

    /* Gaps ease in as the type grows — larger labels need proportionally less
       space between them, and it keeps the row inside the 900px breakpoint. */
    .doc-nav__links { display: none; align-items: center; gap: clamp(1.25rem, 2.4vw, 2.25rem); }
    @media (min-width: 900px) { .doc-nav__links { display: flex; } }

    /* Every nav link shares one treatment — Home included. Sized to sit at
       the same optical weight the serif Home link used to carry: uppercase
       mono has a shorter cap height than Newsreader at the same px, so it
       takes ~1.125rem to read as large as the old 1.25rem serif. Tracking is
       eased off from 0.26em because it compounds badly at this size. */
    .doc-nav__link {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 1.125rem;
        font-weight: 500;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-muted);
        text-decoration: none;
        border-bottom: 1px solid transparent;
        padding-bottom: 2px;
        line-height: 1;
        transition: color 0.3s ease, border-color 0.3s ease;
    }
    .doc-nav__link:hover { color: var(--doc-ember-soft); }

    /* Active-route indicator — applies to whichever link matches the path */
    .doc-nav__link.is-active {
        color: var(--doc-ember-soft);
        border-bottom-color: var(--doc-ember);
    }

    /* ---------- Dropdown group ---------- */
    /* The vertical padding (cancelled by an equal negative margin) widens the
       hover target so the pointer can cross the gap into the menu without it
       closing underneath them. */
    .doc-nav__group {
        position: relative;
        display: inline-flex;
        padding-block: 0.9rem;
        margin-block: -0.9rem;
    }
    .doc-nav__trigger {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        background: none;
        border: none;
        border-bottom: 1px solid transparent;
        cursor: pointer;
        padding: 0 0 2px;
    }
    .doc-nav__caret {
        width: 0.85em;
        height: 0.85em;
        opacity: 0.7;
        transition: transform 0.3s ease;
    }
    .doc-nav__caret.is-open { transform: rotate(180deg); }

    /* Anchored to the trigger's left edge rather than centred on it: at the
       900px breakpoint a panel this wide, centred, would hang off the left of
       the viewport. Growing rightwards keeps it on screen at every width. */
    .doc-nav__menu {
        position: absolute;
        top: 100%;
        left: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(9.5rem, max-content);
        gap: 0 0.75rem;
        max-width: min(48rem, calc(100vw - 2rem));
        padding: 1rem 0.75rem 1.15rem;
        background: var(--doc-nav-mobile-bg);
        backdrop-filter: blur(14px) saturate(1.1);
        -webkit-backdrop-filter: blur(14px) saturate(1.1);
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        box-shadow: 0 18px 40px var(--doc-shadow);
        z-index: 5;
        animation: docMenuIn 0.18s ease-out;
    }
    @keyframes docMenuIn {
        from { opacity: 0; transform: translateY(-6px); }
        to { opacity: 1; transform: translateY(0); }
    }

    /* ---------- Grouped columns ---------- */
    .doc-nav__menucol {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }
    /* A hairline under each heading separates the collections without needing
       vertical rules, which would collide with the items' active indicator. */
    .doc-nav__menutitle {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.625rem;
        font-weight: 500;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-dim);
        margin: 0 0 0.45rem;
        padding: 0 0.75rem 0.5rem;
        border-bottom: 1px solid var(--doc-line-soft);
        white-space: nowrap;
    }
    .doc-nav__menuitem {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        font-weight: 500;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--doc-muted);
        text-decoration: none;
        padding: 0.55rem 0.75rem;
        border-left: 2px solid transparent;
        transition: color 0.25s ease, background 0.25s ease, border-color 0.25s ease;
    }
    .doc-nav__menuitem:hover {
        color: var(--doc-ember-soft);
        background: var(--doc-line-soft);
        border-left-color: var(--doc-ember);
    }
    .doc-nav__menuitem.is-active {
        color: var(--doc-ember);
        border-left-color: var(--doc-ember);
    }

    .doc-nav__actions { display: flex; align-items: center; gap: 1.25rem; }
    .doc-nav__search {
        display: none;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        /* Nudged up with the links so the chip doesn't read as a leftover from
           the old scale, but kept below them so it stays a secondary action. */
        font-size: 0.8125rem;
        font-weight: 500;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-ink);
        text-decoration: none;
        border: 1px solid var(--doc-line);
        padding: 0.55rem 1rem;
        border-radius: 2px;
        transition: border-color 0.3s ease, color 0.3s ease;
    }
    @media (min-width: 640px) { .doc-nav__search { display: inline-flex; } }
    .doc-nav__search:hover { border-color: var(--doc-ember); color: var(--doc-ember-soft); }

    .doc-nav__theme {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2.4rem;
        height: 2.4rem;
        border: 1px solid var(--doc-line);
        border-radius: 999px;
        background: none;
        cursor: pointer;
        color: var(--doc-ink);
        transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
    }
    .doc-nav__theme:hover { border-color: var(--doc-ember); color: var(--doc-ember-soft); transform: rotate(-12deg); }
    .doc-nav__theme svg { width: 1.15rem; height: 1.15rem; }

    .doc-nav__burger {
        display: inline-flex;
        background: none; border: none; cursor: pointer;
        color: var(--doc-ink);
        padding: 0.25rem;
    }
    .doc-nav__burger svg { width: 1.6rem; height: 1.6rem; }
    @media (min-width: 900px) { .doc-nav__burger { display: none; } }

    .doc-nav__mobile {
        background: var(--doc-nav-mobile-bg);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border-top: 1px solid var(--doc-line);
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding: 1rem clamp(1.5rem, 5vw, 3.5rem) 1.5rem;
    }
    .doc-nav__mobile a {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-muted);
        text-decoration: none;
        padding: 0.6rem 0;
        border-bottom: 1px solid var(--doc-line-soft);
        transition: color 0.3s ease;
    }
    .doc-nav__mobile a:hover { color: var(--doc-ember-soft); }
    .doc-nav__mobile a.is-active { color: var(--doc-ember); }

    /* Mobile has no hover, so the group expands in place instead. */
    .doc-nav__mobiletrigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: var(--doc-muted);
        background: none;
        border: none;
        border-bottom: 1px solid var(--doc-line-soft);
        padding: 0.6rem 0;
        cursor: pointer;
        transition: color 0.3s ease;
    }
    .doc-nav__mobiletrigger:hover { color: var(--doc-ember-soft); }
    .doc-nav__mobiletrigger.is-active { color: var(--doc-ember); }

    .doc-nav__mobilesub {
        display: flex;
        flex-direction: column;
        padding-left: 1rem;
        border-left: 1px solid var(--doc-line);
        margin: 0.25rem 0 0.5rem 0.25rem;
    }
    .doc-nav__mobilesub a {
        font-size: 0.6875rem;
        color: var(--doc-dim);
        border-bottom: none;
        padding: 0.55rem 0;
    }
    /* The sheet is one narrow column, so the groups stack instead of sitting
       side by side — same headings, read top to bottom. */
    .doc-nav__mobilesubtitle {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.5625rem;
        font-weight: 500;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: var(--doc-dim);
        opacity: 0.7;
        margin: 0.7rem 0 0.15rem;
    }
    .doc-nav__mobilesubtitle:first-child { margin-top: 0.2rem; }
</style>
