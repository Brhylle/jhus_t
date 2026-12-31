<script lang="ts">
	import { PILLAR_SUMMARIES, PROFILE } from '#lib/data/portfolio.ts';
	import type { PillarId } from '#lib/types.ts';

	interface Props {
		onSelectPillar: (pillar: PillarId) => void;
	}

	let { onSelectPillar }: Props = $props();
</script>

<header class="sticky top-0 z-50 border-b border-[var(--color-rule)] bg-[var(--color-canvas)]/95">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
		<a href="#top" class="group flex items-center gap-3">
			<span
				class="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-surface)] font-mono text-xs font-medium tracking-tight text-[var(--color-ink)] transition group-hover:border-[var(--color-cobalt)]"
			>
				{PROFILE.monogram}
			</span>
			<span class="hidden text-sm font-medium tracking-tight text-[var(--color-ink)] sm:inline">
				{PROFILE.name}
			</span>
		</a>

		<nav aria-label="Primary" class="flex items-center gap-1 sm:gap-5">
			{#each PILLAR_SUMMARIES as pillar (pillar.id)}
				<button
					type="button"
					onclick={() => onSelectPillar(pillar.id)}
					class="cursor-pointer px-2 py-1 text-xs font-normal text-[var(--color-ink-secondary)] transition hover:text-[var(--color-ink)] sm:px-0 sm:text-sm"
				>
					{pillar.tabLabel}
				</button>
			{/each}
			<a
				href="#gallery"
				class="hidden text-sm text-[var(--color-ink-secondary)] transition hover:text-[var(--color-ink)] md:inline-block"
			>
				Docs
			</a>
			<a
				href="#credentials"
				class="hidden text-sm text-[var(--color-ink-secondary)] transition hover:text-[var(--color-ink)] md:inline-block"
			>
				Credentials
			</a>
			<a
				href="#contact"
				class="ml-1 rounded-sm border border-[var(--color-rule-strong)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition hover:border-[var(--color-ink)] sm:ml-2 sm:text-sm"
			>
				Contact
			</a>
		</nav>
	</div>
</header>
