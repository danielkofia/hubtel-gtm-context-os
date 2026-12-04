# Hubtel GTM System: diagram spec

Use this file to draw a clean, premium system diagram (whiteboard, Miro, FigJam, Excalidraw or an image for a portfolio site).

## Title and subtitle
- **Title:** Hubtel GTM system for Ghana's licensed betting operators
- **Subtitle:** Clay scores the accounts, HubSpot hands them off, n8n routes the contacts. Built during the Trefford GTM Engineering bootcamp (Cohort 1).

## Layout
Two horizontal lanes, read left to right.
- **Lane 1: Weeks 1–3, score accounts and hand off in HubSpot**
- **Lane 2: Week 4, route found contacts with n8n**

Decision points (the ICP check and the n8n router) are diamonds in one accent colour. Everything else is neutral. Keep the numbers visible on each block.

## Lane 1: accounts

1. **Source: Gaming Commission licence register**
   - 46 licensed brands, always on
   - Side note: tested first, the hiring signal gave 0 ICP matches and public tenders gave 0 of 119, so I pivoted to the register (signal-led → account-based)
2. **Clay: enrich**
   - Dedupe brands with a brand key
   - Claygent finds official domains (34 of 46 at high confidence)
   - Checks whether each brand mentions Hubtel
3. **Decision: ICP fit?** (diamond)
   - Meets: 32
   - Needs review: 12
   - Doesn't meet: 2 (both mention Hubtel, likely existing customers)
4. **HubSpot**
   - **WF1:** Meets + Lead → MQL, company owner, call task, internal alert email (32 enrolled)
   - **WF2:** Needs review → review task; Doesn't meet → "check if already a Hubtel customer, do not cold contact" (14 enrolled)
   - **WF3:** rep marks SQL → deal created at Discovery held → company becomes Opportunity
   - Pipeline "Hubtel – Betting operators": Discovery held 20% → Integration scoping 40% → Proposal and pricing 60% → Contracting 80% → Closed Won / Closed Lost

Arrows: Register → Clay → ICP fit? → (Meets → WF1 → WF3), (Needs review → WF2), (Doesn't meet → WF2)

## Lane 2: contacts

5. **Clay: find contacts**
   - Find contacts at company, with a Surfe fallback, then Findymail for work emails
   - 34 scored operators → 6 contacts found → 2 work emails
   - SportyBet left out (exclusion list); a duplicate contact was skipped
   - An HTTP API column posts each scored contact to an n8n webhook
6. **Decision: n8n routes by fit_score** (diamond)
   - **hot:** score 70 or higher with an email (2 live rows)
   - **other:** score below 70 (proven with a test row)
   - **review:** missing email or score (4 live rows)
7. **Outputs**
   - **Google Sheet:** Leads tab (append or update by email, so repeats don't duplicate) + Runs tab (one log row per run)
   - **Slack #replies:** alert for every hot lead
   - **Error path (dashed):** if the Sheet write fails, the row is posted to Slack and logged in Runs, so no lead is lost

Arrows: Clay (lane 1) → Clay contacts (label: "scored rows, fit_score 85 or 30") → n8n → hot / other / review → Google Sheet → Slack alert (hot rows) and Error path (dashed)

## Key numbers to show
| Measure | Value |
| --- | --- |
| Licensed brands | 46 |
| Domains found | 34 of 46 |
| ICP verdicts | 32 Meets · 12 Needs review · 2 Doesn't meet |
| HubSpot enrolments | 32 MQLs + 14 routed tasks |
| Operators with a findable contact | 6 of 34 (about 18%) |
| Work emails found | 2 |
| Live n8n rows | 2 hot · 4 review |

## Style notes
- Clean, minimal, lots of white space, one accent colour for the two decisions
- Tool names on each block (Clay, HubSpot, n8n, Google Sheets, Slack)
- Readable at portfolio size: 16px or larger for block text
- No people or stick figures
