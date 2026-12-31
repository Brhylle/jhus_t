import type { Picture } from '@sveltejs/enhanced-img';

export type PillarId = 'aml' | 'trader' | 'accountant';
export type GalleryFilter = 'all' | PillarId;
export type CredentialCategory = 'accounting' | 'aml' | 'progress';
export type CredentialFilter = 'all' | CredentialCategory;

export interface HighlightMetric {
	label: string;
	value: string;
}

export interface ExperienceItem {
	role: string;
	org: string;
	period: string;
	bullets: string[];
}

export interface PillarCardSummary {
	id: PillarId;
	eyebrow: string;
	badge: string;
	badgeVariant: 'active' | 'mono';
	title: string;
	tabLabel: string;
	summary: string;
}

export interface PillarDetail {
	id: PillarId;
	title: string;
	subtitle: string;
	highlights: HighlightMetric[];
	experiences: ExperienceItem[];
}

export interface DocMediaMeta {
	id: string;
	filename: string;
	pillar: PillarId;
	tag: string;
	title: string;
	caption: string;
}

export interface DocMediaItem extends DocMediaMeta {
	image: Picture;
}

export interface LightboxItem {
	id: string;
	title: string;
	caption: string;
	image: Picture;
}

export interface CredentialItem {
	title: string;
	issuer: string;
	cat: CredentialCategory;
	/** Base filename (without extension) to look up in src/lib/assets/certificates/ */
	imageKey: string;
}

export interface ProfileInfo {
	name: string;
	firstName: string;
	lastName: string;
	monogram: string;
	tagline: string;
	pageTitle: string;
	statusBadge: string;
	linkedinUrl: string;
	portfolioUrl: string;
	portfolioLabel: string;
	email: string;
	phone: string;
	education: string;
	year: number;
}
