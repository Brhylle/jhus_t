<script lang="ts">
	import { Menu, X } from "@lucide/svelte";
	import { slide } from "svelte/transition";
	import { PILLAR_SUMMARIES, PROFILE } from "#lib/data/portfolio.ts";
	import type { PillarId } from "#lib/types.ts";

	interface Props {
		onSelectPillar: (pillar: PillarId) => void;
	}

	let { onSelectPillar }: Props = $props();

	let menuOpen = $state(false);
	let width = $state(0);
	let menuButton = $state<HTMLButtonElement>();

	// Close the mobile menu when the screen grows to desktop size.
	$effect(() => {
		if (width >= 1024) menuOpen = false;
	});

	function selectPillar(id: PillarId) {
		menuOpen = false;
		onSelectPillar(id);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && menuOpen) {
			menuOpen = false;
			menuButton?.focus();
		}
	}

	const sectionLinks = [
		{ href: "#gallery", label: "Docs" },
		{ href: "#credentials", label: "Credentials" },
	];

	const desktopLink =
		"cursor-pointer text-sm text-[var(--color-ink-secondary)] transition hover:text-[var(--color-ink)]";
	const mobileLink =
		"block w-full cursor-pointer py-3 text-left text-sm text-[var(--color-ink-secondary)] transition hover:text-[var(--color-ink)]";
</script>

<svelte:window bind:innerWidth={width} onkeydown={handleKeydown} />

<header
	class="sticky top-0 z-50 border-b border-[var(--color-rule)] bg-[var(--color-canvas)]/95"
>
	<div
		class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8"
	>
		<a
			href="#top"
			class="group flex min-w-0 items-center gap-3"
			aria-label="{PROFILE.name}, back to top"
		>
			<span
				class="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-surface)] font-mono text-xs font-medium tracking-tight text-[var(--color-ink)] transition group-hover:border-[var(--color-cobalt)]"
			>
				{PROFILE.monogram}
			</span>
			<span
				class="truncate text-sm font-medium tracking-tight text-[var(--color-ink)] lg:hidden xl:inline"
			>
				{PROFILE.name}
			</span>
		</a>

		<div class="flex shrink-0 items-center gap-2 lg:gap-5">
			<nav aria-label="Primary" class="hidden items-center gap-5 lg:flex">
				{#each PILLAR_SUMMARIES as pillar (pillar.id)}
					<button
						type="button"
						onclick={() => selectPillar(pillar.id)}
						class={desktopLink}
					>
						{pillar.tabLabel}
					</button>
				{/each}
				{#each sectionLinks as link (link.href)}
					<a href={link.href} class={desktopLink}>{link.label}</a>
				{/each}
			</nav>

			<a
				href="#contact"
				onclick={() => (menuOpen = false)}
				class="rounded-sm border bg-[var(--color-cobalt)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition hover:border-[var(--color-ink)] sm:text-sm"
			>
				Contact
			</a>

			<button
				bind:this={menuButton}
				type="button"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				aria-label={menuOpen ? "Close menu" : "Open menu"}
				class="cursor-pointer p-2 text-[var(--color-ink)] lg:hidden"
			>
				{#if menuOpen}
					<X class="h-5 w-5" aria-hidden="true" />
				{:else}
					<Menu class="h-5 w-5" aria-hidden="true" />
				{/if}
			</button>
		</div>
	</div>

	<div id="mobile-menu" class="lg:hidden">
		{#if menuOpen}
			<nav
				aria-label="Mobile"
				transition:slide={{ duration: 200 }}
				class="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-[var(--color-rule)] bg-[var(--color-canvas)] px-5 py-2 sm:px-8"
			>
				{#each PILLAR_SUMMARIES as pillar (pillar.id)}
					<button
						type="button"
						onclick={() => selectPillar(pillar.id)}
						class={mobileLink}
					>
						{pillar.tabLabel}
					</button>
				{/each}
				{#each sectionLinks as link (link.href)}
					<a
						href={link.href}
						onclick={() => (menuOpen = false)}
						class={mobileLink}
					>
						{link.label}
					</a>
				{/each}
			</nav>
		{/if}
	</div>
</header>
