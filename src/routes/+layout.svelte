<script lang='ts'>
    import HeaderBar from '$lib/components/HeaderBar.svelte';
    import Navigation from '$lib/components/Navigation.svelte';
    import { page } from '$app/stores';
    import "../app.css"
    import FooterSection from '$lib/components/FooterSection.svelte';
    import PathNav from '$lib/components/PathNav.svelte';
    let { children, data } = $props();

    let isAdmin = $derived($page.url.pathname.startsWith('/admin') || $page.url.pathname === '/login');
    let isLanding = $derived($page.url.pathname === '/');
</script>

<svelte:head>
    <!-- Editorial Google Fonts (global) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Antonio:wght@400;500&family=Cinzel:wght@700;900&family=JetBrains+Mono:wght@400;500;700&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Public+Sans:ital,wght@0,300..800;1,400&family=Source+Sans+Pro:wght@300;400;600;700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
</svelte:head>

<main>
    {#if !isAdmin}
    <header>
        {#if !isLanding}<HeaderBar />{/if}
        <Navigation landing={isLanding} />
    </header>
    {/if}

    {@render children()}
    <PathNav />
    <footer>
        <FooterSection footer={data.footer} />
    </footer>
</main>
