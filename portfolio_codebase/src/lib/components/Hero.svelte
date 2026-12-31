<script lang="ts">
	import { ArrowUpRight, Download } from "@lucide/svelte";
	import portrait from "#lib/assets/hero-portrait.jpg";
	import {
		CREDENTIALS,
		PILLAR_DETAILS,
		PILLAR_SUMMARIES,
		PROFILE,
	} from "#lib/data/portfolio.ts";
	import type { PillarId } from "#lib/types.ts";
	import resumePdf from "../assets/jhustiene-casey-dela-cruz-resume.pdf";

	interface Props {
		onSelectPillar: (pillar: PillarId) => void;
	}

	let { onSelectPillar }: Props = $props();

	// The pillar being "looked through". Hovering or focusing a pillar changes it.
	let lens = $state<PillarId>("aml");
	const detail = $derived(PILLAR_DETAILS[lens]);

	const inProgress = CREDENTIALS.filter((c) => c.cat === "progress").length;
	const completed = CREDENTIALS.length - inProgress;

	const ticker = [
		["Q1–Q2 2026 ROI", "+104.32%"],
		["Deposits supported", "P5.4M+"],
		["Loan records automated", "~2,000"],
		["CEL standing", "2nd Place PH"],
		["Students taught", "50+"],
		["OJT grade", "4.76"],
		["Credentials completed", String(completed)],
	];
</script>

<section
	id="top"
	class="hero relative isolate overflow-hidden border-b border-[var(--color-rule)]"
