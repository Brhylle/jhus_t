<script lang="ts">
	import Header from '#lib/components/Header.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import PillarShowcase from '#lib/components/PillarShowcase.svelte';
	import DocumentationGallery from '#lib/components/DocumentationGallery.svelte';
	import CredentialsVault from '#lib/components/CredentialsVault.svelte';
	import ContactFooter from '#lib/components/ContactFooter.svelte';
	import LightboxModal from '#lib/components/LightboxModal.svelte';
	import ResumeChat from '#lib/components/ResumeChat.svelte';
	import { DOCS_MEDIA } from '#lib/data/media.ts';
	import { PROFILE } from '#lib/data/portfolio.ts';
	import type { DocMediaItem, LightboxItem, PillarId } from '#lib/types.ts';

	const docsLightboxItems: LightboxItem[] = DOCS_MEDIA.map((doc) => ({
		id: doc.id,
		title: doc.title,
		caption: doc.caption,
		image: doc.image
	}));

	let activePillar = $state<PillarId>('aml');
	let lightboxOpen = $state(false);
	let selectedItem = $state<LightboxItem | null>(null);
	let lightboxItems = $state<LightboxItem[]>(docsLightboxItems);

	function switchPillarAndScroll(pillar: PillarId) {
		activePillar = pillar;
		document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' });
	}

	function openDocLightbox(doc: DocMediaItem) {
		const target = docsLightboxItems.find((entry) => entry.id === doc.id) ?? {
			id: doc.id,
			title: doc.title,
			caption: doc.caption,
			image: doc.image
		};
		lightboxItems = docsLightboxItems;
		selectedItem = target;
		lightboxOpen = true;
	}

	function openLightboxGroup(item: LightboxItem, group: LightboxItem[]) {
		lightboxItems = group;
		selectedItem = item;
		lightboxOpen = true;
	}
</script>

<svelte:head>
	<title>{PROFILE.pageTitle}</title>
</svelte:head>

<Header onSelectPillar={switchPillarAndScroll} />
<main>
	<Hero onSelectPillar={switchPillarAndScroll} />
	<PillarShowcase bind:activePillar onOpenLightbox={openDocLightbox} />
	<DocumentationGallery onOpenLightbox={openDocLightbox} />
	<CredentialsVault onOpenCertificate={openLightboxGroup} />
</main>
<ContactFooter />
<LightboxModal
	bind:open={lightboxOpen}
	item={selectedItem}
	items={lightboxItems}
	onSelectItem={(item) => (selectedItem = item)}
/>
<ResumeChat />
