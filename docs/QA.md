# Release review
1. Hero names the offering and intended buyers. First impressions still need user testing.
2. Sticky quote link and responsive contact bar inspected at phone and desktop widths.
3. Checked tel and messaging destinations on nine routes at 390px, changed service and submitted a local test. External apps and live analytics delivery remain untested.
4. Both case studies include scope and outcomes. Screenshots are from the original local builds. Live parity has not been verified.
5. Checked browser scripts, page source and visible text for private contact data and placeholder leakage. Testimonials require approval.
6. Reviewed widths 360, 768 and 1440. Offline typography uses Geist with system serif fallback and Geist Mono. Install Instrument Serif and JetBrains Mono locally for final typography.
7. Desktop loaded one canvas. Mobile and reduced motion used static covers. Native animation and scroll timelines substitute for unavailable motion tooling. Analytics uses host script and optional GA.
8. Motion controls, skip link and keyboard controls included. Full assistive technology review remains open.
9. Lighthouse unavailable offline. Production HTML script estimate before final polish was 150 KB gzip excluding legacy polyfills. Lazy 3D is above the 150 KB goal. Field vitals unmeasured.
10. Release gate runs TypeScript, lint and production build.
11. See ROLLBACK.md for local tags and branch commands.
12. Company settings live in site.ts and environment. Private team entries stay in the server module.

Browser tests used built files and the Next handler in process because isolated processes could not connect to localhost. Recheck on a networked staging host before launch.

## Enquiry redesign
The homepage now shows the estimator and the Work index hosts the optional 3D scene. Check both pricing tiers and confirm package selection survives the handoff to Contact, WhatsApp and the submitted lead. Check mobile jump links and the default Flexible values for timeline and budget. No conversion lift has been measured. Pricing assumptions are in src/content/services.ts.

## Proof and pricing review
- A text-only opening made it hard to verify the work. Link real thumbnails to the case studies and keep the precise project roles alongside them.
- The bright canvas dominated the first viewport. The updated warm paper color is #E9E4D8. Keep the darker orange for large text and the saturated orange for ink-on-orange actions.
- Monograms overwhelmed the team biographies. Compact avatars keep the role and contact controls in view until approved portraits are available.
- The paired-service discount was hard to evaluate. Compare the same two scopes bought separately or together, calculate savings on the lower fee and show exclusions before the WhatsApp link.
- Desktop and mobile shots are from the local project builds. The Geoco detail shows a store product feature and the Maven detail shows the catalog. Full captures contained unloaded sections, so the published images use populated viewports.

## Enquiry event definitions
CTA, call and WhatsApp clicks measure intent only. form_submit records a validated attempt. enquiry_logged means the server logged the lead without confirmed provider acceptance. enquiry_email_accepted requires a successful provider response with an ID. enquiry_error is an unsuccessful or uncertain submission. None proves inbox delivery or a qualified conversation. Confirm inbox receipt separately before relying on the email channel.

## Current release
Use the standard Git checkout for status. Earlier design notes describe earlier builds. The current homepage uses a static Maven preview, portfolio and website packages. The estimator is optional. The single form lets visitors choose WhatsApp, phone or email. No budget is required.

For the funnel, count form_start once per form, form_submit for validated attempts, enquiry_submitted for server-recorded requests, and enquiry_email_accepted only for the provider response. Use the random reference to deduplicate, never sum these counts. Match the reference in the restricted inbox or server logs to a private sales register. For direct WhatsApp conversations assign a fresh reference manually. Track date, source, package, stage and value. Mark qualified only after confirming a real need, decision maker and feasible budget. Mark won only on signed approval or payment. Report aggregate qualified and won counts by source, never send names, messages or contact details to analytics.
