import type {
	CredentialItem,
	PillarCardSummary,
	PillarDetail,
	PillarId,
	ProfileInfo
} from '#lib/types.ts';

export const PROFILE: ProfileInfo = {
	name: 'Jhustiene Casey Dela Cruz',
	firstName: 'Jhustiene Casey',
	lastName: 'Dela Cruz',
	monogram: 'JC',
	tagline: 'Accounting • Markets • AML',
	pageTitle: 'Jhustiene Casey Dela Cruz | Accountant • Trader & Market Analyst • AML & Surveillance',
	statusBadge: 'Currently Building: Market Surveillance & AML Analyst',
	linkedinUrl: 'https://www.linkedin.com/in/dela-cruz-jhustiene-casey-b13791311',
	portfolioUrl: 'https://jhus-t.vercel.app/',
	portfolioLabel: 'jhus-t.vercel.app',
	email: 'delacruzjhustienecasey@gmail.com',
	phone: '09922981747',
	education: 'Pamantasan ng Lungsod ng Pasig • BS Accountancy',
	year: 2026
};

export const PILLAR_SUMMARIES: PillarCardSummary[] = [
	{
		id: 'aml',
		eyebrow: 'Pillar 01 • Active Focus',
		badge: 'Current',
		badgeVariant: 'active',
		title: 'Market Surveillance & AML',
		tabLabel: 'AML & Surveillance',
		summary:
			'KYC/EDD, transaction monitoring, SEC watchlist screening, STR/SAR reporting, and crypto financial crime.'
	},
	{
		id: 'trader',
		eyebrow: 'Pillar 02',
		badge: '+104.32% ROI',
		badgeVariant: 'mono',
		title: 'Trader & Market Analyst',
		tabLabel: 'Trader & Analyst',
		summary:
			'Derivatives & spot trading thesis, technical analysis, community education, and CEL 2nd Place finish.'
	},
	{
		id: 'accountant',
		eyebrow: 'Pillar 03',
		badge: 'BSA • PLP',
		badgeVariant: 'mono',
		title: 'Accountant',
		tabLabel: 'Accountant',
		summary:
			'Financial reporting, tax compliance, QuickBooks & Xero certified, and local government permit audits.'
	}
];

export const PILLAR_DETAILS: Record<PillarId, PillarDetail> = {
	aml: {
		id: 'aml',
		title: 'Market Surveillance & AML Analyst',
		subtitle: 'Active Career Focus — KYC/CDD/EDD, Transaction Monitoring & Financial Crime Prevention',
		highlights: [
			{ label: 'Deposits Supported', value: 'P5.4M+' },
			{ label: 'Loan Records Automated', value: '~2,000' },
			{ label: 'OJT Grade', value: '4.76' },
			{ label: 'Tools', value: 'Sumsub • Salesforce' }
		],
		experiences: [
			{
				role: 'Internship — KYC, Risk & AMLA Compliance',
				org: 'Producers Savings Bank Corporation (Cainta, Rizal)',
				period: 'Aug 2026 – Oct 2026',
				bullets: [
					'Automated loan term-date calculations for ~2,000 teacher-loan records using Excel formulas, saving ~3 hours of manual encoding.',
					'Conducted document completeness checks and data validation for customer accounts supporting KYC requirements and data quality.',
					'Assisted 30+ clients with new account openings representing P5.4M+ in combined deposits; performed KYC, risk assessments, and SEC watchlist screening.'
				]
			},
			{
				role: 'Market Analyst (KYC & Client Onboarding)',
				org: 'The Hideout — Under MEXC SEA',
				period: 'Jul 2026 – Dec 2026',
				bullets: [
					'Onboarded and managed cryptocurrency exchange clients, resolving KYC concerns and platform navigation for a base generating $200,000+ in volume.'
				]
			}
		]
	},
	trader: {
		id: 'trader',
		title: 'Trader & Market Analyst',
		subtitle: 'Financial Markets, Technical & Fundamental Research, Community Education',
		highlights: [
			{ label: 'Q1–Q2 2026 ROI', value: '+104.32%' },
			{ label: 'Spot Call Gain', value: '200%+' },
			{ label: 'Students Taught', value: '50+' },
			{ label: 'CEL Standing', value: '2nd Place PH' }
		],
		experiences: [
			{
				role: 'Market Analyst',
				org: 'The Hideout — Under MEXC SEA',
				period: 'Jul 2026 – Dec 2026',
				bullets: [
					'Only analyst awarded a performance-based bonus for consistency, reliability, and team contribution.',
					'Generated spot-market trade ideas achieving 200%+ gains on selected calls (e.g., $RAY 3x move).'
				]
			},
			{
				role: 'Financial Market Trader & Community Educator',
				org: 'Self-Employed / The Metamorphs (Community Leader)',
				period: '2023 – Present',
				bullets: [
					'Achieved 104.32% cumulative return across Q1–Q2 2026 derivatives trading via systematic risk management.',
					'Taught a 2-month mentorship program for 50+ students (100% satisfaction, 5-star average rating).',
					'Guest speaker for independent communities with 5,000+ and 1,000+ members; leads 60+ member group The Metamorphs.'
				]
			}
		]
	},
	accountant: {
		id: 'accountant',
		title: 'Accountant',
		subtitle: 'BS Accountancy (Pamantasan ng Lungsod ng Pasig) • Tax, Auditing & Financial Reporting',
		highlights: [
			{ label: 'SME Applicants Reviewed', value: '50+' },
			{ label: 'QuickBooks & Xero', value: 'Certified' },
			{ label: 'Lean Six Sigma', value: 'Green Belt' },
			{ label: 'Coursework', value: 'Audit • Tax • CIS' }
		],
		experiences: [
			{
				role: 'Business Permit Ledger Officer — Senior Associate (Contract)',
				org: 'Business Permit and Licensing Department — Pasig City',
				period: 'Jan 2026',
				bullets: [
					'Conducted initial financial statement analysis and supporting document reviews for 50+ SME permit applicants.',
					'Performed basic tax compliance assessments, identifying deficiencies and coordinating clarifications.'
				]
			},
			{
				role: 'Accounting Department Assistant (Contract)',
				org: 'Special Program for the Employment of Students (SPES)',
				period: 'Dec 2025',
				bullets: [
					'Supported routine accounting operations, record compliance, and inter-departmental coordination.'
				]
			}
		]
	}
};

