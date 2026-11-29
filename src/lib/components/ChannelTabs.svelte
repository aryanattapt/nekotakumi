<script lang="ts">
	import { page } from '$app/state';

	type Channel = 'blog' | 'tech' | 'astronomy' | 'ihsg';

	let { active }: { active?: Channel } = $props();

	const current = $derived(
		active ??
			(page.url.pathname.startsWith('/tech-news')
				? 'tech'
				: page.url.pathname.startsWith('/astronomy-news')
					? 'astronomy'
					: page.url.pathname.startsWith('/ihsg')
						? 'ihsg'
						: 'blog')
	);

	const tabs: Array<{ id: Channel; label: string; href: string; tag: string }> = [
		{ id: 'blog', label: 'Blog', href: '/blog', tag: 'NOTES' },
		{ id: 'tech', label: 'Tech News', href: '/tech-news', tag: 'DEV' },
		{ id: 'astronomy', label: 'Astronomy', href: '/astronomy-news', tag: 'SPACE' },
		{ id: 'ihsg', label: 'IHSG', href: '/ihsg', tag: 'IDX' }
	];
</script>

<nav class="channel-tabs" aria-label="Lab channels">
	{#each tabs as tab}
		<a
			href={tab.href}
			class={`channel-tab channel-${tab.id}`}
			class:active={current === tab.id}
			aria-current={current === tab.id ? 'page' : undefined}
		>
			<span class="tab-dot" aria-hidden="true"></span>
			<span class="tab-label">{tab.label}</span>
			<span class="tab-tag">{tab.tag}</span>
		</a>
	{/each}
</nav>

<style>
	.channel-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 1.15rem 0 0.5rem;
	}

	.channel-tab {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.52rem 0.85rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--text-muted);
		font-size: 0.88rem;
		font-weight: 600;
		transition:
			transform var(--duration-fast) var(--ease-spring),
			border-color var(--duration-fast) ease,
			background-color var(--duration-fast) ease,
			color var(--duration-fast) ease;
	}

	.channel-tab:hover {
		transform: translateY(-1px);
		border-color: var(--border-strong);
		color: var(--ink);
		text-decoration: none;
	}

	.tab-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--border-strong);
	}

	.channel-blog .tab-dot { background: var(--accent); }
	.channel-tech .tab-dot { background: var(--ochre); }
	.channel-astronomy .tab-dot { background: var(--astro-accent); }
	.channel-ihsg .tab-dot { background: var(--coral); }

	.tab-tag {
		font: 500 10px/1 var(--font-mono);
		letter-spacing: 0.06em;
		color: var(--text-muted);
		opacity: 0.8;
	}

	.channel-tab.active {
		color: var(--ink);
		border-color: var(--border-strong);
		background: var(--paper-elevated);
	}

	.channel-blog.active {
		background: var(--sprout);
		border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
		color: var(--accent-hover);
	}

	.channel-tech.active {
		background: color-mix(in srgb, var(--ochre) 26%, var(--card));
		border-color: color-mix(in srgb, var(--ochre) 55%, var(--border));
	}

	.channel-astronomy.active {
		background: var(--astro-soft);
		border-color: color-mix(in srgb, var(--astro-accent) 45%, var(--border));
		color: var(--astro-accent);
	}

	.channel-ihsg.active {
		background: var(--market-up-bg);
		border-color: color-mix(in srgb, var(--market-up) 45%, var(--border));
		color: var(--market-up);
	}

	.channel-tab.active .tab-tag {
		color: inherit;
		opacity: 0.85;
	}

	@media (max-width: 640px) {
		.channel-tabs {
			gap: 0.4rem;
		}

		.channel-tab {
			padding: 0.48rem 0.72rem;
			font-size: 0.84rem;
		}

		.tab-tag {
			display: none;
		}
	}
</style>
