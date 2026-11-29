<script lang="ts">
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import ChannelTabs from "$lib/components/ChannelTabs.svelte";
	import Pagination from "$lib/components/Pagination.svelte";
	import { canonicalUrl, jsonLd, ogImageUrl, siteName } from "$lib/seo";
	import { onDestroy } from "svelte";

	let { data } = $props();

	let loading = $state(false);
	let searchInput = $state("");
	let debounceTimer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		searchInput = data.q;
	});

	function buildUrl(nextPage: number, nextQuery = searchInput) {
		const next = new URL(page.url);
		const query = nextQuery.trim();

		if (query) {
			next.searchParams.set("q", query);
		} else {
			next.searchParams.delete("q");
		}

		if (nextPage > 1) {
			next.searchParams.set("page", String(nextPage));
		} else {
			next.searchParams.delete("page");
		}

		return next;
	}

	async function goTo(nextPage: number, nextQuery = searchInput) {
		loading = true;
		try {
			await goto(buildUrl(nextPage, nextQuery), {
				replaceState: true,
				noScroll: true
			});
		} finally {
			loading = false;
		}
	}

	function onInput(event: Event) {
		searchInput = (event.target as HTMLInputElement).value;
		clearTimeout(debounceTimer);
		debounceTimer = setTimeout(() => goTo(1, searchInput), 280);
	}

	function clearSearch() {
		searchInput = "";
		goTo(1, "");
	}

	onDestroy(() => clearTimeout(debounceTimer));
</script>

<svelte:head>
	<title>Tech News — Nekotakumi Labs</title>
	<meta name="description" content="A readable feed of technology news from across the web, curated for curious minds." />
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={canonicalUrl(page.url, "/tech-news")} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Tech News — Nekotakumi Labs" />
	<meta property="og:description" content="A readable feed of technology news from across the web, curated for curious minds." />
	<meta property="og:url" content={canonicalUrl(page.url, "/tech-news")} />
	<meta property="og:image" content={ogImageUrl(page.url)} />
	<meta name="twitter:title" content="Tech News — Nekotakumi Labs" />
	<meta name="twitter:description" content="A readable feed of technology news from across the web, curated for curious minds." />
	<meta name="twitter:image" content={ogImageUrl(page.url)} />
	<script type="application/ld+json">
		{jsonLd({
			"@context": "https://schema.org",
			"@type": "CollectionPage",
			name: "Tech News — Nekotakumi Labs",
			url: canonicalUrl(page.url, "/tech-news"),
			description: "A readable feed of technology news from across the web, curated for curious minds.",
			isPartOf: {
				"@type": "WebSite",
				name: siteName,
				url: canonicalUrl(page.url, "/")
			}
		})}
	</script>
</svelte:head>

