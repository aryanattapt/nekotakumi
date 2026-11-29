<script lang="ts">
	import { page } from "$app/state";
	import ChannelTabs from "$lib/components/ChannelTabs.svelte";
	import { canonicalUrl, jsonLd, ogImageUrl, siteName } from "$lib/seo";

	let { data } = $props();

	type StockRow = {
		symbol: string;
		changePercent: number;
		price: number;
	};

	type SectorRow = {
		name: string;
		value?: number | null;
		change?: number | null;
		changePercent?: number | null;
		stocks?: StockRow[];
	};

	const formatNumber = (value: number | null | undefined, digits = 0) =>
		value === null || value === undefined
			? "-"
			: new Intl.NumberFormat("en-US", {
					minimumFractionDigits: digits,
					maximumFractionDigits: digits
				}).format(value);

	const formatSignedNumber = (value: number | null | undefined, digits = 2) => {
		if (value === null || value === undefined) return "-";
		const formatted = formatNumber(Math.abs(value), digits);
		if (value > 0) return `+${formatted}`;
		if (value < 0) return `-${formatted}`;
		return formatted;
	};

	const formatPct = (value: number | null | undefined, digits = 1) => {
		if (value === null || value === undefined) return "-";
		const sign = value > 0 ? "+" : value < 0 ? "-" : "";
		return `${sign}${Math.abs(value).toFixed(digits)}%`;
	};

	const changeClass = (value: number | null | undefined) =>
		value === null || value === undefined ? "neutral" : value >= 0 ? "positive" : "negative";

	const trendArrow = (value: number | null | undefined) =>
		value === null || value === undefined ? "•" : value >= 0 ? "▲" : "▼";

	const marketMood = $derived.by(() => {
		const pct = data.ihsgData?.ihsgChangePercent;
		if (pct === null || pct === undefined) return null;
		if (pct > 0.15) return { label: "Green Day", tone: "up" };
		if (pct < -0.15) return { label: "Red Day", tone: "down" };
		return { label: "Flat / Sideways", tone: "flat" };
	});

	const sectors = $derived(
		((data.ihsgData?.sectors ?? data.ihsgData?.sectorBreakdown ?? data.ihsgData?.sector_data ?? []) as SectorRow[]).filter(
			(sector) => sector && sector.name
		)
	);
</script>

<svelte:head>
	<title>IHSG — Nekotakumi Labs</title>
	<meta name="description" content="A snapshot of the Indonesian market, including the IHSG, USD/IDR, gold, and sector data." />
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={canonicalUrl(page.url, "/ihsg")} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="IHSG — Nekotakumi Labs" />
	<meta property="og:description" content="A snapshot of the Indonesian market, including the IHSG, USD/IDR, gold, and sector data." />
	<meta property="og:url" content={canonicalUrl(page.url, "/ihsg")} />
	<meta property="og:image" content={ogImageUrl(page.url)} />
	<meta name="twitter:title" content="IHSG — Nekotakumi Labs" />
	<meta name="twitter:description" content="A snapshot of the Indonesian market, including the IHSG, USD/IDR, gold, and sector data." />
	<meta name="twitter:image" content={ogImageUrl(page.url)} />
	<script type="application/ld+json">
		{jsonLd({
			"@context": "https://schema.org",
			"@type": "Dataset",
			name: "IHSG Market Snapshot",
			description: "IHSG, USD/IDR, gold, and Indonesian market sector data.",
			url: canonicalUrl(page.url, "/ihsg"),
			creator: {
				"@type": "Organization",
				name: siteName
			},
			dateModified: data.lastUpdated ? new Date(data.lastUpdated).toISOString() : undefined
		})}
	</script>
</svelte:head>

