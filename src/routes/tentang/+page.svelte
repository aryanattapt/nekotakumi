<script lang="ts">
	import { page } from '$app/state';
	import ArrowIcon from '$lib/components/ArrowIcon.svelte';
	import { canonicalUrl, jsonLd, ogImageUrl, siteName } from '$lib/seo';

	const description = 'The story behind Nekotakumi Labs: a personal space for software experiments, side projects, and learning by building.';
</script>

<svelte:head>
	<title>About — Nekotakumi Labs</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl(page.url, '/tentang')} />
	<meta property="og:type" content="profile" />
	<meta property="og:title" content="About — Nekotakumi Labs" />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl(page.url, '/tentang')} />
	<meta property="og:image" content={ogImageUrl(page.url)} />
	<meta name="twitter:title" content="About — Nekotakumi Labs" />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImageUrl(page.url)} />
	<script type="application/ld+json">
		{jsonLd({
			'@context': 'https://schema.org',
			'@type': 'AboutPage',
			name: 'About Nekotakumi Labs',
			url: canonicalUrl(page.url, '/tentang'),
			description,
			isPartOf: { '@type': 'WebSite', name: siteName, url: canonicalUrl(page.url, '/') }
		})}
	</script>
</svelte:head>

<div class="about-page">
	<section class="about-hero">
		<div class="hero-badges">
			<span class="hero-badge"><i class="badge-dot" aria-hidden="true"></i> Jakarta, ID</span>
			<span class="hero-badge">Est. Curiosity</span>
		</div>
		<p class="eyebrow">A small space for big curiosity</p>
		<h1>Welcome to<br /><span>the lab.</span></h1>
		<p>Nekotakumi Labs is where I try ideas out, build side projects, and write down what I learn along the way.</p>
	</section>

	<section class="about-copy">
		<div class="section-label"><span>01</span><span>Why this exists</span></div>
		<div class="prose">
			<h2>Because “what if?” is a good place to start.</h2>
			<p>I wanted a place to build things that don’t always fit neatly into a work project. Some experiments turn into useful tools. Some need a few more tries. A few are just fun to make. All of them help me learn.</p>
			<p>The name is a reminder to keep the process light. I take the work seriously, but I don’t think every experiment needs to become a startup.</p>
			<div class="principles-grid" aria-label="Lab principles">
				<div class="principle-card">
					<span class="card-kicker">01</span>
					<strong>Start with “what if?”</strong>
					<small>Follow curiosity before worrying about scale.</small>
				</div>
				<div class="principle-card">
					<span class="card-kicker">02</span>
					<strong>Small &gt; Perfect</strong>
					<small>Ship rough prototypes fast to test real assumptions.</small>
				</div>
				<div class="principle-card">
					<span class="card-kicker">03</span>
					<strong>Keep the notes</strong>
					<small>Even unfinished work leaves behind a useful lesson.</small>
				</div>
			</div>
		</div>
	</section>

	<section class="about-copy maker-copy">
		<div class="section-label"><span>02</span><span>The person behind it</span></div>
		<div class="prose">
			<h2>Hi, I’m Arya.</h2>
			<p class="maker-roles">Product Engineer · Business Analysis · Systems Analysis · R&amp;D</p>
			<p>I’ve spent 6+ years in FMCG technology, working across inventory, sales, reporting, and digital payments. I like turning the needs behind those workflows into systems people can use.</p>
			<p>Outside of work, I use this lab for R&amp;D: quick prototypes, AI automation, and small tools that help me learn whether an idea holds up.</p>
			<div class="bento-grid" aria-label="Professional highlights">
				<div class="bento-card">
					<span class="card-kicker">EXPERIENCE</span>
					<strong>6+ years</strong>
					<small>FMCG tech: inventory, sales, reporting &amp; digital payments.</small>
				</div>
				<div class="bento-card">
					<span class="card-kicker">CORE HAT</span>
					<strong>Product &amp; Systems</strong>
					<small>Bridging business needs, architecture &amp; execution.</small>
				</div>
				<div class="bento-card">
					<span class="card-kicker">LAB STACK</span>
					<strong>SvelteKit &amp; AI</strong>
					<small>TypeScript, Postgres, AI agents &amp; workflow automation.</small>
				</div>
			</div>
			<a class="about-link" href="https://aryanattapt.id/" target="_blank" rel="noopener noreferrer">Visit aryanattapt.id <ArrowIcon /></a>
		</div>
	</section>

	<section class="about-copy elaina-copy">
		<div class="section-label"><span>03</span><span>A helper in the lab</span></div>
		<div class="prose">
			<h2>Meet Elaina.</h2>
			<p>Elaina is my digital assistant for everyday lab work: checking systems, helping with code, and keeping notes moving. She’s part of the setup behind the scenes, while the experiments and decisions stay mine.</p>
			<div class="assistant-card" aria-label="Elaina status card">
				<div class="assistant-top">
					<span class="assistant-status"><i aria-hidden="true"></i> ACTIVE IN LAB</span>
					<span class="assistant-id">assistant://elaina</span>
				</div>
				<div class="assistant-roles">
					<span>code helper</span>
					<span>system checks</span>
					<span>note keeper</span>
				</div>
			</div>
		</div>
	</section>

	<section class="about-end">
		<p>Curious about something?</p>
		<a href="/blog">Take a look around the blog <ArrowIcon /></a>
	</section>
