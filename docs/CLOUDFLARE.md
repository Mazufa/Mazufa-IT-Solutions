# Cloudflare Pages preparation
Framework: Astro static output. Build command: npm run build. Output: dist. Node: 22.
Use a preview deployment for acceptance tests. Keep robots exclusion until release approval.
Contact collection remains disabled until controller identity, retention, delivery provider and Turnstile configuration are approved. Never put secrets in PUBLIC_ variables.
Do not change existing DNS records or Oracle infrastructure.

## Contact configuration
After legal approval configure PUBLIC_CONTACT_ENABLED=true and PUBLIC_TURNSTILE_SITE_KEY at build time; CONTACT_ENABLED=true, TURNSTILE_SECRET, CONTACT_HOST, RESEND_API_KEY, CONTACT_FROM and CONTACT_TO as runtime settings/secrets. Verify sender domain and provider privacy terms. Configure rate limiting at Cloudflare. PUBLIC_SITE_URL is the canonical HTTPS origin. Test with synthetic data before enabling production. Keep contact disabled until privacy notice reflects actual processing.
