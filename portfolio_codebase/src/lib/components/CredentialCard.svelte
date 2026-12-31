<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import { getCertificateImage } from '#lib/data/certificates.ts';
	import { PROFILE } from '#lib/data/portfolio.ts';
	import type { CredentialItem } from '#lib/types.ts';

	interface Props {
		cred: CredentialItem;
		onOpen: (imageKey: string) => void;
	}

	let { cred, onOpen }: Props = $props();

	const certImage = $derived(getCertificateImage(cred.imageKey));
</script>

{#if certImage}
	<div class="flex flex-col gap-3 border-b border-[var(--color-rule)] py-5">
		<button
			type="button"
			onclick={() => onOpen(cred.imageKey)}
			class="group aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-canvas)] text-left transition hover:border-[var(--color-rule-strong)]"
			aria-label="Inspect certificate: {cred.title}"
		>
			<enhanced:img
				src={certImage}
				alt="{cred.title} certificate"
				sizes="(min-width: 1024px) 520px, 100vw"
				class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
			/>
		</button>
		<div class="flex items-start justify-between gap-4">
			<div>
				<p class="text-sm font-medium text-[var(--color-ink)]">{cred.title}</p>
				<p class="mt-0.5 text-xs text-[var(--color-ink-muted)]">{cred.issuer}</p>
			</div>
			<a
				href={PROFILE.linkedinUrl}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Verify {cred.title} on LinkedIn"
				class="shrink-0 p-1 text-[var(--color-ink-muted)] transition hover:text-[var(--color-ink)]"
			>
				<ArrowUpRight class="h-4 w-4" aria-hidden="true" />
			</a>
		</div>
	</div>
{:else}
	<a
		href={PROFILE.linkedinUrl}
		target="_blank"
		rel="noopener noreferrer"
		class="group flex items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-4 transition hover:border-[var(--color-rule-strong)]"
	>
		<div class="min-w-0">
			<p
				class="text-sm font-medium text-[var(--color-ink)] transition group-hover:text-[var(--color-cobalt-hover)]"
			>
				{cred.title}
			</p>
			<p class="mt-0.5 text-xs text-[var(--color-ink-muted)]">{cred.issuer}</p>
		</div>
		<ArrowUpRight
			class="h-3.5 w-3.5 shrink-0 text-[var(--color-ink-muted)] transition group-hover:text-[var(--color-ink)]"
			aria-hidden="true"
		/>
	</a>
{/if}
