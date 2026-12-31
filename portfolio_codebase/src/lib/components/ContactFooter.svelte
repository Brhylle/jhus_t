<script lang="ts">
	import { ArrowUpRight, Check } from '@lucide/svelte';
	import { PROFILE } from '#lib/data/portfolio.ts';

	type CopyTarget = 'email' | 'phone' | null;

	let copiedTarget = $state<CopyTarget>(null);
	let timeoutId: ReturnType<typeof setTimeout> | undefined;

	async function copyText(target: Exclude<CopyTarget, null>, value: string) {
		try {
			await navigator.clipboard.writeText(value);
			copiedTarget = target;
			if (timeoutId) clearTimeout(timeoutId);
			timeoutId = setTimeout(() => {
				copiedTarget = null;
			}, 1500);
		} catch {
			// Clipboard API may be unavailable in restricted contexts
		}
	}
</script>

<footer id="contact" class="border-t border-[var(--color-rule)] bg-[var(--color-canvas)]">
	<div class="mx-auto max-w-6xl px-5 py-16 sm:px-8">
		<div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
			<div class="lg:col-span-6">
				<h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
					Contact
				</h2>
				<p class="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-ink-secondary)]">
					Open to opportunities in Market Surveillance, AML Compliance, Financial Analysis, and
					Accounting.
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
				<button
					type="button"
					onclick={() => copyText('email', PROFILE.email)}
					class="inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-xs transition {copiedTarget ===
					'email'
						? 'border-[var(--color-cobalt)] text-[var(--color-ink)]'
						: 'border-[var(--color-rule-strong)] text-[var(--color-ink-secondary)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]'}"
				>
					{#if copiedTarget === 'email'}
						<Check class="h-3.5 w-3.5 text-[var(--color-cobalt)]" aria-hidden="true" />
						<span>Copied!</span>
					{:else}
						<span>{PROFILE.email}</span>
					{/if}
				</button>

				<button
					type="button"
					onclick={() => copyText('phone', PROFILE.phone)}
					class="inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-xs transition {copiedTarget ===
					'phone'
						? 'border-[var(--color-cobalt)] text-[var(--color-ink)]'
						: 'border-[var(--color-rule-strong)] text-[var(--color-ink-secondary)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]'}"
				>
					{#if copiedTarget === 'phone'}
						<Check class="h-3.5 w-3.5 text-[var(--color-cobalt)]" aria-hidden="true" />
						<span>Copied!</span>
					{:else}
						<span>{PROFILE.phone}</span>
					{/if}
				</button>

				<a
					href={PROFILE.linkedinUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-cobalt)] px-4 py-2 text-xs font-medium text-white transition hover:bg-[var(--color-cobalt-hover)]"
				>
					LinkedIn
					<ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
				</a>
			</div>
		</div>

		<div
			class="mt-12 flex flex-col justify-between gap-2 border-t border-[var(--color-rule)] pt-6 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center"
		>
			<p>© {PROFILE.year} {PROFILE.name}</p>
			<p>{PROFILE.education}</p>
		</div>
	</div>
</footer>
