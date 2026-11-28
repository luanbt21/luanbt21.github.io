<script lang="ts">
	// A small picture of how a project works: a pipeline of steps, or a set of modules.
	let { steps, kind = "flow" }: { steps: string[]; kind?: "flow" | "set" } =
		$props();

	const label = $derived(
		kind === "flow"
			? `How it works: ${steps.join(", then ")}`
			: `Core modules: ${steps.join(", ")}`,
	);
</script>

<div class="frame" role="img" aria-label={label}>
	{#if kind === "set"}
		<div class="set">
			{#each steps as step, i}
				<span class="node" style:animation-delay="{i * 0.6}s">{step}</span>
			{/each}
		</div>
	{:else}
		<div class="flow">
			{#each steps as step, i}
				<span class="node">{step}</span>
				{#if i < steps.length - 1}
					<span class="link" style:--delay="{i * 0.35}s"></span>
				{/if}
			{/each}
		</div>
	{/if}
</div>

<style>
	.frame {
		container-type: inline-size;
		width: 100%;
	}

	.flow {
		display: flex;
		align-items: stretch;
	}

	.set {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.node {
		display: grid;
		flex: 1;
		min-width: 0;
		place-items: center;
		padding: 0.6rem 0.25rem;
		border: 1px solid color-mix(in srgb, var(--fx) 45%, transparent);
		background: var(--card-solid);
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1.2;
		text-align: center;
	}

	.link {
		position: relative;
		flex: 0 0 1.25rem;
		align-self: center;
		height: 2px;
		overflow: hidden;
		background: color-mix(in srgb, var(--fx) 30%, transparent);
	}

	/* A "packet" travelling from one step to the next */
	.link::after {
		content: "";
		position: absolute;
		inset: 0;
		background: var(--fx);
		transform: translateX(-100%);
		animation: travel-x 1.4s var(--delay) linear infinite;
	}

	@container (max-width: 22rem) {
		.flow {
			flex-direction: column;
			align-items: center;
		}

		.node {
			flex: none;
			width: 100%;
		}

		.link {
			flex-basis: 0.9rem;
			width: 2px;
			height: 0.9rem;
		}

		.link::after {
			transform: translateY(-100%);
			animation-name: travel-y;
		}
	}

	@media screen and (prefers-reduced-motion: no-preference) {
		.set .node {
			animation: light-up 2.4s ease-in-out infinite;
		}
	}

	@media print, (prefers-reduced-motion: reduce) {
		.link::after {
			display: none;
		}
	}

	@keyframes travel-x {
		to {
			transform: translateX(100%);
		}
	}

	@keyframes travel-y {
		to {
			transform: translateY(100%);
		}
	}

	@keyframes light-up {
		30% {
			border-color: var(--fx);
			background: color-mix(in srgb, var(--fx) 18%, var(--card-solid));
		}
	}
</style>
