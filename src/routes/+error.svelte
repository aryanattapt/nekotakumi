<script lang="ts">
	import { page } from '$app/state';

	let { error, status } = $props();

	let isNotFound = $derived(status === 404);
	let currentPath = $derived(page.url.pathname);
</script>

<svelte:head>
	<title>{status} - Nekotakumi</title>
	<meta
		name="description"
		content={isNotFound ? 'This page could not be found at Nekotakumi Labs.' : 'Something went wrong while loading this page.'}
	/>
</svelte:head>

<div class="error-page">
	<section class="card">
		<div class="error-top">
			<div class="badge">ERROR {status}</div>
			<svg class="cat-note-svg" viewBox="0 0 120 90" width="96" height="72" fill="none" aria-hidden="true">
				<rect x="18" y="14" width="68" height="64" rx="8" fill="var(--ochre)" stroke="var(--ink)" stroke-width="2" transform="rotate(-4 52 46)" />
				<path d="M32 34 L38 24 L44 34" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
				<path d="M56 34 L62 24 L68 34" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
				<circle cx="43" cy="46" r="2.2" fill="var(--ink)" />
				<circle cx="57" cy="46" r="2.2" fill="var(--ink)" />
				<path d="M47 54 Q50 57 53 54" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" />
				<text x="88" y="28" fill="var(--coral-ink)" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700">?</text>
			</svg>
		</div>

		<h1>{isNotFound ? 'This experiment wandered off.' : 'Something in the lab broke.'}</h1>
		<p class="lead">
			{#if isNotFound}
				We looked around the workbench, but <code class="path-chip">{currentPath}</code> isn’t here. It may have moved, been archived, or never shipped.
			{:else}
				There was an unexpected hiccup opening this page. Try again in a moment or head back to familiar ground.
			{/if}
		</p>

		<div class="actions">
			<a href="/" class="primary">Back home</a>
			<a href="/#experiments" class="secondary">Explore experiments</a>
			<a href="/blog" class="secondary">Read the blog</a>
		</div>

		{#if error?.message}
			<details class="details">
				<summary>Error details</summary>
				<pre>{error.message}</pre>
			</details>
		{/if}
	</section>
</div>

<style>
	.error-page {
		position: relative;
		min-height: calc(100vh - 140px);
		display: grid;
		place-items: center;
		padding: 2.5rem 1rem;
		overflow: hidden;
		background: var(--paper);
	}

	.card {
		position: relative;
		z-index: 1;
		width: min(100%, 720px);
		padding: clamp(1.5rem, 4vw, 3rem);
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--card);
		box-shadow: var(--shadow-soft);
	}

	.error-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		padding: 0.35rem 0.75rem;
		border-radius: var(--radius-sm);
		background: var(--sprout);
		color: var(--accent-hover);
		font: 700 12px/1.2 var(--font-mono);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.cat-note-svg {
		flex: 0 0 auto;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.6rem);
		line-height: 0.98;
		letter-spacing: -0.05em;
		margin-bottom: 0.9rem;
	}

	.lead {
		color: var(--text-muted);
		font-size: 1.05rem;
		line-height: 1.7;
		max-width: 60ch;
	}

	.path-chip {
		padding: 0.15em 0.45em;
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--paper-elevated);
		color: var(--ink);
		font-size: 0.9em;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.6rem;
	}

	.primary,
	.secondary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.8rem 1.15rem;
		border-radius: var(--radius);
		font-weight: 700;
		font-size: 0.95rem;
		text-decoration: none;
		transition: transform var(--duration-ui) var(--ease-spring), border-color var(--duration-fast) ease;
	}

	.primary {
		background: var(--accent);
		color: #fffcf6;
	}
	:global(:root[data-theme='dark']) .primary { color: #171714; }

	.secondary {
		border: 1px solid var(--border);
		background: var(--paper-elevated);
		color: var(--ink);
	}

	.primary:hover,
	.secondary:hover {
		transform: translateY(-2px);
		text-decoration: none;
	}

	.secondary:hover {
		border-color: var(--border-strong);
	}

	.details {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border);
	}

	.details summary {
		cursor: pointer;
		font: 600 0.9rem var(--font-mono);
		color: var(--text-muted);
	}

	.details pre {
		margin-top: 0.75rem;
		padding: 0.9rem;
		border-radius: var(--radius);
		background: #252620;
		color: #f5f0e6;
		overflow: auto;
	}

	@media (max-width: 640px) {
		.card {
			padding: 1.25rem;
		}

		.actions {
			flex-direction: column;
		}

		.primary,
		.secondary {
			width: 100%;
		}
	}
</style>
