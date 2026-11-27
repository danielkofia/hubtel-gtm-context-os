# HubSpot workflows (all ON, all company-based)

Tags: **Verified**, **INFERRED**, **TODO** as in [lifecycle.md](lifecycle.md).

## Workflow 1: "Hubtel – Lead to MQL (ICP fit meets)" · Verified

- **Trigger:** ICP fit = Meets AND Lifecycle = Lead.
- **Actions:**
  1. Set Lifecycle = MQL.
  2. Set Company owner = Daniel.
  3. Create a Call task "Find and call the payments lead at [Company name]" (due in 1 business day at 8 AM, high priority).
  4. Send internal email "New MQL".
- **Result:** 32 companies enrolled, 32 tasks created, the email was received (screenshot). Checked on 22BET and a test company.

## Workflow 2: "Hubtel – Route Needs review and Doesn't meet" · Verified

- **Trigger:** ICP fit is Needs review OR Doesn't meet, AND Lifecycle = Lead.
- **Branch on ICP fit:**

| Branch | Action |
|---|---|
| Needs review | To-do task "Review the domain and ICP for [Company name]", assigned to Daniel, due in 1 business day |
| Doesn't meet | To-do task "Check if [Company name] already uses Hubtel – do not cold contact", assigned to Daniel |
| None met | Empty (no action) |

- **Result:** 14 enrolled (12 + 2). The Tasks board shows 46 tasks in total (32 + 14), one per brand, linked to the company.

## Workflow 3: "Hubtel – SQL to Deal (Opportunity)" · Verified

- **Trigger:** Lifecycle = Sales Qualified Lead. Existing records are not enrolled.
- **Actions:**
  1. Create deal "[Company name] Hubtel payments" in "Hubtel – Betting operators" at Discovery held, assigned to Daniel, linked to the company (amount and close date blank on purpose).
  2. Set Lifecycle = Opportunity.
- **Result:** tested on "ZZ test operator". Changed to SQL, the deal was created at Discovery held and the lifecycle became Opportunity.

## Design decision: how mine differs from the instructor's

**Instructor's design:** a demo form triggers one workflow. HubSpot sends the record to Clay and waits. It then branches on Meets / Doesn't meet / Needs review (plus a Clay timeout path). Workflow 2 turns SQL into a deal.

**My design:** Clay scored all 46 brands before import. This is an outbound list loaded into HubSpot, which the course lists as a valid pattern, and the course guide lists import as a valid way to get data in. So the routing is split across three workflows:

| Workflow | Handles |
|---|---|
| 1 | Meets |
| 2 | Needs review and Doesn't meet |
| 3 | SQL to deal |

Same rule, same outcomes, and every brand has a defined path.

**Trade-off:** new brands are not scored automatically. That needs the live Clay write-back (next step in [../../work-log/2026-W48.md](../../work-log/2026-W48.md)).

## Flow

```
Clay: Operators table (46 brands)
  Claygent finds domain, checks "mentions Hubtel", gives ICP verdict
        |
        v  export CSV (hubtel-operators-2026-11-25.csv), import into HubSpot
Companies at Lifecycle = Lead
        |
        +-- ICP fit = Meets (32) ----------> WF1: MQL, owner Daniel, call task, email
        |                                           |
        |                                           v  I confirm a payments need by hand
        |                                     Lifecycle = SQL
        |                                           |
        |                                           v
        |                                     WF3: deal at Discovery held,
        |                                          Lifecycle = Opportunity
        |
        +-- ICP fit = Needs review (12) ---> WF2: review task
        +-- ICP fit = Doesn't meet (2) -----> WF2: "already uses Hubtel?" task
```

There is no live HubSpot to Clay to HubSpot loop yet. The Clay and HubSpot connection exists in Clay settings (status Connected, same HubSpot account). Write-back is **TODO**, not tested.
