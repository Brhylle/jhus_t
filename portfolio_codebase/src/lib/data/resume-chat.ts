import { CREDENTIALS, PILLAR_DETAILS, PILLAR_SUMMARIES, PROFILE } from '#lib/data/portfolio.ts';

export interface ResumeFact {
	title: string;
	source: string;
	content: string;
	searchText: string;
}

const resumeFacts: ResumeFact[] = [
	{
		title: 'Professional overview',
		source: 'Resume · Profile',
		content: `${PROFILE.name} is a finance professional bridging accounting, trading analysis, and AML compliance. Current focus: market surveillance and AML.`,
		searchText: 'profile background career professional overview finance'
	},
	{
		title: 'Education',
		source: 'Resume · Education',
		content: `${PROFILE.name} studied ${PROFILE.education}.`,
		searchText: 'education degree university college school studied'
	},
	{
		title: 'Contact',
		source: 'Portfolio · Contact',
		content: `Email: ${PROFILE.email}. LinkedIn: ${PROFILE.linkedinUrl}.`,
		searchText: 'contact email linkedin reach'
	},
	...PILLAR_SUMMARIES.map((pillar) => {
		const detail = PILLAR_DETAILS[pillar.id];
		return {
			title: detail.title,
			source: `Resume · ${pillar.tabLabel}`,
			content: `${pillar.summary} Highlights: ${detail.highlights.map(({ label, value }) => `${label}: ${value}`).join('; ')}.`,
			searchText: `${pillar.title} ${pillar.tabLabel} skills tools strengths experience career`
		};
	}),
	...Object.values(PILLAR_DETAILS).flatMap((detail) =>
		detail.experiences.map((experience) => ({
			title: experience.role,
			source: `Resume · ${detail.title} · ${experience.org}`,
			content: `${experience.org} (${experience.period}). ${experience.bullets.join(' ')}`,
			searchText: `${detail.title} experience work job role employer responsibilities achievements`
		}))
	),
	...(['accounting', 'aml', 'progress'] as const).map((category) => {
		const credentials = CREDENTIALS.filter((credential) => credential.cat === category);
		const categoryLabel =
			category === 'accounting'
				? 'Accounting and tax credentials'
				: category === 'aml'
					? 'AML and compliance credentials'
					: 'Credentials in progress';

		return {
			title: categoryLabel,
			source: `Resume · ${categoryLabel}`,
			content: credentials
				.map((credential) => `${credential.title} — ${credential.issuer}`)
				.join('; '),
			searchText: `${categoryLabel} certifications qualifications training courses credential skills`
		};
	})
];

const stopWords = new Set([
	'a', 'about', 'an', 'and', 'are', 'at', 'can', 'could', 'did', 'do', 'does', 'for',
	'from', 'he', 'her', 'him', 'his', 'i', 'in', 'is', 'it', 'me', 'of', 'on', 'she',
	'so', 'tell', 'that', 'the', 'their', 'them', 'there', 'they', 'this', 'to', 'was',
	'were', 'what', 'when', 'where', 'which', 'who', 'why', 'with', 'would', 'you'
]);

const aliases: Record<string, string> = {
	background: 'profile',
	career: 'profile',
	certification: 'credential',
	certifications: 'credential',
	certified: 'credential',
	college: 'education',
	degree: 'education',
	employer: 'experience',
	experiences: 'experience',
	jobs: 'experience',
	qualifications: 'credential',
	school: 'education',
	skills: 'skill',
	studied: 'education',
	tools: 'skill',
	university: 'education',
	work: 'experience'
};

function tokenize(value: string): string[] {
	return value
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim()
		.split(/\s+/)
		.filter((token) => token.length > 1 && !stopWords.has(token))
		.map((token) => aliases[token] ?? token);
}

export function retrieveResumeFacts(query: string, limit = 3): ResumeFact[] {
	const queryTokens = [...new Set(tokenize(query))];
	if (queryTokens.length === 0) return [];

	return resumeFacts
		.map((fact) => {
			const factTokens = new Set(tokenize(`${fact.title} ${fact.content} ${fact.searchText}`));
			const matches = queryTokens.filter((token) => factTokens.has(token)).length;
			return { fact, matches, score: matches / queryTokens.length };
		})
		.filter(({ matches, score }) => matches > 0 && score >= 0.34)
		.sort((a, b) => b.score - a.score || b.matches - a.matches)
		.slice(0, limit)
		.map(({ fact }) => fact);
}
