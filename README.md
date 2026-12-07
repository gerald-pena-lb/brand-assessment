# Brand Assessment Application

Single-page application form for the Leaders Brands complimentary brand assessment, with automatic routing.

## Files
- `index.html`: the form, routing logic, and confirmation screens (Calendly embedded, name and email prefilled)
- `api/submit.js`: Vercel function that saves each submission (logs + optional webhook)

## Routing
| Tier | Rule | Result |
|---|---|---|
| Strong fit | Q5 A/B/C and Q6 A/B/C and Q9 C/D | Alinka's Calendly |
| Possible fit | Q5 A/B/C and Q9 B, or Q5 F and Q6 not D and Q9 B/C/D | Team Calendly |
| Not a fit | Q5 D/E, or Q6 D, or Q9 A/E | Polite message |

"Not a fit" is checked first. Any combination the rules don't cover (example: founder, no book plans, $20k+) goes to Possible fit so the setter can qualify.

## Deploy
1. In Vercel: Add New > Project > import `gerald-pena-lb/brand-assessment`. No build settings needed.
2. Optional: add env var `WEBHOOK_URL` to send each submission to Zapier, Make, HubSpot, or a Google Sheet.
3. Every push to `main` redeploys.
