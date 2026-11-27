# Lifecycle stages (HubSpot, company-based)

Tags: **Verified** = built and tested, result seen. **INFERRED** = reasoned, not tested. **TODO** = unknown, to confirm.

Account: HubSpot Professional trial ("HubSpot For Marketers"), ends about 9 Dec 2026. Verified.

## Stages

| Stage | Entry rule | Set by | Status |
|---|---|---|---|
| Lead | Licensed operator imported from the Ghana register | Import (CSV from Clay) | Verified |
| MQL | ICP fit = Meets and Lifecycle = Lead | Workflow 1, automatic | Verified (32 companies) |
| SQL | A discovery conversation confirms a payments need | Me (sales), by hand | INFERRED rule. Tested only on one test company |
| Opportunity | A deal is created | Workflow 3, automatic | Verified (test company) |
| Customer | Deal is Closed Won | Not set up | INFERRED. Not tested |

## Notes

- **Lead status** uses HubSpot defaults. It is not editable on this plan. Verified.
- **SQL is manual on purpose.** A person confirms the payments need. Nothing scores a company into SQL.
- **Needs review and Doesn't meet** companies stay at Lead. Workflow 2 gives them a task only. Verified.
- Workflow 3 does not enrol existing records, only new changes to SQL. Verified.

## Related

- Pipeline and deal stages: [pipeline.md](pipeline.md)
- Workflows that move these stages: [workflows.md](workflows.md)
- ICP fit property: [../icp/icp.md](../icp/icp.md)
