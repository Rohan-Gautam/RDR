# Architecture
App Router server pages read src/content. Layout owns shared navigation, footer, analytics and typography. Only the team server module holds private contact data. Never pass entire team objects to client components.
 
The home route composes sections. HeroPoster gates the canvas by pointer, motion, hardware and WebGL. Static covers remain on failure. Device frames use native scroll timelines where supported with standard scrolling elsewhere.

Service links pass a validated service label to Contact. QuoteForm retains choices through three steps. Both sides validate with the same schema. POST /api/lead rejects honeypot values and throttles per process. Configure trusted proxy headers and a shared rate limiter for multi-instance deployments. Without delivery credentials the fallback is server logs and WhatsApp. Logs are not a durable lead database.

SEO helpers generate canonical and structured data. The site URL defaults in site.ts. Rebuild on domain changes. Check types, lint and build before tagging.
