<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import ArrowIcon from '$lib/components/ArrowIcon.svelte';
	import FloatingActions from '$lib/components/FloatingActions.svelte';
	import { defaultDescription, defaultLocale, siteName } from '$lib/seo';

	let { children } = $props();
	let isAdmin = $derived(page.url.pathname.startsWith('/admin'));
	let menuOpen = $state(false);
	let toolsOpen = $state(false);
	let darkMode = $state(false);

	onMount(() => {
		darkMode = document.documentElement.dataset.theme === 'dark';
	});

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	function closeMenu() {
		menuOpen = false;
		toolsOpen = false;
	}

	function toggleTheme() {
		darkMode = !darkMode;
		if (darkMode) {
			document.documentElement.dataset.theme = 'dark';
		} else {
			delete document.documentElement.dataset.theme;
		}
		try {
			localStorage.setItem('neko-theme', darkMode ? 'dark' : 'light');
		} catch {
			// Ignore storage errors
		}
	}
</script>

<svelte:head>
	<meta name="application-name" content={siteName} />
	<meta name="author" content="Arya" />
	<meta name="robots" content={isAdmin ? 'noindex, nofollow' : 'index, follow'} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content={defaultLocale} />
	<meta property="og:description" content={defaultDescription} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{#if isAdmin}
	{@render children()}
{:else}
	<div class="layout">
		<header class="header">
			<div class="header-inner">
				<a href="/" class="logo" aria-label="Nekotakumi Labs home" onclick={closeMenu}>
					<span class="logo-mark" aria-hidden="true">
						<i class="ear ear-left"></i>
						<i class="ear ear-right"></i>
						<span>n.</span>
					</span>
					<span>Nekotakumi <em>Labs</em></span>
				</a>

				<div class="header-controls">
					<button
						type="button"
						class="theme-toggle mobile-theme-toggle"
						onclick={toggleTheme}
						aria-label={darkMode ? 'Switch to light paper mode' : 'Switch to Night Lab dark mode'}
						title={darkMode ? 'Light Paper' : 'Night Lab'}
					>
						{#if darkMode}
							<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
						{:else}
							<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
						{/if}
					</button>

					<button class="hamburger" onclick={toggleMenu} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
						<span class:open={menuOpen}></span><span class:open={menuOpen}></span><span class:open={menuOpen}></span>
					</button>
				</div>

				<nav class:open={menuOpen} aria-label="Main navigation">
					<a href="/#experiments" onclick={closeMenu}>Experiments</a>
					<a href="/blog" class:active={page.url.pathname.startsWith('/blog')} onclick={closeMenu}>Blog</a>
					<div class="tools-menu">
						<button class:active={page.url.pathname.startsWith('/tech-news') || page.url.pathname.startsWith('/astronomy-news') || page.url.pathname.startsWith('/ihsg')} type="button" aria-haspopup="true" aria-expanded={toolsOpen} onclick={() => toolsOpen = !toolsOpen}>Tools <span class="chevron" aria-hidden="true">⌄</span></button>
						<div class:open={toolsOpen} class="tools-dropdown">
							<a href="/tech-news" class="tool-card" onclick={closeMenu}>
								<div class="tool-card-top">
									<strong>Tech News</strong>
									<span class="tool-badge badge-tech">DEV</span>
								</div>
								<small>Curated dev &amp; tech stories</small>
							</a>
							<a href="/astronomy-news" class="tool-card" onclick={closeMenu}>
								<div class="tool-card-top">
									<strong>Astronomy</strong>
									<span class="tool-badge badge-astro">SPACE</span>
								</div>
								<small>Space &amp; cosmos discoveries</small>
							</a>
							<a href="/ihsg" class="tool-card" onclick={closeMenu}>
								<div class="tool-card-top">
									<strong>IHSG</strong>
									<span class="tool-badge badge-ihsg">IDX</span>
								</div>
								<small>Indonesian market pulse</small>
							</a>
						</div>
					</div>
					<a href="/tentang" class:active={page.url.pathname.startsWith('/tentang')} onclick={closeMenu}>About</a>
					<a class="github-link" href="https://github.com/aryanattapt" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a>
					<button
						type="button"
						class="theme-toggle desktop-theme-toggle"
						onclick={toggleTheme}
						aria-label={darkMode ? 'Switch to light paper mode' : 'Switch to Night Lab dark mode'}
						title={darkMode ? 'Light Paper' : 'Night Lab'}
					>
						{#if darkMode}
							<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
						{:else}
							<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
						{/if}
					</button>
				</nav>
			</div>
		</header>

		<main>{@render children()}</main>
		<FloatingActions />

		<footer class="footer">
			<div class="footer-inner">
				<div class="footer-grid">
					<div class="footer-col footer-brand-col">
						<a class="footer-brand" href="/">
							<span class="footer-mark" aria-hidden="true">n.</span>
							<span>Nekotakumi Labs</span>
						</a>
						<p class="footer-manifesto">Build Inspiring Trash. Unfinished experiments, useful lessons, and curious tools.</p>
						<span class="footer-loc">Jakarta, Indonesia</span>
					</div>

					<div class="footer-col">
						<span class="footer-heading">Explore</span>
						<ul>
							<li><a href="/#experiments">Experiments</a></li>
							<li><a href="/blog">Blog &amp; Notes</a></li>
							<li><a href="/tentang">About Arya</a></li>
						</ul>
					</div>

					<div class="footer-col">
						<span class="footer-heading">Lab Tools</span>
						<ul>
							<li><a href="/tech-news">Tech News</a></li>
							<li><a href="/astronomy-news">Astronomy</a></li>
							<li><a href="/ihsg">IHSG Snapshot</a></li>
							<li><a href="https://github.com/aryanattapt" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a></li>
						</ul>
					</div>
				</div>

				<div class="footer-bottom">
					<small>Crafted in Jakarta · Powered by curiosity &amp; caffeine</small>
					<small>© {new Date().getFullYear()} Nekotakumi Labs</small>
				</div>
			</div>
		</footer>
	</div>
{/if}

<style>
	.layout { display: flex; flex-direction: column; min-height: 100vh; }
	.header {
		position: sticky;
		top: 0;
		z-index: 20;
		background: color-mix(in srgb, var(--paper) 86%, transparent);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--border);
	}
	.header-inner { max-width: 1280px; margin: 0 auto; padding: 0.8rem 1.4rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
	.logo { display: inline-flex; align-items: center; gap: 0.55rem; color: var(--text) !important; font-size: 1.08rem; font-weight: 700; letter-spacing: -0.025em; white-space: nowrap; text-decoration: none !important; }
	.logo em { color: var(--accent-hover); font-style: normal; }
	.logo-mark {
		position: relative;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius);
		background: var(--accent);
		color: #fffcf6;
		font: 700 1.18rem var(--font-display);
		letter-spacing: -0.08em;
		transition: transform var(--duration-ui) var(--ease-spring);
	}
	:global(:root[data-theme='dark']) .logo-mark { color: #171714; }
	.logo-mark .ear {
		position: absolute;
		top: -3px;
		width: 0;
		height: 0;
		border-left: 4px solid transparent;
		border-right: 4px solid transparent;
		border-bottom: 6px solid var(--accent);
		opacity: 0;
		transform: translateY(3px);
		transition: opacity var(--duration-fast) ease, transform var(--duration-ui) var(--ease-spring);
	}
	.logo-mark .ear-left { left: 4px; transform: translateY(3px) rotate(-10deg); }
	.logo-mark .ear-right { right: 4px; transform: translateY(3px) rotate(10deg); }
	.logo:hover .logo-mark { transform: rotate(-3deg) translateY(-1px); }
	.logo:hover .logo-mark .ear { opacity: 1; transform: translateY(0) rotate(-10deg); }
	.logo:hover .logo-mark .ear-right { transform: translateY(0) rotate(10deg); }

	.header-controls { display: none; align-items: center; gap: 0.4rem; }
	.hamburger { display: none; flex-direction: column; gap: 5px; padding: 0.5rem; background: transparent; border: 0; border-radius: var(--radius); cursor: pointer; }
	.hamburger span { display: block; width: 23px; height: 2px; background: var(--text); border-radius: 2px; transition: transform 180ms ease, opacity 180ms ease; }
	.hamburger span.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
	.hamburger span.open:nth-child(2) { opacity: 0; }
	.hamburger span.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

	nav { display: flex; align-items: center; gap: 0.3rem; }
	nav > a, .tools-menu > button { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.55rem 0.72rem; border: 0; border-radius: 8px; background: transparent; color: var(--text-muted); font-size: 0.875rem; font-weight: 600; white-space: nowrap; cursor: pointer; transition: background-color var(--duration-fast) ease, color var(--duration-fast) ease; }
	nav > a:hover, .tools-menu > button:hover, nav > a.active, .tools-menu > button.active { background: var(--accent-soft); color: var(--accent-hover); text-decoration: none; }
	.chevron { font-size: 0.8em; transition: transform var(--duration-fast) ease; }
	.tools-menu:hover .chevron, .tools-menu:focus-within .chevron { transform: rotate(180deg); }

	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		margin-left: 0.2rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--text-muted);
		cursor: pointer;
		transition: transform var(--duration-fast) var(--ease-spring), color var(--duration-fast) ease, border-color var(--duration-fast) ease;
	}
	.theme-toggle:hover {
		transform: translateY(-1px);
		border-color: var(--border-strong);
		color: var(--ink);
	}

	.tools-menu { position: relative; }
	.tools-dropdown {
		position: absolute;
		top: calc(100% + 0.55rem);
		left: 0;
		z-index: 30;
		min-width: 256px;
		padding: 0.45rem;
		display: grid;
		gap: 0.25rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-hover);
		opacity: 0;
		visibility: hidden;
		transform: translateY(6px);
		transition: opacity 160ms var(--ease-spring), transform 160ms var(--ease-spring), visibility 160ms ease;
	}
	.tools-menu:hover .tools-dropdown, .tools-menu:focus-within .tools-dropdown, .tools-dropdown.open { opacity: 1; visibility: visible; transform: translateY(0); }
	.tool-card {
		display: grid;
		gap: 0.15rem;
		padding: 0.62rem 0.75rem;
		border-radius: 8px;
		color: var(--text);
		transition: background-color var(--duration-fast) ease, transform var(--duration-fast) var(--ease-spring);
	}
	.tool-card:hover { background: var(--paper-elevated); text-decoration: none; transform: translateX(2px); }
	.tool-card-top { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
	.tool-card-top strong { font-size: 0.9rem; font-weight: 650; color: var(--ink); }
	.tool-card small { font-size: 0.78rem; color: var(--text-muted); line-height: 1.3; }
	.tool-badge {
		padding: 2px 6px;
		border-radius: 5px;
		font: 600 10px/1.2 var(--font-mono);
		letter-spacing: 0.05em;
	}
	.badge-tech { background: color-mix(in srgb, var(--ochre) 35%, transparent); color: var(--ink); }
	.badge-astro { background: var(--astro-soft); color: var(--astro-accent); }
	.badge-ihsg { background: var(--market-up-bg); color: var(--market-up); }

	.github-link :global(svg), .footer-col :global(svg) { width: 15px; height: 15px; }
	main { flex: 1; }

	.footer { margin-top: 4.5rem; padding: 2.8rem 1.4rem 1.6rem; border-top: 1px solid var(--border); background: var(--paper); color: var(--text-muted); }
	.footer-inner { width: min(100%, 1180px); margin: 0 auto; display: grid; gap: 2rem; }
	.footer-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr; gap: 2rem; }
	.footer-col { display: flex; flex-direction: column; gap: 0.65rem; }
	.footer-brand { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--ink); font: 700 1.05rem var(--font-display); letter-spacing: -0.02em; }
	.footer-brand:hover { text-decoration: none; }
	.footer-mark { display: grid; place-items: center; width: 1.65rem; height: 1.65rem; border-radius: 7px; background: var(--accent); color: #fffcf6; font: 700 0.95rem var(--font-display); letter-spacing: -0.08em; }
	:global(:root[data-theme='dark']) .footer-mark { color: #171714; }
	.footer-manifesto { max-width: 34ch; font-size: 0.9rem; line-height: 1.55; }
	.footer-loc { font: 500 12px/1.4 var(--font-mono); color: var(--text-muted); }
	.footer-heading { font: 600 12px/1.4 var(--font-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink); }
	.footer-col ul { list-style: none; display: grid; gap: 0.45rem; }
	.footer-col li a { display: inline-flex; align-items: center; gap: 4px; color: var(--text-muted); font-size: 0.9rem; font-weight: 500; }
	.footer-col li a:hover { color: var(--accent-hover); text-decoration: none; }
	.footer-bottom {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border);
	}
	.footer-bottom small { font: 500 12px/1.4 var(--font-mono); color: var(--text-muted); }

	@media (max-width: 900px) and (min-width: 641px) {
		.header-inner { padding-inline: 1rem; }
		nav > a, .tools-menu > button { padding-inline: 0.48rem; font-size: 0.8rem; }
	}
	@media (max-width: 760px) {
		.footer-grid { grid-template-columns: 1fr 1fr; }
		.footer-brand-col { grid-column: 1 / -1; }
	}
	@media (max-width: 640px) {
		.header-inner { padding: 0.75rem 1rem; flex-wrap: wrap; }
		.header-controls { display: flex; }
		.hamburger { display: flex; }
		.desktop-theme-toggle { display: none; }
		nav { display: none; flex-direction: column; align-items: stretch; gap: 0.45rem; width: 100%; padding: 0.4rem 0 0.5rem; }
		nav.open { display: flex; animation: rise-in 180ms ease both; }
		nav > a, .tools-menu > button { display: flex; width: 100%; justify-content: space-between; padding: 0.72rem 0.85rem; border-radius: 8px; background: var(--paper-elevated); font-size: 0.96rem; }
		.tools-menu { width: 100%; }
		.tools-dropdown { position: static; display: none; margin: 0.35rem 0 0 0.7rem; box-shadow: none; opacity: 1; visibility: visible; transform: none; }
		.tools-dropdown.open, .tools-menu:hover .tools-dropdown, .tools-menu:focus-within .tools-dropdown { display: grid; }
		.github-link { justify-content: center !important; }
		.footer { margin-top: 3rem; padding: 2rem 1rem 1.2rem; }
		.footer-grid { grid-template-columns: 1fr; gap: 1.5rem; }
		.footer-bottom { flex-direction: column; align-items: flex-start; }
	}
</style>
