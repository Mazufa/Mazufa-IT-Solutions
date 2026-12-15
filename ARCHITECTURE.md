# Architecture

## Current implementation
Astro static site with shared layout, typed bilingual service data, Finnish and English landing routes, Tailwind CSS v4 styling, and a client-side light/dark theme preference.

## Target deployment
Astro site -> Cloudflare Pages. Cloudflare Functions may handle contact/quote submissions after privacy, validation, abuse prevention and retention controls are designed. Cloudflare Turnstile is planned for bot mitigation.

## Security boundaries
- No contact form backend is present; current UI does not transmit or persist visitor details.
- No email address or private contact channel is exposed in the public page.
- No external DNS, VPS, Oracle or Cloudflare account changes are performed by this repository code.
- Remote support must be initiated by the customer for each session with visible consent and a termination path.

## Future components
Localized content, legal pages, validated contact endpoint, Turnstile integration, SEO/structured metadata, portfolio with verified references only, download/instructions page, and deployment configuration are not yet implemented.
