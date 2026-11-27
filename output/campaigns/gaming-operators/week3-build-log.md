# Week 3 Build Log: HubSpot lifecycle, pipeline and workflows

**What I built.** I loaded 46 Ghana licensed betting brands into HubSpot as companies at Lead. Clay scored them first: Claygent found official domains (34 of 46 high confidence), checked for Hubtel mentions and gave an ICP verdict (Meets 32, Needs review 12, Doesn't meet 2). In HubSpot I added 10 company and 3 deal properties, a lifecycle (Lead to Customer), the pipeline "Hubtel – Betting operators" and three workflows. Workflow 1 moves Meets companies to MQL with a call task. Workflow 2 gives the other 14 a review task. Workflow 3 turns an SQL into a deal and sets Opportunity.

**How I tested it.** Workflow 1 enrolled 32 and made 32 tasks, and the email arrived. Workflow 2 enrolled 14, so the Tasks board shows 46 tasks, one per brand. Workflow 3 worked on "ZZ test operator": SQL created the deal and set Opportunity. The SQL and Customer rules are inferred, not fully tested.

**Design decision.** The instructor's design sends a form record to Clay, waits, then branches. Mine scores the list in Clay before import, a valid outbound pattern in the course. Same rule, same outcomes, every brand has a path. The trade-off: new brands are not scored automatically.

**Next step.** Test a live Clay write-back on one row, writing only to ICP reason, never to ICP fit or Lifecycle stage.
