<script lang="ts">
	import CredentialCard from '#lib/components/CredentialCard.svelte';
	import { getCertificateImage } from '#lib/data/certificates.ts';
	import { CREDENTIALS } from '#lib/data/portfolio.ts';
	import type { CredentialFilter, LightboxItem } from '#lib/types.ts';

	interface Props {
		onOpenCertificate: (item: LightboxItem, group: LightboxItem[]) => void;
	}

	let { onOpenCertificate }: Props = $props();

	let activeFilter = $state<CredentialFilter>('all');

	const filterOptions: { id: CredentialFilter; label: string }[] = [
		{ id: 'all', label: 'All' },
		{ id: 'aml', label: 'AML & Compliance' },
		{ id: 'accounting', label: 'Accounting & Tax' },
		{ id: 'progress', label: 'In Progress' }
	];

	const filteredCreds = $derived(
		activeFilter === 'all' ? CREDENTIALS : CREDENTIALS.filter((cred) => cred.cat === activeFilter)
	);

	const certLightboxItems = $derived<LightboxItem[]>(
		filteredCreds.flatMap((cred) => {
			const image = getCertificateImage(cred.imageKey);
			if (!image) return [];
			return [
				{
					id: `cert-${cred.imageKey}`,
					title: cred.title,
					caption: cred.issuer,
					image
				}
			];
		})
	);

	function openCert(imageKey: string) {
		const target = certLightboxItems.find((entry) => entry.id === `cert-${imageKey}`);
		if (!target) return;
		onOpenCertificate(target, certLightboxItems);
	}
</script>

<section id="credentials" class="bg-[var(--color-band)] py-20">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div
			class="mb-8 flex flex-col gap-6 border-b border-[var(--color-rule)] pb-6 md:flex-row md:items-end md:justify-between"
		>
			<div>
				<p class="mb-2 font-mono text-xs text-[var(--color-ink-muted)]">
					03 / Training &amp; Microcredentials
				</p>
				<h2 class="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-3xl">
					Credentials Vault ({CREDENTIALS.length})
				</h2>
			</div>

			<div class="flex flex-wrap gap-5" role="group" aria-label="Filter credentials by category">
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

		<!-- Clean ruled directory / ledger -->
		<div class="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
			{#each filteredCreds as cred (cred.imageKey)}
				<CredentialCard {cred} onOpen={openCert} />
			{/each}
		</div>
	</div>
</section>
