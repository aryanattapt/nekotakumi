<script lang="ts">
	import { page } from "$app/state";
	import ChannelTabs from "$lib/components/ChannelTabs.svelte";
	import ReadingProgress from "$lib/components/ReadingProgress.svelte";
	import ShareBar from "$lib/components/ShareBar.svelte";
	import { canonicalUrl, jsonLd, ogImageUrl, siteName } from "$lib/seo";

	let { data } = $props();

	const description = $derived(data.item.excerpt || data.item.title);
	const articleUrl = $derived(canonicalUrl(page.url, `/astronomy-news/${data.item.slug}`));
	const canonicalHref = $derived(data.item.sourceUrl || articleUrl);
	const imageUrl = $derived(ogImageUrl(page.url, data.item.imageUrl));
</script>

<svelte:head>
	<title>{data.item.title} — Astronomy News · Nekotakumi Labs</title>
	<meta name="description" content={description} />
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={canonicalHref} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={`${data.item.title} — Astronomy News · Nekotakumi Labs`} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={articleUrl} />
	<meta property="og:image" content={imageUrl} />
	<meta name="twitter:image" content={imageUrl} />
	<meta property="article:published_time" content={new Date(data.item.publishedAt).toISOString()} />
	<meta name="twitter:title" content={`${data.item.title} — Astronomy News · Nekotakumi Labs`} />
	<meta name="twitter:description" content={description} />
	<script type="application/ld+json">
		{jsonLd({
			"@context": "https://schema.org",
			"@type": "NewsArticle",
			headline: data.item.title,
			description,
			url: articleUrl,
			image: imageUrl,
			datePublished: new Date(data.item.publishedAt).toISOString(),
			author: {
				"@type": "Organization",
				name: data.item.sourceName || siteName
			},
			publisher: {
				"@type": "Organization",
				name: siteName
			},
			isBasedOn: data.item.sourceUrl || undefined
		})}
	</script>
</svelte:head>

<ReadingProgress color="var(--astro-accent)" />

<div class="page-shell">
	<div class="top-nav">
		<a href="/astronomy-news" class="back">&larr; Back to Astronomy News</a>
	</div>

	<article class="card">
		<header class="article-header">
			<div class="meta">
				<span class="eyebrow">Space Dispatch</span>
				{#if data.item.sourceName}
					<span class="source">{data.item.sourceName}</span>
				{/if}
			</div>

			<h1>{data.item.title}</h1>
			<time datetime={new Date(data.item.publishedAt).toISOString()}>
				{new Date(data.item.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
			</time>
		</header>

		{#if data.item.content}
			<div class="content">{@html data.item.content}</div>
		{/if}

		{#if data.item.sourceUrl}
			<div class="source-link">
				<a href={data.item.sourceUrl} target="_blank" rel="noopener noreferrer">Read original source &rarr;</a>
			</div>
		{/if}

		<ShareBar url={articleUrl} title={data.item.title} />
	</article>

	<ChannelTabs active="astronomy" />
</div>

<style>
	.page-shell {
		max-width: 880px;
		margin: 0 auto;
		padding: 1.5rem 1rem 3rem;
	}

	.top-nav {
		margin-bottom: 1rem;
	}

	.back {
		display: inline-flex;
		padding: 0.55rem 0.9rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--ink);
		font-size: 0.9rem;
		font-weight: 600;
		transition: transform var(--duration-fast) var(--ease-spring), border-color var(--duration-fast) ease;
	}

	.back:hover {
		transform: translateY(-1px);
		border-color: var(--border-strong);
		text-decoration: none;
	}

	.card {
		padding: clamp(1.4rem, 3.5vw, 2.5rem);
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--card);
		box-shadow: var(--shadow-card);
	}

	.article-header {
		margin-bottom: 1.65rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--border);
	}

	.meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.85rem;
		flex-wrap: wrap;
	}

	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.14em;
		font: 600 12px/1.2 var(--font-mono);
		color: var(--astro-accent);
	}

	.source {
		display: inline-flex;
		padding: 0.28rem 0.65rem;
		border-radius: var(--radius-sm);
		background: var(--astro-soft);
		border: 1px solid color-mix(in srgb, var(--astro-accent) 30%, var(--border));
		color: var(--astro-accent);
		font: 600 11px/1.2 var(--font-mono);
	}

	h1 {
		font-size: clamp(1.9rem, 3.5vw, 2.85rem);
		line-height: 1.08;
		margin-bottom: 0.65rem;
	}

	time {
		color: var(--text-muted);
		font: 500 12px/1.4 var(--font-mono);
		display: block;
	}

	.content {
		max-width: 68ch;
		line-height: 1.8;
		color: var(--text);
		overflow-wrap: anywhere;
	}

	.content :global(p) {
		margin-bottom: 1rem;
	}

	.content :global(h2) {
		font-size: 1.35rem;
		margin: 1.5rem 0 0.75rem;
	}

	.content :global(h3) {
		font-size: 1.15rem;
		margin: 1.25rem 0 0.5rem;
	}

	.content :global(ul),
	.content :global(ol) {
		margin: 0.75rem 0;
		padding-left: 1.5rem;
	}

	.content :global(li) {
		margin-bottom: 0.4rem;
	}

	.content :global(img) {
		max-width: 100%;
		border-radius: var(--radius);
		margin: 1rem 0;
	}

	.content :global(blockquote) {
		border-left: 3px solid var(--astro-accent);
		padding-left: 1rem;
		margin: 1rem 0;
		color: var(--text-muted);
	}

	.source-link {
		margin-top: 1.6rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border);
	}

	.source-link a {
		color: var(--astro-accent);
		font-weight: 700;
	}

	@media (max-width: 640px) {
		.page-shell {
			padding-inline: 0.75rem;
		}
	}
</style>
