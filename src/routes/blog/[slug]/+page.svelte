<script lang="ts">
	import { onMount } from "svelte";
	import { page } from "$app/state";
	import { detectLanguage, estimateReadingMinutes } from "$lib/blog-meta";
	import ChannelTabs from "$lib/components/ChannelTabs.svelte";
	import ReadingProgress from "$lib/components/ReadingProgress.svelte";
	import ShareBar from "$lib/components/ShareBar.svelte";
	import { canonicalUrl, jsonLd, ogImageUrl, siteName } from "$lib/seo";

	let { data } = $props();

	let contentEl: HTMLDivElement | undefined = $state();

	const description = $derived(data.post.excerpt || data.post.title);
	const articleUrl = $derived(canonicalUrl(page.url, `/blog/${data.post.slug}`));
	const languageTag = $derived(detectLanguage(data.post.content));
	const readingMinutes = $derived(estimateReadingMinutes(data.post.content));

	onMount(() => {
		if (!contentEl) return;
		const preBlocks = contentEl.querySelectorAll("pre");
		for (const pre of preBlocks) {
			if (pre.querySelector(".copy-code-btn")) continue;
			pre.style.position = "relative";
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "copy-code-btn";
			btn.textContent = "Copy";
			btn.setAttribute("aria-label", "Copy code snippet");
			btn.addEventListener("click", async () => {
				const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
				try {
					await navigator.clipboard.writeText(code.trimEnd());
					btn.textContent = "Copied!";
					btn.dataset.copied = "true";
					setTimeout(() => {
						btn.textContent = "Copy";
						delete btn.dataset.copied;
					}, 1800);
				} catch {
					// Ignore clipboard errors
				}
			});
			pre.appendChild(btn);
		}
	});
</script>

<svelte:head>
	<title>{data.post.title} — Nekotakumi Labs</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={articleUrl} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={`${data.post.title} — Nekotakumi Labs`} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={articleUrl} />
	<meta property="og:image" content={ogImageUrl(page.url)} />
	<meta property="article:published_time" content={new Date(data.post.createdAt).toISOString()} />
	<meta property="article:modified_time" content={new Date(data.post.updatedAt).toISOString()} />
	<meta name="twitter:title" content={`${data.post.title} — Nekotakumi Labs`} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImageUrl(page.url)} />
	<script type="application/ld+json">
		{jsonLd({
			"@context": "https://schema.org",
			"@type": "BlogPosting",
			headline: data.post.title,
			description,
			url: articleUrl,
			datePublished: new Date(data.post.createdAt).toISOString(),
			dateModified: new Date(data.post.updatedAt).toISOString(),
			author: {
				"@type": "Person",
				name: "Arya"
			},
			publisher: {
				"@type": "Organization",
				name: siteName
			}
		})}
	</script>
</svelte:head>

<ReadingProgress color="var(--accent)" />

<div class="page-shell">
	<div class="top-nav">
		<a href="/blog" class="back-link">&larr; Back to the blog</a>
	</div>

	<article class="post">
		<header class="post-header">
			<p class="eyebrow">Lab Notes · Blog</p>
			<h1>{data.post.title}</h1>
			<div class="post-meta">
				<time datetime={new Date(data.post.createdAt).toISOString()}>
					{new Date(data.post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
				</time>
				<span class="meta-sep" aria-hidden="true">·</span>
				<span class="language-tag">{languageTag}</span>
				<span class="read-time">{readingMinutes} min read</span>
			</div>
		</header>

		<div class="content" bind:this={contentEl}>
			{@html data.post.content}
		</div>

		<ShareBar url={articleUrl} title={data.post.title} />
	</article>

	<ChannelTabs active="blog" />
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

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.55rem 0.9rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--ink);
		font-size: 0.9rem;
		font-weight: 600;
		transition: transform var(--duration-fast) var(--ease-spring), border-color var(--duration-fast) ease;
	}

	.back-link:hover {
		transform: translateY(-1px);
		border-color: var(--border-strong);
		text-decoration: none;
	}

	.post {
		padding: clamp(1.4rem, 3.5vw, 2.5rem);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-card);
	}

	.post-header {
		margin-bottom: 1.85rem;
		padding-bottom: 1.35rem;
		border-bottom: 1px solid var(--border);
	}

	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.14em;
		font: 600 12px/1.2 var(--font-mono);
		color: var(--accent-hover);
		margin-bottom: 0.75rem;
	}

	h1 {
		font-size: clamp(2rem, 4vw, 3.15rem);
		line-height: 1.04;
		margin-bottom: 0.9rem;
	}

	.post-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
		color: var(--text-muted);
		font: 500 12px/1.4 var(--font-mono);
	}

	.language-tag {
		padding: 3px 7px;
		border-radius: 6px;
		background: var(--sprout);
		color: var(--accent-hover);
		font-weight: 700;
	}

	.read-time {
		white-space: nowrap;
	}

	.content {
		max-width: 68ch;
		font-size: 1.05rem;
		line-height: 1.8;
		overflow-wrap: anywhere;
	}

	.content :global(p) {
		margin-bottom: 1.15rem;
	}

	.content :global(h2) {
		font-size: 1.48rem;
		margin: 2.1rem 0 0.9rem;
	}

	.content :global(h3) {
		font-size: 1.2rem;
		margin: 1.5rem 0 0.7rem;
	}

	.content :global(ul),
	.content :global(ol) {
		margin: 1rem 0;
		padding-left: 1.5rem;
	}

	.content :global(li) {
		margin-bottom: 0.5rem;
	}

	.content :global(img) {
		border-radius: var(--radius);
		display: block;
		margin: 1.25rem auto;
	}

	.content :global(pre) {
		position: relative;
		padding-top: 2.3rem;
	}

	.content :global(.copy-code-btn) {
		position: absolute;
		top: 0.55rem;
		right: 0.65rem;
		padding: 0.25rem 0.55rem;
		border: 1px solid rgba(245, 240, 230, 0.24);
		border-radius: 6px;
		background: rgba(245, 240, 230, 0.1);
		color: #f5f0e6;
		font: 500 11px/1.2 var(--font-mono);
		cursor: pointer;
	}

	.content :global(.copy-code-btn:hover) {
		background: rgba(245, 240, 230, 0.2);
	}

	.content :global(.copy-code-btn[data-copied='true']) {
		background: var(--accent);
		border-color: var(--accent);
		color: #fffcf6;
	}

	@media (max-width: 640px) {
		.page-shell {
			padding-inline: 0.75rem;
		}
	}
</style>