export const CREDENTIALS: CredentialItem[] = [
	{
		title: 'Certified QuickBooks Online ProAdvisor',
		issuer: 'Intuit QuickBooks PH',
		cat: 'accounting',
		imageKey: 'quickbooks-proadvisor'
	},
	{
		title: 'XERO — Level 1 Certified Associate',
		issuer: 'Xero',
		cat: 'accounting',
		imageKey: 'xero-level-1'
	},
	{
		title: 'XERO — Level 2 Certified Professional',
		issuer: 'Xero',
		cat: 'accounting',
		imageKey: 'xero-level-2'
	},
	{
		title: 'XERO — Level 3 Certified Specialist',
		issuer: 'Xero',
		cat: 'accounting',
		imageKey: 'xero-level-3'
	},
	{
		title: 'XERO — Payroll Specialist',
		issuer: 'Xero',
		cat: 'accounting',
		imageKey: 'xero-payroll-specialist'
	},
	{
		title: 'Microcredential: Local Govt. Business Permit Ops',
		issuer: 'Pasig City BPLD / PLP',
		cat: 'accounting',
		imageKey: 'pasig-bpld-permit-ops'
	},
	{
		title: 'Microcredential: Permit Processing & FS Review (Jr)',
		issuer: 'Pasig City BPLD / PLP',
		cat: 'accounting',
		imageKey: 'pasig-bpld-fs-review-jr'
	},
	{
		title: 'Lean Six Sigma — Green Belt',
		issuer: 'Kennesaw State University',
		cat: 'accounting',
		imageKey: 'lean-six-sigma-green-belt'
	},
	{
		title: 'Lean Six Sigma — White Belt',
		issuer: 'Six Sigma PH',
		cat: 'accounting',
		imageKey: 'lean-six-sigma-white-belt'
	},
	{
		title: 'Fundamentals of CAMS Certification',
		issuer: 'Alison',
		cat: 'aml',
		imageKey: 'fundamentals-of-cams'
	},
	{
		title: 'Introduction to Anti-Money Laundering',
		issuer: 'Alison',
		cat: 'aml',
		imageKey: 'intro-to-aml'
	},
	{
		title: 'Transaction Monitoring',
		issuer: 'Compliance Suite Academy',
		cat: 'aml',
		imageKey: 'transaction-monitoring'
	},
	{
		title: 'AML Foundations & Core Concepts',
		issuer: 'LearnAML',
		cat: 'aml',
		imageKey: 'aml-foundations'
	},
	{
		title: 'AML Investigations & STR/SAR Reporting in Practice',
		issuer: 'LearnAML',
		cat: 'aml',
		imageKey: 'aml-investigations-str-sar'
	},
	{
		title: 'Customer & Enhanced Due Diligence in Practice',
		issuer: 'LearnAML',
		cat: 'aml',
		imageKey: 'cdd-edd-in-practice'
	},
	{
		title: 'Fraud Management & AML Diploma',
		issuer: 'Alison',
		cat: 'aml',
		imageKey: 'fraud-management-aml-diploma'
	},
	{
		title: 'Cryptoassets and Financial Crime',
		issuer: 'LearnAML',
		cat: 'aml',
		imageKey: 'cryptoassets-financial-crime'
	},
	{
		title: 'Smart Contracts 101: Coding for the Blockchain',
		issuer: 'Xaltius Academy',
		cat: 'aml',
		imageKey: 'smart-contracts-101'
	},
	{
		title: 'Certified Anti-Money Laundering Specialist (ACAMS)',
		issuer: 'ACAMS (In Progress)',
		cat: 'progress',
		imageKey: 'acams-cams'
	},
	{
		title: 'Sanctions Compliance in Practice',
		issuer: 'LearnAML (In Progress)',
		cat: 'progress',
		imageKey: 'sanctions-compliance'
	},
	{
		title: 'KYC & Customer Due Diligence Training',
		issuer: 'Alison (In Progress)',
		cat: 'progress',
		imageKey: 'kyc-cdd-training'
	},
	{
		title: 'AML & Customer Verification Training',
		issuer: 'Alison (In Progress)',
		cat: 'progress',
		imageKey: 'aml-customer-verification'
	},
	{
		title: 'Diploma in Blockchain Tech & Applications',
		issuer: 'Alison (In Progress)',
		cat: 'progress',
		imageKey: 'blockchain-tech-diploma'
	},
	{
		title: 'Cryptocurrency Masterclass',
		issuer: 'Alison (In Progress)',
		cat: 'progress',
		imageKey: 'cryptocurrency-masterclass'
	}
];
