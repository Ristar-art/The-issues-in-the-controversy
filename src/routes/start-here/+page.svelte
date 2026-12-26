<script>
    import Seo from '$lib/components/Seo.svelte';
    import TitleLockup from '$lib/components/TitleLockup.svelte';
    import { READING_PATH } from '$lib/data/reading-path.js';
</script>

<Seo
    title="Start Here"
    description="New to Daniel and Revelation? Seven steps through the studies, in the order that makes them easiest to follow."
    keywords="start here, daniel and revelation for beginners, bible prophecy study order, kingdom lost and restored"
/>

<div class="sh">
    <section class="sh__open">
        <TitleLockup lead="New to this?" word="Start here" />
        <p class="sh__statement">
            Daniel and Revelation tell one story: a kingdom that was lost, and how it is restored.
        </p>
        <p class="sh__p">
            These seven steps take you through that story in order. You do not need to know anything
            before you begin. Each study opens with a short summary, and a Next button at the bottom
            takes you to the one that follows.
        </p>
        <!-- <p class="sh__p">
            I am not a professional teacher. I am passing on what I see in these books as best I can,
            so keep your Bible open and check it for yourself.
        </p> -->
        <a class="sh__btn" href={READING_PATH[0].studies[0].href}>Begin with step 1</a>
    </section>

    <ol class="sh__steps">
        {#each READING_PATH as step, i (step.title)}
            <li class="sh__step">
                <span class="sh__n" aria-hidden="true">{i + 1}</span>
                <div>
                    <h2 class="sh__title">{step.title}</h2>
                    <p class="sh__p">{step.body}</p>
                    <ul class="sh__studies">
                        {#each step.studies as study (study.href)}
                            <li><a href={study.href}>{study.title}</a></li>
                        {/each}
                    </ul>
                </div>
            </li>
        {/each}
    </ol>

    <section class="sh__other">
        <h2 class="sh__title">Prefer another way in?</h2>
        <p class="sh__p">
            <a href="/videos">Watch the videos</a>, <a href="/book">read the book</a>, or
            <a href="/symbols">look up a symbol</a>.
        </p>
    </section>
</div>

<style>
    .sh {
        --doc-bg: #2a1670;
        --doc-muted: #d6cfe4;
        --doc-line: rgba(241, 235, 224, 0.24);
        --accent: #f9c65a;
        --on-accent: #140836;
        min-height: 100vh;
        padding: calc(5.2rem + clamp(2.5rem, 6vw, 4.5rem)) clamp(1.5rem, 6vw, 7rem) clamp(4rem, 8vw, 6rem);
        background: var(--doc-bg);
        color: var(--doc-ink);
        font-family: 'Public Sans', sans-serif;
    }
    :global(:root[data-doc-theme='light']) .sh {
        --doc-bg: #f3cf7a;
        --doc-ink: #140d03;
        --doc-muted: #241a0a;
        --doc-line: rgba(31, 22, 8, 0.32);
        --accent: #4a2a8c;
        --on-accent: #fff;
    }
    .sh__statement {
        max-width: 40rem;
        margin: 0 0 1.5rem;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.4rem, 2.6vw, 1.9rem);
        line-height: 1.35;
        text-wrap: balance;
    }
    .sh__p { max-width: 40rem; margin: 0 0 1rem; font-size: 1.05rem; line-height: 1.7; color: var(--doc-muted); }
    .sh a { color: var(--doc-ink); text-underline-offset: 0.25em; text-decoration-color: var(--accent); }
    .sh a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .sh .sh__btn {
        display: inline-block;
        margin-top: 0.75rem;
        padding: 0.9rem 1.6rem;
        border-radius: 2px;
        background: var(--accent);
        color: var(--on-accent);
        font-weight: 600;
        text-decoration: none;
    }
    .sh__steps { list-style: none; margin: clamp(3rem, 6vw, 4.5rem) 0 0; padding: 0; max-width: 60rem; }
    .sh__step {
        display: grid;
        grid-template-columns: clamp(2.5rem, 8vw, 6rem) minmax(0, 1fr);
        padding: clamp(1.5rem, 3vw, 2.25rem) 0;
        border-top: 1px solid var(--doc-line);
    }
    .sh__n {
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-size: clamp(2rem, 5vw, 3.25rem);
        line-height: 1;
        color: var(--accent);
    }
    .sh__title {
        margin: 0 0 0.6rem;
        font-family: 'Antonio', 'Anton', 'Impact', sans-serif;
        font-size: clamp(1.4rem, 2.6vw, 1.9rem);
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: 0.03em;
        text-transform: uppercase;
        color: var(--doc-ink);
    }
    .sh__studies { display: flex; flex-wrap: wrap; gap: 0.6rem; list-style: none; margin: 0; padding: 0; }
    .sh__studies a {
        display: block;
        padding: 0.6rem 1rem;
        border: 1px solid var(--doc-line);
        border-radius: 2px;
        font-weight: 600;
        text-decoration: none;
    }
    .sh__studies a:hover { border-color: var(--accent); }
    .sh__other { padding-top: clamp(1.5rem, 3vw, 2.25rem); border-top: 1px solid var(--doc-line); max-width: 60rem; }
</style>
