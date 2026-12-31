<script lang="ts">
	import { Tabs } from 'bits-ui';
	import PillarPanel from '#lib/components/PillarPanel.svelte';
	import { PILLAR_SUMMARIES } from '#lib/data/portfolio.ts';
	import type { DocMediaItem, PillarId } from '#lib/types.ts';

	interface Props {
		activePillar: PillarId;
		onOpenLightbox: (doc: DocMediaItem) => void;
	}

	let { activePillar = $bindable<PillarId>('aml'), onOpenLightbox }: Props = $props();
</script>

<section id="pillars" class="border-b border-[var(--color-rule)] bg-[var(--color-band)] py-20">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<Tabs.Root bind:value={activePillar}>
			<div class="mb-10 flex flex-col gap-6 border-b border-[var(--color-rule)] md:flex-row md:items-end md:justify-between">
				<div class="pb-6">
					<p class="mb-2 font-mono text-xs text-[var(--color-ink-muted)]">01 / Career Profile</p>
					<h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-3xl">
						Experience by Discipline
					</h2>
				</div>

				<Tabs.List aria-label="Career Pillars" class="-mb-px flex flex-wrap gap-6">
					{#each PILLAR_SUMMARIES as pillar (pillar.id)}
						<Tabs.Trigger
							value={pillar.id}
							class="pillar-tab cursor-pointer border-b-2 border-transparent pb-4 text-sm font-medium text-[var(--color-ink-muted)] transition hover:text-[var(--color-ink)]"
						>
							{pillar.tabLabel}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>
			</div>

			{#each PILLAR_SUMMARIES as pillar (pillar.id)}
				<Tabs.Content value={pillar.id} class="outline-none">
					<PillarPanel pillarId={pillar.id} {onOpenLightbox} />
				</Tabs.Content>
			{/each}
		</Tabs.Root>
	</div>
</section>
