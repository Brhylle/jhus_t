<script lang="ts">
	import { DOCS_MEDIA } from '#lib/data/media.ts';
	import type { DocMediaItem, GalleryFilter } from '#lib/types.ts';

	interface Props {
		onOpenLightbox: (doc: DocMediaItem) => void;
	}

	let { onOpenLightbox }: Props = $props();

	let activeFilter = $state<GalleryFilter>('all');

	const filterOptions: { id: GalleryFilter; label: string }[] = [
		{ id: 'all', label: `All (${DOCS_MEDIA.length})` },
		{
			id: 'aml',
			label: `AML & Surveillance (${DOCS_MEDIA.filter((d) => d.pillar === 'aml').length})`
		},
		{
			id: 'trader',
			label: `Trader & Analyst (${DOCS_MEDIA.filter((d) => d.pillar === 'trader').length})`
		},
		{
			id: 'accountant',
			label: `Accountant (${DOCS_MEDIA.filter((d) => d.pillar === 'accountant').length})`
		}
	];

	const filteredDocs = $derived(
		activeFilter === 'all' ? DOCS_MEDIA : DOCS_MEDIA.filter((doc) => doc.pillar === activeFilter)
	);

	const leadDoc = $derived(activeFilter === 'all' ? filteredDocs[0] : null);
	const gridDocs = $derived(activeFilter === 'all' ? filteredDocs.slice(1) : filteredDocs);
</script>

<section id="gallery" class="border-b border-[var(--color-rule)] bg-[var(--color-canvas)] py-20">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div
			class="mb-10 flex flex-col gap-6 border-b border-[var(--color-rule)] pb-6 md:flex-row md:items-end md:justify-between"
		>
			<div>
				<p class="mb-2 font-mono text-xs text-[var(--color-ink-muted)]">02 / Verified Evidence</p>
				<h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-3xl">
					Documentation &amp; Highlights
				</h2>
			</div>

			<div class="flex flex-wrap gap-5" role="group" aria-label="Filter gallery by pillar">
				{#each filterOptions as option (option.id)}
					<button
						type="button"
						aria-pressed={activeFilter === option.id}
						onclick={() => (activeFilter = option.id)}
						class="cursor-pointer border-b-2 pb-1 text-xs font-medium transition sm:text-sm {activeFilter ===
						option.id
							? 'border-[var(--color-cobalt)] text-[var(--color-ink)]'
							: 'border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'}"
					>
						{option.label}
					</button>
				{/each}
			</div>
		</div>

		{#if leadDoc}
			<button
				type="button"
				onclick={() => onOpenLightbox(leadDoc)}
				class="group mb-12 grid w-full cursor-pointer grid-cols-1 gap-6 border-b border-[var(--color-rule)] pb-12 text-left lg:grid-cols-12 lg:items-center lg:gap-10"
			>
				<div
					class="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-surface)] transition group-hover:border-[var(--color-rule-strong)] lg:col-span-7"
				>
					<enhanced:img
						src={leadDoc.image}
						alt={leadDoc.title}
						sizes="(min-width: 1024px) 640px, 100vw"
						class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
					/>
				</div>
				<div class="lg:col-span-5">
					<div class="mb-3 flex items-baseline gap-4">
						<span class="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">Fig. 01</span>
						<span class="text-xs text-[var(--color-ink-muted)]">{leadDoc.tag}</span>
					</div>
					<h3
						class="text-xl font-semibold tracking-tight text-[var(--color-ink)] transition group-hover:text-[var(--color-cobalt-hover)]"
					>
						{leadDoc.title}
					</h3>
					<p class="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
						{leadDoc.caption}
					</p>
					<p class="mt-5 font-mono text-xs text-[var(--color-ink-muted)]">Click to inspect full-size</p>
				</div>
			</button>
		{/if}

		<div class="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
			{#each gridDocs as doc, idx (doc.id)}
				<button
					type="button"
					onclick={() => onOpenLightbox(doc)}
					class="group flex cursor-pointer flex-col text-left"
				>
					<div
						class="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-surface)] transition group-hover:border-[var(--color-rule-strong)]"
					>
						<enhanced:img
							src={doc.image}
							alt={doc.title}
							sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
							class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
						/>
					</div>

					<div class="mt-3 flex items-baseline justify-between gap-3">
						<span class="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
							Fig. {String(activeFilter === 'all' ? idx + 2 : idx + 1).padStart(2, '0')}
						</span>
						<span class="text-xs text-[var(--color-ink-muted)]">{doc.tag}</span>
					</div>
					<h3
						class="mt-1 text-sm font-semibold text-[var(--color-ink)] transition group-hover:text-[var(--color-cobalt-hover)]"
					>
						{doc.title}
					</h3>
					<p class="mt-1 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
						{doc.caption}
					</p>
				</button>
			{/each}
		</div>
	</div>
</section>
