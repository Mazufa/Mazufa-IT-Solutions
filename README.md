# Mazufa IT Solutions

Private commercial IT services project. The website foundation is under active development; no live service or public deployment is available yet.

## Implemented on the feature branch

- Astro 5 + TypeScript strict-mode project foundation.
- Tailwind CSS v4 through the Vite plugin.
- Finnish and English landing pages with a shared responsive layout.
- Nine service descriptions and preliminary prices from the project brief.
- Light/dark theme toggle with saved local preference.
- Accessible navigation labels and keyboard focus styling.
- GitHub Actions workflow for Astro validation and production build.

## Not implemented yet

Contact/quote form processing, Turnstile verification, privacy notice, terms of service, portfolio, SEO metadata beyond basic descriptions, final logo/brand assets, RustDesk download/integration, Cloudflare Pages deployment and operational server infrastructure remain outstanding. The contact section intentionally does not publish an unverified email address or collect personal data.

## Services and preliminary prices

| Service | Starting price |
|---|---:|
| Windows remote support | €29 |
| PC optimization | €49 |
| Backup planning | €49 |
| PowerShell automation | €49 |
| Linux setup | €79 |
| Docker setup | €79 |
| AI workflows | €99 |
| Website maintenance | €29/month |
| Ongoing IT support | €49/month |

Prices are proposals, not final offers. Scope and price must be agreed before work begins.

## Technology

Astro, TypeScript, Tailwind CSS v4, Cloudflare Pages and Functions (planned), Turnstile (planned), GitHub Actions. Rust, PowerShell, Bash, Ubuntu LTS and Docker may be used where appropriate. RustDesk remote support requires visible, session-specific customer consent; no unattended access.

## Development

See [AGENTS.md](AGENTS.md), [TASKS.md](TASKS.md), [ROADMAP.md](ROADMAP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [TECH_STACK.md](TECH_STACK.md), [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

Run locally:

```sh
npm install
npm run check
npm run build
```

## Operating constraints

Initial cost target is €0; revenue is not guaranteed. Do not change existing email DNS or the existing Oracle server. A separate VPS requires terms approval. Verify platform fees and terms before listing services. Verify tax, invoicing, pension earnings limits, benefits and debt-adjustment obligations before paid activity. Do not publish fictitious testimonials or customer references.

## Release preparation
Added bilingual interactive service selection, platform-specific support information, draft SVG brand, mobile navigation improvements and prelaunch indexing exclusion. No remote-control integration or live contact endpoint is enabled. See docs/RELEASE-CHECKLIST.md.

## Latest release preparation
Added quote input validation and five unit tests, bilingual legal drafts linked in the footer, static security headers and Cloudflare preview instructions. Contact collection remains disabled. Full build and Vitest execution are unverified: local npm registry DNS resolution failed (EAI_AGAIN). Legal approval, contact delivery, deployment and support acceptance remain outstanding.
