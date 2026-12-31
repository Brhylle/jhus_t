<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { ChevronLeft, ChevronRight, X } from '@lucide/svelte';
	import type { LightboxItem } from '#lib/types.ts';

	interface Props {
		open: boolean;
		item: LightboxItem | null;
		items: LightboxItem[];
		onSelectItem: (item: LightboxItem) => void;
	}

	let { open = $bindable(false), item, items, onSelectItem }: Props = $props();

	const currentIndex = $derived(item ? items.findIndex((entry) => entry.id === item.id) : -1);
	const canNavigate = $derived(items.length > 1 && currentIndex !== -1);

	function step(delta: number) {
		if (!canNavigate) return;
		const nextIndex = (currentIndex + delta + items.length) % items.length;
		onSelectItem(items[nextIndex]);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!open || !canNavigate) return;
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			step(-1);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			step(1);
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-[100] bg-black/90" />
		<Dialog.Content
			class="fixed top-1/2 left-1/2 z-[101] w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-canvas)] outline-none"
		>
			{#if item}
				<div
					class="flex items-center justify-between gap-4 border-b border-[var(--color-rule)] px-5 py-3.5"
				>
					<div class="min-w-0">
						<Dialog.Title class="truncate text-sm font-medium text-[var(--color-ink)]">
							{item.title}
						</Dialog.Title>
						<Dialog.Description class="truncate text-xs text-[var(--color-ink-muted)]">
							{item.caption}
						</Dialog.Description>
					</div>

					<div class="flex shrink-0 items-center gap-1.5">
						{#if canNavigate}
							<span class="mr-2 hidden font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums sm:inline">
								{currentIndex + 1} / {items.length}
							</span>
							<button
								type="button"
								aria-label="Previous image"
								onclick={() => step(-1)}
								class="cursor-pointer rounded-sm border border-[var(--color-rule)] p-1.5 text-[var(--color-ink-secondary)] transition hover:border-[var(--color-rule-strong)] hover:text-[var(--color-ink)]"
							>
								<ChevronLeft class="h-4 w-4" aria-hidden="true" />
							</button>
							<button
								type="button"
								aria-label="Next image"
								onclick={() => step(1)}
								class="cursor-pointer rounded-sm border border-[var(--color-rule)] p-1.5 text-[var(--color-ink-secondary)] transition hover:border-[var(--color-rule-strong)] hover:text-[var(--color-ink)]"
							>
								<ChevronRight class="h-4 w-4" aria-hidden="true" />
							</button>
						{/if}
						<Dialog.Close
							aria-label="Close lightbox"
							class="cursor-pointer rounded-sm border border-[var(--color-rule)] p-1.5 text-[var(--color-ink-secondary)] transition hover:border-[var(--color-rule-strong)] hover:text-[var(--color-ink)]"
						>
							<X class="h-4 w-4" aria-hidden="true" />
						</Dialog.Close>
					</div>
				</div>

				<div class="flex max-h-[75vh] items-center justify-center overflow-auto bg-[#060708] p-4">
					<enhanced:img
						src={item.image}
						alt={item.title}
						sizes="(min-width: 1024px) 860px, 100vw"
						class="max-h-[68vh] w-auto object-contain"
					/>
				</div>
			{/if}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
