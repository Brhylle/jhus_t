<script lang="ts">
	import { ArrowUpRight } from "@lucide/svelte";
	import { PILLAR_SUMMARIES, PROFILE } from "#lib/data/portfolio.ts";
	import type { PillarId } from "#lib/types.ts";
	import resumePdf from "../assets/jhustiene-casey-dela-cruz-resume.pdf";

	interface Props {
		onSelectPillar: (pillar: PillarId) => void;
	}

	let { onSelectPillar }: Props = $props();

	const snapshot = [
		{ label: "Education", value: "BS Accountancy, PLP" },
		{ label: "Q1–Q2 2026 ROI", value: "+104.32%" },
		{ label: "Deposits Supported", value: "P5.4M+" },
		{ label: "Credentials", value: "24 Logged" },
	];
</script>

<section
	id="top"
	class="border-b border-[var(--color-rule)] bg-[var(--color-canvas)]"
>
	<div class="mx-auto max-w-6xl px-5 pt-16 pb-0 sm:px-8 sm:pt-24">
		<!-- Asymmetric editorial intro -->
		<div
			class="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12 lg:items-end lg:gap-10"
		>
			<div class="lg:col-span-8">
				<p
					class="mb-5 flex items-center gap-2.5 text-sm text-[var(--color-ink-secondary)]"
				>
					<span
						class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-cobalt)]"
					></span>
					{PROFILE.statusBadge}
				</p>

				<h1
					class="text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--color-ink)] sm:text-5xl lg:text-6xl"
				>
					{PROFILE.firstName}
					<span class="whitespace-nowrap">{PROFILE.lastName}</span>
				</h1>

				<p
					class="mt-6 max-w-xl text-base leading-relaxed font-normal text-[var(--color-ink-secondary)] sm:text-[17px]"
				>
					A multidisciplinary finance professional bridging accounting
					rigor, financial market trading &amp; analysis, and market
					surveillance &amp; AML compliance.
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-4">
					<a
						href={PROFILE.linkedinUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-sm bg-[var(--color-cobalt)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--color-cobalt-hover)]"
					>
						See my LinkedIn
						<ArrowUpRight class="h-4 w-4" aria-hidden="true" />
					</a>
					<!-- Download Resume -->
					<a
						href={resumePdf}
						download="Jhustiene_Casey_Dela_Cruz_Resume.pdf"
						class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 border border-blue-500/40 text-blue-300 font-semibold text-sm transition"
					>
						<svg
							class="w-4 h-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
							/>
						</svg>
						Download Resume
					</a>
				</div>
			</div>

			<!-- Right column: compact hairline dossier snapshot -->
			<aside class="lg:col-span-4">
				<dl
					class="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]"
				>
					{#each snapshot as row (row.label)}
						<div
							class="flex items-baseline justify-between gap-4 py-3"
						>
							<dt class="text-xs text-[var(--color-ink-muted)]">
								{row.label}
							</dt>
							<dd
								class="font-mono text-xs font-medium text-[var(--color-ink)] tabular-nums"
							>
								{row.value}
							</dd>
						</div>
					{/each}
				</dl>
			</aside>
		</div>

		<!-- Hairline-ruled 3-pillar index strip (no boxes) -->
		<div
			class="grid grid-cols-1 divide-y divide-[var(--color-rule)] border-t border-[var(--color-rule)] md:grid-cols-3 md:divide-x md:divide-y-0"
		>
			{#each PILLAR_SUMMARIES as pillar, index (pillar.id)}
				<button
					type="button"
					onclick={() => onSelectPillar(pillar.id)}
					class="group cursor-pointer py-7 text-left transition md:px-7 md:first:pl-0 md:last:pr-0"
				>
					<div
						class="mb-2.5 flex items-baseline justify-between gap-3"
					>
						<span
							class="font-mono text-xs text-[var(--color-ink-muted)]"
						>
							0{index + 1}
						</span>
						<span
							class="font-mono text-xs text-[var(--color-ink-secondary)]"
						>
							{pillar.badge}
						</span>
					</div>
					<h3
						class="text-base font-semibold tracking-tight text-[var(--color-ink)] transition group-hover:text-[var(--color-cobalt-hover)]"
					>
						{pillar.title}
					</h3>
					<p
						class="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]"
					>
						{pillar.summary}
					</p>
				</button>
			{/each}
		</div>
	</div>
</section>
