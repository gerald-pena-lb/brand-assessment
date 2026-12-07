# Brand Assessment Application

Single static page (`index.html`). No backend. The applicant's answers are summarized and passed to Calendly as URL parameters, so they land in the booking form.

## Routing
| Tier | Rule | Result |
|---|---|---|
| Strong fit | Q5 A/B/C and Q6 A/B/C and Q9 C/D | calendly.com/talktoalinka/brand-assessment |
| Possible fit | Q5 A/B/C and Q9 B, or Q5 F and Q6 not D and Q9 B/C/D | calendly.com/leadersbrands/brand-assessment |
| Not a fit | Q5 D/E, or Q6 D, or Q9 A/E | Polite message |

"Not a fit" is checked first. Combinations the rules don't cover go to Possible fit.

## Calendly prefill
- `name`, `first_name`, `last_name`, `email`
- Summary goes into the custom question set in `ANSWER_FIELD` in `index.html`:
  - Possible fit: `a3` = "Brand Assessment Answers" (3rd custom question)
  - Strong fit: `a1` = Alinka's first custom question
- `aN` follows the order of custom questions in the Calendly event. If you reorder questions, update `ANSWER_FIELD`.

## Deploy
Vercel: import the repo, no build settings. Every push to `main` redeploys.
