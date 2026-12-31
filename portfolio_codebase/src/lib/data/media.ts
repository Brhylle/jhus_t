import producersBankOjt from '../assets/producers-bank-ojt.jpg?enhanced';
import hideoutAlpha2nd from '../assets/hideout-alpha-2nd.jpg?enhanced';
import beyondPsychologyPanel from '../assets/beyond-psychology-panel.jpg?enhanced';
import bitgetRoi104 from '../assets/bitget-roi-104.jpg?enhanced';
import cumulativePnl107 from '../assets/cumulative-pnl-107.jpg?enhanced';
import masteringPriceAction from '../assets/mastering-price-action.jpg?enhanced';
import raySpotlight200 from '../assets/ray-spotlight-200.jpg?enhanced';
import tradingExcellenceAward from '../assets/trading-excellence-award.jpg?enhanced';
import pasigBpldMicrocredential from '../assets/pasig-bpld-microcredential.jpg?enhanced';
import pasigSpesAccounting from '../assets/pasig-spes-accounting.jpg?enhanced';
import type { DocMediaItem } from '#lib/types.ts';

export const DOCS_MEDIA: DocMediaItem[] = [
	{
		id: 'producers-bank-ojt',
		filename: 'producers-bank-ojt.jpg',
		pillar: 'aml',
		tag: 'AML & Compliance',
		title: 'Producers Savings Bank — OJT Certification',
		caption:
			'400 hours OJT completed (Grade: 4.76) — KYC, EDD, SEC watchlist screening & AMLA compliance.',
		image: producersBankOjt
	},
	{
		id: 'hideout-alpha-2nd',
		filename: 'hideout-alpha-2nd.jpg',
		pillar: 'trader',
		tag: 'Competition',
		title: 'Hideout Alpha — 2nd Overall (CEL Championship)',
		caption: '2nd Place in the Crypto Esports League trading competition in the Philippines.',
		image: hideoutAlpha2nd
	},
	{
		id: 'beyond-psychology-panel',
		filename: 'beyond-psychology-panel.jpg',
		pillar: 'trader',
		tag: 'Market Analyst',
		title: 'The Hideout — Beyond Psychology Live Session',
		caption: 'Featured Market Analyst & speaker on building trading confidence through data.',
		image: beyondPsychologyPanel
	},
	{
		id: 'bitget-roi-104',
		filename: 'bitget-roi-104.jpg',
		pillar: 'trader',
		tag: 'Performance',
		title: 'Bitget Total ROI (+104.32%)',
		caption: 'Verified Q1–Q2 2026 derivatives trading cumulative return (Jan 1 – Jun 30, 2026).',
		image: bitgetRoi104
	},
	{
		id: 'cumulative-pnl-107',
		filename: 'cumulative-pnl-107.jpg',
		pillar: 'trader',
		tag: 'Equity Curve',
		title: 'Cumulative P&L (+107.91%)',
		caption: 'Multi-week equity curve performance tracking (Sep 2 – Oct 1, 2026).',
		image: cumulativePnl107
	},
	{
		id: 'mastering-price-action',
		filename: 'mastering-price-action.jpg',
		pillar: 'trader',
		tag: 'Mentorship',
		title: 'Mastering Price Action — Live Session',
		caption: 'Community mentorship session decoding market behavior through price movements.',
		image: masteringPriceAction
	},
	{
		id: 'ray-spotlight-200',
		filename: 'ray-spotlight-200.jpg',
		pillar: 'trader',
		tag: 'Spot Call',
		title: 'Analyst Spotlight: $RAY (+200% / 3x on Spot)',
		caption: 'Aug 25 thesis to Sep 27 move (+200.97%) published at The Hideout.',
		image: raySpotlight200
	},
	{
		id: 'trading-excellence-award',
		filename: 'trading-excellence-award.jpg',
		pillar: 'trader',
		tag: 'Recognition',
		title: 'Trading Excellence Award',
		caption: 'The Hideout Alpha Program special award (June 13, 2026, Tagaytay City).',
		image: tradingExcellenceAward
	},
	{
		id: 'pasig-bpld-microcredential',
		filename: 'pasig-bpld-microcredential.jpg',
		pillar: 'accountant',
		tag: 'Tax & Audit',
		title: 'Pasig City BPLD — Microcredential Certificate',
		caption: 'Foundations of Local Government Business Permit & Licensing Operations (40 hrs).',
		image: pasigBpldMicrocredential
	},
	{
		id: 'pasig-spes-accounting',
		filename: 'pasig-spes-accounting.jpg',
		pillar: 'accountant',
		tag: 'Accounting',
		title: 'Pasig City SPES — Accounting Dept. Assistant',
		caption: '160 hours rendered in Accounting Department operations (Nov–Dec 2025).',
		image: pasigSpesAccounting
	}
];
