<script lang="ts">
	import { onMount } from 'svelte';

	let { color = 'var(--accent)' }: { color?: string } = $props();
	let progress = $state(0);

	onMount(() => {
		const updateProgress = () => {
			const doc = document.documentElement;
			const maxScroll = doc.scrollHeight - window.innerHeight;
			if (maxScroll <= 0) {
				progress = 0;
				return;
			}
			progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
		};

		updateProgress();
		window.addEventListener('scroll', updateProgress, { passive: true });
		window.addEventListener('resize', updateProgress, { passive: true });

		return () => {
			window.removeEventListener('scroll', updateProgress);
			window.removeEventListener('resize', updateProgress);
		};
	});
</script>

<div class="reading-progress" aria-hidden="true">
	<div class="reading-progress-bar" style={`width: ${progress}%; background: ${color};`}></div>
</div>

<style>
	.reading-progress {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		z-index: 40;
		background: transparent;
		pointer-events: none;
	}

	.reading-progress-bar {
		height: 100%;
		width: 0%;
		transition: width 60ms linear;
	}

	@media (prefers-reduced-motion: reduce) {
		.reading-progress-bar {
			transition: none;
		}
	}
</style>