>
	<div class="grid-bg absolute inset-0 -z-10" aria-hidden="true"></div>

	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div
			class="grid items-center gap-12 py-12 lg:grid-cols-[22rem_1fr] lg:gap-16 lg:py-16"
		>
			<!-- Text comes first in the page, and sits on the right on large screens -->
			<div class="min-w-0">
				<p
					class="flex items-center gap-2 font-mono text-xs text-[var(--color-ink-secondary)] sm:text-sm"
				>
					<span class="relative flex h-2 w-2 shrink-0">
						<span
							class="absolute inline-flex h-full w-full rounded-full bg-[var(--color-cobalt)] opacity-60 motion-safe:animate-ping"
						></span>
						<span
							class="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-cobalt)]"
						></span>
					</span>
					{PROFILE.statusBadge}
				</p>

				<h1
					class="mt-5 text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-[var(--color-ink)]"
				>
					<span class="block">{PROFILE.firstName}</span>
					<span class="surname block">{PROFILE.lastName}</span>
				</h1>

				<p
					class="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg"
				>
					I check the <button
						type="button"
						class={["word", { on: lens === "accountant" }]}
						onclick={() => (lens = "accountant")}
					>
						books
					</button>, read the
					<button
						type="button"
						class={["word", { on: lens === "trader" }]}
						onclick={() => (lens = "trader")}
					>
						markets
					</button>
					and watch for
					<button
						type="button"
						class={["word", { on: lens === "aml" }]}
						onclick={() => (lens = "aml")}
					>
						red flags
					</button>. A finance professional bridging accounting,
					trading analysis and AML compliance.
				</p>

				<div class="mt-8 flex flex-wrap gap-3">
					<a
						href={PROFILE.linkedinUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-sm bg-[var(--color-cobalt)] px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[var(--color-cobalt-hover)]"
					>
						See my LinkedIn <ArrowUpRight
							class="h-4 w-4"
							aria-hidden="true"
						/>
					</a>
					<a
						href={resumePdf}
						download="Jhustiene_Casey_Dela_Cruz_Resume.pdf"
						class="inline-flex items-center gap-2 rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-[var(--color-cobalt)]"
					>
						<Download class="h-4 w-4" aria-hidden="true" /> Download
						Resume
					</a>
				</div>

				<p class="mt-6 font-mono text-xs text-[var(--color-ink-muted)]">
					BS Accountancy, PLP • {completed} credentials completed • {inProgress}
					in progress
				</p>
			</div>

			<!-- Photo and live stats, on the left on large screens -->
			<figure
				class="mx-auto w-full max-w-sm lg:order-first lg:max-w-none"
			>
				<div class="relative p-2">
					<span class="corner top-0 left-0 border-t-2 border-l-2"
					></span>
					<span class="corner top-0 right-0 border-t-2 border-r-2"
					></span>
					<span class="corner bottom-0 left-0 border-b-2 border-l-2"
					></span>
					<span class="corner right-0 bottom-0 border-r-2 border-b-2"
					></span>

					<div
						class="relative aspect-[4/5] overflow-hidden bg-[var(--color-surface)]"
					>
						<img
							src={portrait}
							alt="Portrait of {PROFILE.name}"
							width="384"
							height="480"
							fetchpriority="high"
							class="h-full w-full object-cover"
						/>
						<div
							class="shade absolute inset-0"
							aria-hidden="true"
						></div>
						{#key lens}
							<div
								class="scan absolute inset-x-0 h-24"
								aria-hidden="true"
							></div>
						{/key}
					</div>

					<div class="bg-[var(--color-surface)] p-4">
						<p
							class="mb-2 font-mono text-[11px] tracking-widest text-[var(--color-ink-secondary)] uppercase"
						>
							Case file: {PROFILE.monogram} / {lens === "aml"
								? "AML"
								: lens === "trader"
									? "Markets"
									: "Accounting"}
						</p>
						<dl aria-live="polite">
							{#each detail.highlights as item (item.label)}
								<div
									class="flex justify-between gap-3 border-t border-[var(--color-rule)] py-1.5 text-xs"
								>
									<dt
										class="text-[var(--color-ink-secondary)]"
									>
										{item.label}
									</dt>
									<dd
										class="text-right font-mono font-semibold text-[var(--color-ink)]"
									>
										{item.value}
									</dd>
								</div>
							{/each}
						</dl>
					</div>
				</div>
			</figure>
		</div>

		<div class="grid border-t border-[var(--color-rule)] md:grid-cols-3">
			{#each PILLAR_SUMMARIES as pillar, i (pillar.id)}
				<button
					type="button"
					onpointerenter={() => (lens = pillar.id)}
					onfocus={() => (lens = pillar.id)}
					onclick={() => onSelectPillar(pillar.id)}
					class="group relative cursor-pointer border-[var(--color-rule)] py-6 text-left transition md:border-r md:px-6 md:last:border-r-0 {lens ===
					pillar.id
						? 'bg-[var(--color-surface)]'
						: ''} max-md:border-b max-md:px-4"
				>
					<span
						class="absolute top-0 left-0 h-0.5 bg-[var(--color-cobalt)] transition-all duration-500 {lens ===
						pillar.id
							? 'w-full'
							: 'w-0'}"
					></span>
					<span
						class="flex justify-between font-mono text-xs text-[var(--color-ink-muted)]"
					>
						<span>0{i + 1}</span><span>{pillar.badge}</span>
					</span>
					<span
						class="mt-3 flex items-center justify-between gap-2 font-semibold text-[var(--color-ink)]"
					>
						{pillar.title}
						<ArrowUpRight
							class="h-4 w-4 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1"
							aria-hidden="true"
						/>
					</span>
					<span
						class="mt-2 block text-sm leading-relaxed text-[var(--color-ink-muted)]"
					>
						{pillar.summary}
					</span>
				</button>
			{/each}
		</div>
	</div>

	<div
		class="ticker overflow-hidden border-t border-[var(--color-rule)] py-3"
	>
		<div class="track flex w-max">
			{#each [0, 1] as copy (copy)}
				<ul class="flex shrink-0" aria-hidden={copy === 1}>
					{#each ticker as [label, value] (label)}
						<li
							class="flex items-center gap-2 px-6 font-mono text-xs whitespace-nowrap"
						>
							<span
								class="text-[var(--color-cobalt)]"
								aria-hidden="true"
							>
								▲
							</span>
							<span class="text-[var(--color-ink-muted)]">
								{label}
							</span>
							<span class="font-semibold text-[var(--color-ink)]">
								{value}
							</span>
						</li>
					{/each}
				</ul>
			{/each}
		</div>
	</div>
</section>

<style>
	.hero {
		background: radial-gradient(
			60rem 30rem at 15% 25%,
			color-mix(in srgb, var(--color-cobalt) 18%, transparent),
			transparent 70%
		);
	}
	.grid-bg {
		background-image: linear-gradient(
				var(--color-rule) 1px,
				transparent 1px
			),
			linear-gradient(90deg, var(--color-rule) 1px, transparent 1px);
		background-size: 48px 48px;
		opacity: 0.45;
		mask-image: radial-gradient(ellipse at 50% 30%, black, transparent 72%);
	}
	.surname {
		width: fit-content;
		background: linear-gradient(100deg, var(--color-cobalt), #7dd3fc);
		background-clip: text;
		color: transparent;
		padding-bottom: 0.08em;
	}
	.word {
		cursor: pointer;
		color: var(--color-ink);
		border-bottom: 2px solid var(--color-rule-strong);
		transition: border-color 0.2s;
	}
	.word:hover,
	.word.on {
		border-color: var(--color-cobalt);
	}
	.corner {
		position: absolute;
		width: 1.75rem;
		height: 1.75rem;
		border-color: var(--color-cobalt);
	}
	.shade {
		background: linear-gradient(
			to bottom,
			transparent 82%,
			var(--color-surface)
		);
	}
	.scan {
		top: -6rem;
		background: linear-gradient(
			to bottom,
			transparent,
			color-mix(in srgb, var(--color-cobalt) 45%, transparent),
			transparent
		);
		opacity: 0;
		animation: scan 1.1s ease-out;
	}
	@keyframes scan {
		from {
			top: -6rem;
			opacity: 1;
		}
		to {
			top: 100%;
			opacity: 0.4;
		}
	}
	.track {
		animation: ticker 36s linear infinite;
	}
	.ticker:hover .track {
		animation-play-state: paused;
	}
	@keyframes ticker {
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.scan,
		.track {
			animation: none;
		}
		.ticker {
			overflow-x: auto;
		}
	}
</style>
