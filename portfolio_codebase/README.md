# Jhustiene Casey Dela Cruz — Portfolio

Portfolio website showcasing three career pillars:
1. **Market Surveillance & AML Analyst** (Current Focus)
2. **Trader & Market Analyst**
3. **Accountant**

## Tech Stack
- **Framework:** SvelteKit 3 (`@sveltejs/kit` 3.7) with Svelte 5 runes
- **Language:** TypeScript (strict mode + `svelte-check`)
- **Styling:** Tailwind CSS 4 with `@tailwindcss/vite`
- **Accessible Primitives:** Bits UI (`Tabs`, `Dialog`)
- **Icons:** `@lucide/svelte`
- **Images:** `@sveltejs/enhanced-img` (automatic AVIF/WebP responsive `<picture>` optimization)
- **Fonts:** Fontsource (`@fontsource/poppins`, `@fontsource/jetbrains-mono`)
- **Hosting:** Vercel via `@sveltejs/adapter-vercel` (prerendered static output)
- **Testing:** Playwright

## Project Structure
```text
portfolio_codebase/
├── package.json              # Scripts, deps, and #lib/* subpath imports
├── vite.config.ts            # SvelteKit 3, Tailwind CSS 4, enhanced-img & Vercel adapter config
├── tsconfig.json             # Extends $app/tsconfig with TS 7 content mapper
├── playwright.config.ts      # Playwright E2E configuration
├── tests/
│   └── portfolio.spec.ts     # End-to-end tests
└── src/
    ├── app.html              # Root HTML shell
    ├── app.css               # Tailwind CSS 4 theme & custom utilities
    ├── app.d.ts              # Global TypeScript & enhanced-img declarations
    ├── lib/
    │   ├── types.ts          # Shared TypeScript interfaces and types
    │   ├── assets/           # 10 documentation images + optional certificates/
    │   │   └── certificates/ # Optional cert images (auto-detected by filename)
    │   ├── data/
    │   │   ├── portfolio.ts  # Profile, pillars, experiences, and 24 credentials
    │   │   ├── media.ts      # Typed enhanced-img imports & metadata
    │   │   └── certificates.ts # Auto-loads certificate images via import.meta.glob
    │   └── components/
    │       ├── Header.svelte
    │       ├── Hero.svelte
    │       ├── PillarShowcase.svelte
    │       ├── PillarPanel.svelte
    │       ├── DocumentationGallery.svelte
    │       ├── CredentialsVault.svelte
    │       ├── CredentialCard.svelte
    │       ├── LightboxModal.svelte
    │       └── ContactFooter.svelte
    └── routes/
        ├── +layout.ts        # Enables prerendering
        ├── +layout.svelte    # Loads Fontsource fonts & Tailwind CSS 4
        └── +page.svelte      # Composes the portfolio page
```

## Replacing Documentation Images
10 styled placeholder images are included in `src/lib/assets/` so the app builds and runs out of the box. Replace them in place using the **exact same filenames** — `@sveltejs/enhanced-img` will automatically generate optimized AVIF/WebP/JPG variants during build:
1. `producers-bank-ojt.jpg` — AML & Surveillance
2. `hideout-alpha-2nd.jpg` — Trader & Market Analyst
3. `beyond-psychology-panel.jpg` — Trader & Market Analyst
4. `bitget-roi-104.jpg` — Trader & Market Analyst
5. `cumulative-pnl-107.jpg` — Trader & Market Analyst
6. `mastering-price-action.jpg` — Trader & Market Analyst
7. `ray-spotlight-200.jpg` — Trader & Market Analyst
8. `trading-excellence-award.jpg` — Trader & Market Analyst
9. `pasig-bpld-microcredential.jpg` — Accountant
10. `pasig-spes-accounting.jpg` — Accountant

## Adding Certificate Images to the Credentials Vault
Drop `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files into `src/lib/assets/certificates/` using the credential's slug name (listed in `src/lib/assets/certificates/README.txt`), e.g.:
- `quickbooks-proadvisor.png`
- `xero-level-1.jpg`
- `lean-six-sigma-green-belt.png`

No code changes are needed — any matching file automatically renders as an optimized thumbnail on that credential card and opens full-size in the lightbox modal, while keeping the LinkedIn verification link.

## Commands
```bash
npm install         # Install dependencies
npm run dev         # Start local dev server
npm run check       # Run svelte-kit sync & TypeScript / Svelte diagnostics
npm run build       # Build for Vercel production
npm run preview     # Preview the production build locally
npm run test:e2e    # Run Playwright end-to-end tests
```

## Resume Chat (Gemini)
The resume assistant retrieves relevant resume facts on the server and sends those facts with the question to Gemini. The API key is read only by the server; never add it to client-side code.

For local development, copy `.env.example` to `.env` and set `GEMINI_API_KEY` to a key from Google AI Studio. `GEMINI_MODEL` is optional and defaults to `gemini-flash-latest`. For Vercel, add both variables in the project's Environment Variables settings and redeploy. The chat endpoint limits question length and applies a best-effort per-instance request limit; configure platform-level rate limiting for production traffic.

## Deploying to Vercel
1. Push `portfolio_codebase/` to a GitHub repository.
2. Import the repository in Vercel — SvelteKit is auto-detected and built with `@sveltejs/adapter-vercel`.
3. `npm run build` outputs the prerendered site and optimized images automatically.
