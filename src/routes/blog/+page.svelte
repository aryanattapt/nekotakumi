<script lang="ts">
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import { detectLanguage, estimateReadingMinutes } from "$lib/blog-meta";
	import ChannelTabs from "$lib/components/ChannelTabs.svelte";
	import Pagination from "$lib/components/Pagination.svelte";
	import { canonicalUrl, defaultDescription, jsonLd, ogImageUrl, siteName } from "$lib/seo";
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
	<title>Blog — Nekotakumi Labs</title>
	<meta name="description" content={defaultDescription} />
	<meta name="robots" content={data.q ? "noindex, follow" : "index, follow"} />
	<link rel="canonical" href={canonicalUrl(page.url, "/blog")} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Blog — Nekotakumi Labs" />
	<meta property="og:description" content={defaultDescription} />
	<meta property="og:url" content={canonicalUrl(page.url, "/blog")} />
	<meta property="og:image" content={ogImageUrl(page.url)} />
	<meta name="twitter:title" content="Blog — Nekotakumi Labs" />
	<meta name="twitter:description" content={defaultDescription} />
	<meta name="twitter:image" content={ogImageUrl(page.url)} />
	<script type="application/ld+json">
		{jsonLd({
			"@context": "https://schema.org",
			"@type": "WebSite",
			name: siteName,
			url: canonicalUrl(page.url, "/blog"),
			description: defaultDescription,
			inLanguage: "en-US",
			potentialAction: {
				"@type": "SearchAction",
				target: `${canonicalUrl(page.url, "/blog")}?q={search_term_string}`,
				"query-input": "required name=search_term_string"
			}
		})}
	</script>
</svelte:head>

<div class="page-shell">
	<section class="hero">
		<div class="hero-copy">
			<p class="eyebrow"><span class="channel-dot" aria-hidden="true"></span> Lab Notes · The Blog</p>
			<h1>Notes from the lab.</h1>
			<p class="subtitle">Ideas, things I’ve learned, and the occasional side quest. A personal blog from inside Nekotakumi Labs.</p>
		</div>

		<div class="hero-stats">
			<div class="stat">
				<span class="stat-label">Posts</span>
				<strong>{data.total}</strong>
			</div>
			<div class="stat">
				<span class="stat-label">Pages</span>
				<strong>{data.totalPages || 0}</strong>
			</div>
		</div>
	</section>

	<ChannelTabs active="blog" />

	<section class="toolbar">
		<label class="search">
			<span>Search posts</span>
			<input
				type="search"
				placeholder="Title or excerpt..."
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
		<p class="search-info">Showing results for <strong>{data.q}</strong>. {data.total} posts found.</p>
	{/if}

	{#if loading}
		<div class="state-card">Loading posts...</div>
	{:else if data.posts.length === 0}
		<div class="state-card empty">{data.q ? "No posts match that search." : "No posts have been published yet."}</div>
	{:else}
		<div class="posts">
			{#each data.posts as post}
				<article class="post-card">
					<div class="post-topline">
						<time>{new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
						<span class="language-tag">{detectLanguage(post.content)}</span>
						<span class="read-time">{estimateReadingMinutes(post.content)} min read</span>
					</div>
					<h2><a href={"/blog/" + post.slug}>{post.title}</a></h2>
					{#if post.excerpt}
						<p class="excerpt">{post.excerpt}</p>
					{/if}
					<a href={"/blog/" + post.slug} class="read-more">Read the post &rarr;</a>
				</article>
			{/each}
		</div>

		<Pagination currentPage={data.page} totalPages={data.totalPages} {loading} label="Blog pagination" onPageChange={(p) => goTo(p)} />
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
		color: var(--accent-hover);
		margin-bottom: 0.75rem;
	}

	.channel-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--accent);
	}

	h1 {
		font-size: clamp(2.2rem, 4vw, 3.8rem);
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
		outline: 2px solid color-mix(in srgb, var(--accent) 24%, transparent);
		border-color: var(--accent);
	}

	.ghost-button {
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--text);
		border-radius: var(--radius);
		padding: 0.85rem 1rem;
		font-weight: 600;
		cursor: pointer;
		transition: transform var(--duration-fast) var(--ease-spring), border-color var(--duration-fast) ease;
	}

	.ghost-button:hover:not(:disabled) {
		transform: translateY(-1px);
		border-color: var(--border-strong);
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
		grid-template-columns: minmax(0, 1fr);
		gap: 0;
		margin-top: 0.75rem;
		border-top: 1px solid var(--border);
	}

	.post-card {
		padding: 1.35rem 0.75rem;
		border-bottom: 1px solid var(--border);
		border-radius: 6px;
		background: transparent;
		transition: transform var(--duration-ui) var(--ease-spring), background-color var(--duration-fast) ease;
	}

	.post-card:hover {
		transform: translateX(4px);
		background: var(--card);
	}

	.post-topline {
		display: flex;
		justify-content: flex-start;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-bottom: 0.65rem;
		color: var(--text-muted);
		font: 500 12px/1.4 var(--font-mono);
	}

	.language-tag {
		padding: 3px 6px;
		border-radius: 6px;
		background: var(--sprout);
		color: var(--accent-hover);
		font: 600 11px/1.3 var(--font-mono);
	}

	.read-time {
		color: var(--text-muted);
		white-space: nowrap;
	}

	h2 {
		margin-bottom: 0.5rem;
		font-size: clamp(1.15rem, 2vw, 1.45rem);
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
		margin-bottom: 0.9rem;
		max-width: 70ch;
	}

	.read-more {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-weight: 700;
		font-size: 0.94rem;
	}

	@media (max-width: 840px) {
		.hero {
			grid-template-columns: 1fr;
		}

		.hero-stats {
			justify-content: flex-start;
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
			padding: 1.05rem 0.5rem;
		}

		.toolbar {
			align-items: stretch;
		}

		.ghost-button {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.post-card, .ghost-button { transition: none; }
	}
</style>