<div class="page">
	<header class="hero">
		<div class="hero-copy">
			<p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span> MARKET PULSE · IDX</p>
			<h1>IHSG Market Snapshot.</h1>
			<p class="subtitle">A quick editorial look at the Indonesian composite index, commodities, currency, and sector breadth.</p>
			{#if data.lastUpdated}
				<p class="update-time">
					<span class="time-dot" aria-hidden="true"></span>
					Last updated {new Date(data.lastUpdated).toLocaleString("en-US", {
						year: "numeric",
						month: "short",
						day: "numeric",
						hour: "2-digit",
						minute: "2-digit",
						timeZone: "Asia/Jakarta"
					})} WIB
				</p>
			{/if}
		</div>

		{#if marketMood}
			<div class={`mood-pill mood-${marketMood.tone}`} aria-label={`Market mood: ${marketMood.label}`}>
				<span class="mood-kicker">MARKET MOOD</span>
				<strong>{marketMood.label}</strong>
			</div>
		{/if}
	</header>

	<ChannelTabs active="ihsg" />

	{#if data.ihsgData === null}
		<div class="empty">Market data is temporarily unavailable.</div>
	{:else}
		<div class="grid">
			<div class="card kpi-card">
				<div class="kpi-top">
					<span class="label">IHSG · COMPOSITE</span>
					<span class={`trend-badge ${changeClass(data.ihsgData.ihsgChangePercent)}`}>
						{trendArrow(data.ihsgData.ihsgChangePercent)} {formatPct(data.ihsgData.ihsgChangePercent, 2)}
					</span>
				</div>
				<div class="value">{formatNumber(data.ihsgData.ihsg, 2)}</div>
				<div class={`change ${changeClass(data.ihsgData.ihsgChange)}`}>
					{formatSignedNumber(data.ihsgData.ihsgChange, 2)} pts
				</div>
			</div>

			<div class="card kpi-card">
				<div class="kpi-top">
					<span class="label">GOLD · XAU</span>
					<span class={`trend-badge ${changeClass(data.ihsgData.goldChangePercent)}`}>
						{trendArrow(data.ihsgData.goldChangePercent)} {formatPct(data.ihsgData.goldChangePercent, 2)}
					</span>
				</div>
				<div class="value">{formatNumber(data.ihsgData.gold, 2)}</div>
				<div class={`change ${changeClass(data.ihsgData.goldChange)}`}>
					{formatSignedNumber(data.ihsgData.goldChange, 2)}
				</div>
			</div>

			<div class="card kpi-card">
				<div class="kpi-top">
					<span class="label">USD / IDR</span>
					<span class={`trend-badge ${changeClass(data.ihsgData.usdIdrChangePercent)}`}>
						{trendArrow(data.ihsgData.usdIdrChangePercent)} {formatPct(data.ihsgData.usdIdrChangePercent, 2)}
					</span>
				</div>
				<div class="value">{formatNumber(data.ihsgData.usdIdr, 2)}</div>
				<div class={`change ${changeClass(data.ihsgData.usdIdrChange)}`}>
					{formatSignedNumber(data.ihsgData.usdIdrChange, 2)}
				</div>
			</div>
		</div>

		<section class="sectors">
			<div class="section-head">
				<div>
					<p class="eyebrow-sm">SECTOR BREADTH</p>
					<h2>Sector breakdown</h2>
				</div>
				<p>Advancers vs decliners and top movers per IDX sector.</p>
			</div>

			{#if sectors.length}
				<div class="sector-grid">
					{#each sectors as sector}
						{@const stocks = sector.stocks ?? []}
						{@const up = stocks.filter((s) => s.changePercent >= 0)}
						{@const down = stocks.filter((s) => s.changePercent < 0)}
						{@const upRatio = stocks.length ? (up.length / stocks.length) * 100 : 50}
						{@const topUp = [...up].sort((a, b) => b.changePercent - a.changePercent).slice(0, 3)}
						{@const topDown = [...down].sort((a, b) => a.changePercent - b.changePercent).slice(0, 3)}
						<div class="card sector-card">
							<div class="sector-top">
								<span class="label">{sector.name}</span>
								{#if sector.changePercent !== undefined && sector.changePercent !== null}
									<span class={`trend-badge ${changeClass(sector.changePercent)}`}>
										{trendArrow(sector.changePercent)} {formatPct(sector.changePercent, 2)}
									</span>
								{/if}
							</div>

							<div class="value">{formatNumber(sector.value ?? null, 2)}</div>
							{#if sector.change !== undefined && sector.change !== null}
								<div class={`change ${changeClass(sector.change)}`}>
									{formatSignedNumber(sector.change, 2)}
								</div>
							{/if}

							{#if stocks.length}
								<div class="breadth-block">
									<div class="stock-count">
										<span class="up-count">{up.length} up</span>
										<span class="down-count">{down.length} down</span>
									</div>
									<div class="breadth-bar" role="img" aria-label={`${up.length} stocks up, ${down.length} stocks down`}>
										<span class="breadth-up" style={`width: ${upRatio}%`}></span>
										<span class="breadth-down" style={`width: ${100 - upRatio}%`}></span>
									</div>
								</div>

								<div class="ticker-groups">
									{#if topUp.length}
										<div class="ticker-row">
											{#each topUp as s}
												<span class="ticker-chip up">{s.symbol} <b>{formatPct(s.changePercent)}</b></span>
											{/each}
										</div>
									{/if}
									{#if topDown.length}
										<div class="ticker-row">
											{#each topDown as s}
												<span class="ticker-chip down">{s.symbol} <b>{formatPct(s.changePercent)}</b></span>
											{/each}
										</div>
									{/if}
								</div>
							{/if}
						</div>
					{/each}
				</div>
			{:else}
				<div class="empty">No sector data is available yet.</div>
			{/if}
		</section>
	{/if}
</div>

<style>
	.page { max-width: var(--max-w); margin: 0 auto; padding: 1.5rem 1rem 3rem; }

	.hero {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.25rem;
		flex-wrap: wrap;
		padding: 2rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-card);
	}

	.eyebrow, .eyebrow-sm {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font: 600 12px/1.2 var(--font-mono);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--accent-hover);
		margin-bottom: 0.65rem;
	}

	.eyebrow-sm { margin-bottom: 0.25rem; font-size: 11px; color: var(--text-muted); }

	.pulse-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--market-up);
	}

	h1 { font-size: clamp(2rem, 4vw, 3.3rem); line-height: 1; margin-bottom: 0.65rem; }
	.subtitle { color: var(--text-muted); max-width: 58ch; }
	.update-time {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: var(--text-muted);
		font: 500 12px/1.3 var(--font-mono);
		margin-top: 0.75rem;
	}
	.time-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ochre); }

	.mood-pill {
		display: grid;
		gap: 0.2rem;
		padding: 0.8rem 1.1rem;
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--paper-elevated);
		min-width: 150px;
	}
	.mood-kicker { font: 500 10px/1 var(--font-mono); letter-spacing: 0.08em; color: var(--text-muted); }
	.mood-pill strong { font-family: var(--font-display); font-size: 1.1rem; }
	.mood-up { background: var(--market-up-bg); border-color: color-mix(in srgb, var(--market-up) 35%, var(--border)); color: var(--market-up); }
	.mood-down { background: var(--market-down-bg); border-color: color-mix(in srgb, var(--market-down) 35%, var(--border)); color: var(--market-down); }

	.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin-top: 1rem; }

	.card, .empty {
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.25rem;
		box-shadow: var(--shadow-card);
	}

	.kpi-top, .sector-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin-bottom: 0.65rem;
	}

	.label {
		color: var(--text-muted);
		font: 600 12px/1.2 var(--font-mono);
		letter-spacing: 0.04em;
	}

	.value {
		font-family: var(--font-mono);
		font-variant-numeric: tabular-nums;
		font-size: clamp(1.45rem, 2.2vw, 1.9rem);
		font-weight: 700;
		line-height: 1.1;
		margin-bottom: 0.45rem;
		color: var(--ink);
	}

	.trend-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.25rem 0.55rem;
		border-radius: 6px;
		font: 600 12px/1.2 var(--font-mono);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.trend-badge.positive { background: var(--market-up-bg); color: var(--market-up); }
	.trend-badge.negative { background: var(--market-down-bg); color: var(--market-down); }
	.trend-badge.neutral { background: var(--paper-elevated); color: var(--text-muted); }

	.change {
		font: 500 13px/1.3 var(--font-mono);
		font-variant-numeric: tabular-nums;
	}
	.change.positive { color: var(--market-up); }
	.change.negative { color: var(--market-down); }
	.change.neutral { color: var(--text-muted); }

	.sectors { margin-top: 2rem; display: grid; gap: 1rem; }
	.section-head { display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 0.75rem; }
	.section-head h2 { font-size: clamp(1.5rem, 2.5vw, 2rem); }
	.section-head p { color: var(--text-muted); font-size: 0.95rem; }

	.sector-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1rem; }

	.breadth-block { margin-top: 0.9rem; display: grid; gap: 0.35rem; }
	.stock-count {
		display: flex;
		justify-content: space-between;
		font: 500 12px/1.2 var(--font-mono);
	}
	.up-count { color: var(--market-up); }
	.down-count { color: var(--market-down); }

	.breadth-bar {
		display: flex;
		height: 6px;
		width: 100%;
		border-radius: 999px;
		overflow: hidden;
		background: var(--paper-elevated);
	}
	.breadth-up { background: var(--market-up); }
	.breadth-down { background: var(--market-down); }

	.ticker-groups { margin-top: 0.85rem; display: grid; gap: 0.45rem; }
	.ticker-row { display: flex; flex-wrap: wrap; gap: 0.4rem; }
	.ticker-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.25rem 0.5rem;
		border-radius: 6px;
		font: 500 11.5px/1.2 var(--font-mono);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.ticker-chip.up { background: var(--market-up-bg); color: var(--market-up); }
	.ticker-chip.down { background: var(--market-down-bg); color: var(--market-down); }

	.empty { color: var(--text-muted); margin-top: 1rem; text-align: center; padding: 2rem; }

	@media (max-width: 780px) {
		.grid { grid-template-columns: 1fr; }
	}
	@media (max-width: 640px) {
		.page { padding-inline: 0.75rem; }
		.hero { padding: 1.25rem; }
	}
</style>
