<script lang="ts">
	import { ArrowUpRight, Clock, Image as ImageIcon } from "@lucide/svelte";
	import { LinkPreview } from "bits-ui";
	import { getCertificateImage } from "#lib/data/certificates.ts";
	import { PROFILE } from "#lib/data/portfolio.ts";
	import type { CredentialItem } from "#lib/types.ts";

	interface Props {
		cred: CredentialItem;
		onOpen: (imageKey: string) => void;
	}

	let { cred, onOpen }: Props = $props();

	const certImage = $derived(getCertificateImage(cred.imageKey));
	let previewOpen = $state(false);
	const inProgress = $derived(cred.cat === "progress");

	function openCertificate() {
		previewOpen = false;
		onOpen(cred.imageKey);
	}
</script>

{#snippet details()}
	<span class="block min-w-0">
		<span
			class="block text-sm font-medium text-[var(--color-ink)] transition group-hover:text-[var(--color-cobalt-hover)]"
		>
			{cred.title}
		</span>
		<span class="mt-0.5 block text-xs text-[var(--color-ink-muted)]">
			{cred.issuer}
		</span>
	</span>
{/snippet}

{#if certImage && !inProgress}
	<div
		class="flex items-center justify-between gap-4 border-b border-[var(--color-rule)] transition hover:border-[var(--color-rule-strong)]"
	>
		<LinkPreview.Root
			bind:open={previewOpen}
			openDelay={150}
			closeDelay={100}
		>
			<LinkPreview.Trigger>
				{#snippet child({ props })}
					<button
						{...props}
						type="button"
						onclick={openCertificate}
						aria-haspopup="dialog"
						aria-label="Inspect certificate: {cred.title}, {cred.issuer}"
						class="group min-w-0 flex-1 cursor-pointer py-4 text-left"
					>
						{@render details()}
					</button>
				{/snippet}
			</LinkPreview.Trigger>
			<LinkPreview.Portal>
				<LinkPreview.Content
					side="top"
					align="start"
					sideOffset={4}
					collisionPadding={12}
					class="z-40 w-80 overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-canvas)] p-1.5 shadow-xl"
				>
					<enhanced:img
						src={certImage}
						alt="{cred.title} certificate"
						sizes="320px"
						class="h-auto max-h-64 w-full object-contain"
					/>
				</LinkPreview.Content>
			</LinkPreview.Portal>
		</LinkPreview.Root>
		<a
			href={PROFILE.linkedinUrl}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Verify {cred.title} on LinkedIn"
			class="shrink-0 p-1 text-[var(--color-ink-muted)] transition hover:text-[var(--color-ink)]"
		>
			<ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
		</a>
	</div>
{:else}
	<LinkPreview.Root openDelay={150} closeDelay={100}>
		<LinkPreview.Trigger
			href={PROFILE.linkedinUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="group flex items-center justify-between gap-4 border-b border-[var(--color-rule)] py-4 transition hover:border-[var(--color-rule-strong)]"
		>
			{@render details()}
			<ArrowUpRight
				class="mr-1 h-3.5 w-3.5 shrink-0 text-[var(--color-ink-muted)] transition group-hover:text-[var(--color-ink)]"
				aria-hidden="true"
			/>
		</LinkPreview.Trigger>
		<LinkPreview.Portal>
			<LinkPreview.Content
				side="top"
				align="start"
				sideOffset={4}
				collisionPadding={12}
				class="z-40 w-80 rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-canvas)] p-1.5 shadow-xl"
			>
				<div
					class="flex aspect-[16/11] flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-[var(--color-rule-strong)] p-5 text-center"
				>
					{#if inProgress}
						<Clock
							class="h-6 w-6 text-[var(--color-ink-muted)]"
							aria-hidden="true"
						/>
						<p class="text-sm font-medium text-[var(--color-ink)]">
							In progress
						</p>
						<p class="text-xs text-[var(--color-ink-muted)]">
							Not yet completed
						</p>
					{:else}
						<ImageIcon
							class="h-6 w-6 text-[var(--color-ink-muted)]"
							aria-hidden="true"
						/>
						<p class="text-sm font-medium text-[var(--color-ink)]">
							Coming soon
						</p>
						<p class="text-xs text-[var(--color-ink-muted)]">
							Certificate image not yet added
						</p>
					{/if}
				</div>
			</LinkPreview.Content>
		</LinkPreview.Portal>
	</LinkPreview.Root>
{/if}
