<script lang="ts">
	let {
		currentPage,
		totalPages,
		loading = false,
		label = 'Pagination',
		onPageChange
	}: {
		currentPage: number;
		totalPages: number;
		loading?: boolean;
		label?: string;
		onPageChange: (nextPage: number) => void;
	} = $props();

	const pageWindow = $derived.by(() => {
		if (totalPages <= 1) return [];
		const start = Math.max(1, currentPage - 2);
		const end = Math.min(totalPages, currentPage + 2);
		const pages: number[] = [];
		for (let p = start; p <= end; p += 1) {
			pages.push(p);
		}
		return pages;
	});
</script>

{#if totalPages > 1}
	<nav class="pagination" aria-label={label}>
		<button
			type="button"
			class="page-step"
			disabled={loading || currentPage <= 1}
			onclick={() => onPageChange(currentPage - 1)}
		>
			Previous
		</button>

		<div class="page-numbers">
			{#each pageWindow as pageNum}
				<button
					type="button"
					class="page-number"
					class:active={pageNum === currentPage}
					aria-current={pageNum === currentPage ? 'page' : undefined}
					disabled={loading}
					onclick={() => onPageChange(pageNum)}
				>
					{pageNum}
				</button>
			{/each}
		</div>

		<button
			type="button"
			class="page-step"
			disabled={loading || currentPage >= totalPages}
			onclick={() => onPageChange(currentPage + 1)}
		>
			Next
		</button>
	</nav>
{/if}

<style>
	.pagination {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		flex-wrap: wrap;
		margin-top: 1.5rem;
		padding: 0.9rem 1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: var(--shadow-card);
	}

	.page-numbers {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		flex-wrap: wrap;
	}

	.page-step,
	.page-number {
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--ink);
		border-radius: var(--radius-sm);
		padding: 0.65rem 0.95rem;
		font-family: var(--font-mono);
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			transform var(--duration-fast) var(--ease-spring),
			border-color var(--duration-fast) ease,
			background-color var(--duration-fast) ease;
	}

	.page-step:hover:not(:disabled),
	.page-number:hover:not(:disabled) {
		transform: translateY(-1px);
		border-color: var(--border-strong);
	}

	.page-step:disabled,
	.page-number:disabled {
		opacity: 0.45;
		cursor: not-allowed;
		transform: none;
	}

	.page-number.active {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--paper);
	}

	@media (max-width: 840px) {
		.pagination {
			justify-content: center;
		}
	}
</style>