</div>

<style>
	.about-page { width: min(100% - 2rem, 940px); margin: 0 auto; padding: 3.7rem 0 1rem; }
	.about-hero { padding: 2rem 0 4.5rem; }
	.hero-badges { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.1rem; }
	.hero-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.35rem 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--text-muted);
		font: 500 12px/1.2 var(--font-mono);
	}
	.badge-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
	.eyebrow { margin-bottom: 1rem; color: var(--accent-hover); font-size: 0.76rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
	h1 { font-size: clamp(4rem, 9vw, 7.4rem); line-height: 0.91; letter-spacing: -0.08em; }
	h1 span { color: var(--accent-hover); }
	.about-hero > p:last-child { max-width: 600px; margin-top: 1.4rem; color: var(--text-muted); font-size: 1.125rem; line-height: 1.7; }
	.about-copy { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 2rem; padding: 2.4rem 0; border-top: 1px solid var(--border); }
	.section-label { display: flex; align-items: baseline; gap: 0.65rem; color: var(--text-muted); font-size: 0.82rem; }
	.section-label span:first-child { color: var(--coral); font: 700 0.72rem var(--font-mono); }
	.prose h2 { max-width: 620px; margin-bottom: 0.9rem; font-size: clamp(1.65rem, 3vw, 2.3rem); line-height: 1.15; }
	.maker-roles { margin-bottom: 0.85rem; color: var(--accent-hover); font: 500 12px/1.5 var(--font-mono); letter-spacing: 0.025em; }
	.prose p { max-width: 640px; margin-bottom: 0.85rem; color: var(--text-muted); font-size: 17px; line-height: 1.8; }

	.principles-grid, .bento-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
		margin: 1.25rem 0 0.75rem;
	}
	.principle-card, .bento-card {
		display: grid;
		gap: 0.35rem;
		align-content: start;
		padding: 1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-card);
	}
	.card-kicker { color: var(--accent-hover); font: 600 11px/1.2 var(--font-mono); letter-spacing: 0.08em; }
	.principle-card strong, .bento-card strong { font-family: var(--font-display); font-size: 1.08rem; color: var(--ink); line-height: 1.2; }
	.principle-card small, .bento-card small { color: var(--text-muted); font-size: 0.86rem; line-height: 1.45; }

	.assistant-card {
		margin-top: 1rem;
		padding: 1rem 1.15rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-card);
		max-width: 520px;
	}
	.assistant-top { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
	.assistant-status { display: inline-flex; align-items: center; gap: 0.45rem; color: var(--accent-hover); font: 600 11px/1 var(--font-mono); letter-spacing: 0.06em; }
	.assistant-status i { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
	.assistant-id { color: var(--text-muted); font: 500 12px/1 var(--font-mono); }
	.assistant-roles { display: flex; flex-wrap: wrap; gap: 0.45rem; }
	.assistant-roles span {
		padding: 0.3rem 0.65rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--paper-elevated);
		color: var(--ink);
		font: 500 12px/1.3 var(--font-mono);
	}

	.about-link, .about-end a { display: inline-flex; align-items: center; gap: 0.55rem; margin-top: 0.85rem; color: var(--accent-hover); font-weight: 700; }
	.about-end { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 2.2rem; padding: 1.4rem 1.5rem; border: 1px solid color-mix(in srgb, var(--accent) 38%, var(--border)); border-radius: var(--radius); background: var(--sprout); }
	.about-end p { font-family: var(--font-display); font-size: 1.1rem; font-weight: 600; color: var(--ink); }
	.about-end a { margin: 0; }

	@media (max-width: 760px) {
		.principles-grid, .bento-grid { grid-template-columns: 1fr; }
	}
	@media (max-width: 640px) {
		.about-page { width: min(100% - 1.5rem, 520px); padding-top: 2.8rem; }
		.about-hero { padding: 1.5rem 0 3rem; }
		h1 { font-size: clamp(3.7rem, 19vw, 5.5rem); }
		.about-hero > p:last-child { font-size: 1.03rem; }
		.about-copy { grid-template-columns: 1fr; gap: 0.75rem; padding: 1.8rem 0; }
		.about-end { align-items: flex-start; flex-direction: column; padding: 1.2rem; }
	}
</style>
