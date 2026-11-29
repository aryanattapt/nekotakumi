<script lang="ts">
	let { url, title }: { url: string; title: string } = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const shareText = $derived(`${title} — Nekotakumi Labs`);
	const encodedUrl = $derived(encodeURIComponent(url));
	const encodedText = $derived(encodeURIComponent(shareText));

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(url);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			// Fallback ignored if clipboard unavailable
		}
	}
</script>

<nav class="share-bar" aria-label="Share this article">
	<span class="share-label">Share</span>
	<div class="share-actions">
		<button type="button" class="share-btn copy-btn" class:copied onclick={copyLink}>
			{copied ? 'Copied!' : 'Copy link'}
		</button>
		<a
			class="share-btn"
			href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`}
			target="_blank"
			rel="noopener noreferrer"
		>
			X
		</a>
		<a
			class="share-btn"
			href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
			target="_blank"
			rel="noopener noreferrer"
		>
			LinkedIn
		</a>
		<a
			class="share-btn"
			href={`https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`}
			target="_blank"
			rel="noopener noreferrer"
		>
			WhatsApp
		</a>
	</div>
</nav>

<style>
	.share-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.75rem;
		padding-top: 1.25rem;
		margin-top: 1.5rem;
		border-top: 1px solid var(--border);
	}

	.share-label {
		color: var(--text-muted);
		font: 500 12px/1 var(--font-mono);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.share-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.share-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.48rem 0.85rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--paper-elevated);
		color: var(--ink);
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			transform var(--duration-fast) var(--ease-spring),
			border-color var(--duration-fast) ease,
			background-color var(--duration-fast) ease;
	}

	.share-btn:hover {
		transform: translateY(-1px);
		border-color: var(--border-strong);
		text-decoration: none;
	}

	.copy-btn.copied {
		background: var(--sprout);
		border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
		color: var(--accent-hover);
	}
</style>
