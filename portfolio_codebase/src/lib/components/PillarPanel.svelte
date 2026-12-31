<script lang="ts">
	import { DOCS_MEDIA } from '#lib/data/media.ts';
	import { PILLAR_DETAILS } from '#lib/data/portfolio.ts';
	import type { DocMediaItem, PillarId } from '#lib/types.ts';

	interface Props {
		pillarId: PillarId;
		onOpenLightbox: (doc: DocMediaItem) => void;
	}

	let { pillarId, onOpenLightbox }: Props = $props();

	const data = $derived(PILLAR_DETAILS[pillarId]);
	const relatedDocs = $derived(DOCS_MEDIA.filter((doc) => doc.pillar === pillarId));
</script>

<div class="space-y-12">
	<!-- Pillar intro -->
	<div>
		<h3 class="text-xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-2xl">
			{data.title}
		</h3>
		<p class="mt-1.5 text-sm text-[var(--color-ink-secondary)]">{data.subtitle}</p>

		<!-- Key figures strip separated by hairlines -->
		<dl
			class="mt-8 grid grid-cols-2 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] sm:grid-cols-4 sm:divide-x sm:divide-y-0"
		>
			{#each data.highlights as metric (metric.label)}
				<div class="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0">
					<dt class="text-xs text-[var(--color-ink-muted)]">{metric.label}</dt>
					<dd class="mt-1 font-mono text-base font-medium text-[var(--color-ink)] tabular-nums">
						{metric.value}
					</dd>
				</div>
			{/each}
		</dl>
	</div>

	<!-- Swiss 2-column experience ledger -->
	<div class="divide-y divide-[var(--color-rule)]">
		{#each data.experiences as exp (exp.role)}
			<article class="grid grid-cols-1 gap-4 py-8 first:pt-0 lg:grid-cols-12 lg:gap-8">
				<div class="lg:col-span-4">
					<p class="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">{exp.period}</p>
					<p class="mt-1.5 text-sm font-medium text-[var(--color-ink-secondary)]">{exp.org}</p>
				</div>
				<div class="lg:col-span-8">
					<h4 class="text-base font-semibold text-[var(--color-ink)]">{exp.role}</h4>
					<ul class="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
						{#each exp.bullets as bullet, idx (idx)}
							<li class="flex gap-3">
								<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-ink-muted)]"></span>
								<span>{bullet}</span>
							</li>
						{/each}
					</ul>
				</div>
			</article>
		{/each}
	</div>

	<!-- Attached documentation plates -->
	<div class="border-t border-[var(--color-rule)] pt-10">
		<div class="mb-6 flex items-baseline justify-between">
			<h4 class="text-sm font-medium text-[var(--color-ink)]">Attached Documentation</h4>
			<span class="font-mono text-xs text-[var(--color-ink-muted)]">
				{relatedDocs.length} {relatedDocs.length === 1 ? 'item' : 'items'}
			</span>
		</div>

		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each relatedDocs as doc (doc.id)}
				<button
					type="button"
					onclick={() => onOpenLightbox(doc)}
					class="group cursor-pointer text-left"
				>
					<div
						class="aspect-[16/10] overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-canvas)] transition group-hover:border-[var(--color-rule-strong)]"
					>
						<enhanced:img
							src={doc.image}
							alt={doc.title}
							sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
							class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
						/>
					</div>
					<p class="mt-2.5 text-sm font-medium text-[var(--color-ink)] transition group-hover:text-[var(--color-cobalt-hover)]">
						{doc.title}
					</p>
					<p class="mt-0.5 text-xs text-[var(--color-ink-muted)]">{doc.tag}</p>
				</button>
			{/each}
		</div>
	</div>
</div>
