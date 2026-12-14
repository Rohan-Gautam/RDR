# Start here
Run npm ci on a connected machine, then npm run dev. Production uses npm run build and npm start. Use Node 22.19 or compatible. On this machine dependencies are installed.

Read ARCHITECTURE.md, DECISIONS.md, QA.md and ../ROLLBACK.md before edits. Keep the repository private. With no existing .git directory and no running Git commands, rename .history-rdr to .git in the project root outside the sandbox for ordinary Git discovery. Otherwise use the session variables in ROLLBACK.md.

## Publishing
Use a commercial hosting plan with a Next runtime. Import a private repository or deploy from this directory with the Vercel CLI after authorization. Keep the default Next settings. Set NEXT_PUBLIC_SITE_URL to the HTTPS origin, configure the matching custom domain and DNS, then rebuild. No static export. Configure LEAD_FROM, LEAD_TO and RESEND_API_KEY for delivery, verify the sender and test with a controlled enquiry. Restrict log access and retention. Optional NEXT_PUBLIC_GA_ID enables event reporting.

## Before launch
Public email is set in src/content/site.ts and doubles as the delivery inbox when LEAD_TO is blank. Set address.show only with the real address. Replace the square PNG monograms in public/team with photos using the same filenames. Confirm draft wording and attribution before switching approved to true in testimonials.ts. Record measurements before publishing client performance claims. Pricing is enabled in site.ts. Review rates and the two-service discount in services.ts before publication. Quick checks remain disabled.
Local project screenshots are installed in public/work/geoco and public/work/maven. Refresh desktop.webp (1440 × 900), mobile.webp (390 × 844), cover.webp (960 × 600), thumb.webp (360 × 225) and detail.webp when the client sites change. Use viewport captures for the current device layouts.