<div class="page-shell">
	<section class="hero">
		<div class="hero-copy">
			<p class="eyebrow"><span class="channel-dot" aria-hidden="true"></span> Tech Dispatch · Curated Feed</p>
			<h1>Technology, lately.</h1>
			<p class="subtitle">Stories and ideas shaping the way we build, use, and think about technology.</p>
		</div>

		<div class="hero-stats">
			<div class="stat">
				<span class="stat-label">Stories</span>
				<strong>{data.total}</strong>
			</div>
			<div class="stat">
				<span class="stat-label">Pages</span>
				<strong>{data.totalPages || 0}</strong>
			</div>
		</div>
	</section>

	<ChannelTabs active="tech" />

	<section class="toolbar">
		<label class="search">
			<span>Search stories</span>
			<input
				type="search"
				placeholder="Topic, title, or excerpt..."
				value={searchInput}
				oninput={onInput}
			/>
		</label>

		{#if data.q}
			<button class="ghost-button" type="button" onclick={clearSearch} disabled={loading}>
				Clear search
			</button>
		{/if}
	</section>

	{#if data.q}
		<p class="search-info">Showing results for <strong>{data.q}</strong>. {data.total} stories found.</p>
	{/if}

	{#if loading}
		<div class="state-card">Loading the latest stories...</div>
	{:else if data.items.length === 0}
		<div class="state-card empty">{data.q ? "No stories match that search." : "No technology stories have been added yet."}</div>
	{:else}
		<div class="posts">
			{#each data.items as item}
				<article class="post-card">
					<div class="post-topline">
						<span class="pill">{item.sourceName || "Tech"}</span>
						<time>{new Date(item.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
					</div>
					<h2><a href={"/tech-news/" + item.slug}>{item.title}</a></h2>
					{#if item.excerpt}<p class="excerpt">{item.excerpt}</p>{/if}
					<div class="actions">
						<a class="read-more" href={"/tech-news/" + item.slug}>Read story &rarr;</a>
						{#if item.sourceUrl}
							<a class="source-link" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Original source</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>

		<Pagination currentPage={data.page} totalPages={data.totalPages} {loading} label="Technology news pagination" onPageChange={(p) => goTo(p)} />
	{/if}
</div>

<style>
	.page-shell {
		max-width: 1080px;
		margin: 0 auto;
		padding: 1.5rem 1rem 3rem;
	}

	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 1.25rem;
		align-items: end;
		padding: 2rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-card);
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		font: 600 12px/1.2 var(--font-mono);
		color: var(--ink);
		margin-bottom: 0.75rem;
	}

	.channel-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--ochre);
	}

	h1 {
		font-size: clamp(2.1rem, 4vw, 3.6rem);
		line-height: 0.98;
		margin-bottom: 0.75rem;
	}

	.subtitle {
		max-width: 58ch;
		color: var(--text-muted);
		font-size: 1.05rem;
	}

	.hero-stats {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
		justify-content: flex-end;
	}

	.stat {
		min-width: 108px;
		padding: 0.9rem 1rem;
		border-radius: var(--radius);
		background: var(--paper-elevated);
		border: 1px solid var(--border);
	}

	.stat-label {
		display: block;
		font: 500 11px/1.2 var(--font-mono);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		margin-bottom: 0.3rem;
	}

	.stat strong {
		font-family: var(--font-mono);
		font-variant-numeric: tabular-nums;
		font-size: 1.35rem;
		line-height: 1;
	}

	.toolbar {
		display: flex;
		gap: 0.75rem;
		align-items: end;
		margin: 1rem 0 0.75rem;
		flex-wrap: wrap;
	}

	.search {
		flex: 1;
		display: grid;
		gap: 0.4rem;
		min-width: min(100%, 320px);
	}

	.search span {
		font: 600 11px/1.2 var(--font-mono);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.search input {
		width: 100%;
		padding: 0.85rem 1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		color: var(--text);
		font-size: 1rem;
		box-shadow: var(--shadow-card);
	}

	.search input:focus {
		outline: 2px solid color-mix(in srgb, var(--ochre) 35%, transparent);
		border-color: var(--ochre);
	}

	.ghost-button,
	.source-link {
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--text);
		border-radius: var(--radius-sm);
		padding: 0.55rem 0.9rem;
		font-weight: 600;
		cursor: pointer;
		transition: transform var(--duration-fast) var(--ease-spring), border-color var(--duration-fast) ease;
	}

	.ghost-button {
		border-radius: var(--radius);
		padding: 0.85rem 1rem;
	}

	.ghost-button:hover:not(:disabled),
	.source-link:hover {
		transform: translateY(-1px);
		border-color: var(--border-strong);
		text-decoration: none;
	}

	.ghost-button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.search-info {
		color: var(--text-muted);
		margin: 0.5rem 0 1rem;
		font-size: 0.92rem;
	}

	.state-card {
		padding: 2rem;
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--card);
		text-align: center;
		color: var(--text-muted);
	}

	.posts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		margin-top: 0.75rem;
	}

	.post-card {
		display: flex;
		flex-direction: column;
		padding: 1.35rem;
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--card);
		box-shadow: var(--shadow-card);
		transition: transform var(--duration-ui) var(--ease-spring), border-color var(--duration-fast) ease, box-shadow var(--duration-ui) ease;
	}

	.post-card:hover {
		transform: translateY(-3px);
		border-color: var(--border-strong);
		box-shadow: var(--shadow-hover);
	}

	.post-topline {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-bottom: 0.75rem;
		color: var(--text-muted);
		font: 500 12px/1.3 var(--font-mono);
	}

	.pill {
		display: inline-flex;
		align-items: center;
		padding: 0.28rem 0.65rem;
		border-radius: var(--radius-sm);
		background: color-mix(in srgb, var(--ochre) 30%, var(--card));
		border: 1px solid color-mix(in srgb, var(--ochre) 45%, var(--border));
		color: var(--ink);
		font: 600 11px/1.2 var(--font-mono);
	}

	h2 {
		margin-bottom: 0.55rem;
		font-size: clamp(1.1rem, 2vw, 1.4rem);
		line-height: 1.25;
	}

	h2 a {
		color: var(--text);
	}

	h2 a:hover {
		color: var(--accent-hover);
		text-decoration: none;
	}

	.excerpt {
		color: var(--text-muted);
		margin-bottom: 1.1rem;
		font-size: 0.96rem;
	}

	.actions {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		flex-wrap: wrap;
		margin-top: auto;
		padding-top: 0.85rem;
		border-top: 1px solid var(--border);
	}

	.read-more {
		font-weight: 700;
		font-size: 0.94rem;
	}

	.source-link {
		font-size: 0.85rem;
		background: var(--paper-elevated);
	}

	@media (max-width: 840px) {
		.hero {
			grid-template-columns: 1fr;
		}

		.hero-stats {
			justify-content: flex-start;
		}

		.posts {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.page-shell {
			padding-inline: 0.75rem;
		}

		.hero {
			padding: 1.25rem;
		}

		.post-card {
			padding: 1.05rem;
		}

		.toolbar {
			align-items: stretch;
		}

		.ghost-button {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.post-card, .ghost-button, .source-link { transition: none; }
	}
</style>
