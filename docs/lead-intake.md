# Lead forms → Logic lead intake

Three forms send leads this way: the homepage funnel, the Wichita page
(`src/pages/WichitaKSPage.tsx`) and `/solar-landing`
(`src/pages/SolarLanding.tsx`). All use `submitLead` in
`src/lib/submit-lead.ts` and show the same consent wording. The last two ask
fewer questions: they send a `form` name, and `FORM_FIELDS` in
`src/lib/lead-core.js` lists what each must have. Their address is one box,
sent whole as `address1`. Answers go under the labels shown on that form.

The Wichita form also sends `notes` (property type, mount, battery, utility).
Logic accepts the request, but its test summary doesn't list `notes`, so assume
those four answers aren't saved until Logic adds them.

The homepage savings funnel (`src/components/SavingsFunnel.tsx`) posts each
lead to our own `/api/lead` (`api/lead.js`). That route re-checks the answers
and sends them **server-side** to Logic's intake:

`POST https://logic-portal.com/api/lead-intake/site`
with `Content-Type: application/json` and `x-intake-key: $LOGIC_INTAKE_KEY`.

The key is only in Vercel (project `logic-solar` → Settings → Environment
Variables → `LOGIC_INTAKE_KEY`, Production and Preview, marked Sensitive).
It is never committed, never in the URL, never sent to the browser. A new or
changed variable applies to new deployments only: redeploy after setting it.

## Body

Built by `buildIntakeBody` in `src/lib/lead-core.js`:

- `submission_id`: a UUID made in the browser on the first Submit and reused
  for every retry of that lead (the route's own retry and a visitor's second
  click alike).
- `first_name`, `last_name`, `email`, `phone` (as typed, e.g. `(316) 555-0142`),
  `address1`, `city`, `state`, `postal_code`.
- `monthly_bill`, `homeowner`, `shade`, `credit_score`: the labels exactly as
  shown (`$320` / `$600+`; `Yes, I own my home` / `No, I rent`; `No shade` …;
  `Yes` / `No` / `I'm not sure` to "Is your credit score above 640?").
- `contact_preference`: `text` or `call`.
- `consent`: `{agreed: true, text: <CONSENT_TEXT, the wording shown next to the
  box>, at: <ISO time the box was ticked>}`.
- `page_url`, and `utm_source` / `utm_medium` / `utm_campaign` / `utm_term` /
  `utm_content` / `gclid` / `fbclid` from the visitor's landing URL
  (`src/lib/attribution.ts`, kept for the visit). Missing ones are omitted.
- `test: true` only on Vercel previews (`INTAKE_TEST_MODE` in `api/lead.js`).
  Logic answers test submissions with a `would` summary (logged) and saves
  nothing; the homepage's thank-you step then shows "Test submission · not
  saved". Every answer from `/api/lead` carries `X-Lead-Mode: test` or `live`.

## Answers

| Intake answers | Route does | Visitor sees |
| --- | --- | --- |
| 200 `{ok: true}` | — | thank-you step |
| 400 `{errors: {field: message}}` | maps the fields to the funnel's | the step with that question, message under the field |
| 404 | logs "wrong or missing key, or the endpoint is off" | "We couldn't send your request… call (816) 300-5781" |
| 429 / 5xx / network error | waits 2 s, retries once with the same body and `submission_id`; logs | thank-you if the retry works, else the call-us message |
| (no `LOGIC_INTAKE_KEY`) | logs, sends nothing | the call-us message |

Logs are in Vercel → logic-solar → Logs, prefixed `[lead]`.

## Status

The homepage flow launched October 23, 2026 (Josh approved it), but its Submit
button sent nothing until the December 2026 fix: the lead was checked for a
`submission_id` before one was made. The /contact page still uses the GoHighLevel form.

Tests: `tests/lead.test.mjs` (`npm test`).
