# n8n workflows

## clay-to-sheet.json: Hubtel – Clay operators to Leads sheet

A Clay row from the gaming operators table is POSTed to an n8n Webhook (path `clay-leads`). A Code node cleans the row and routes it: hot (fit_score 70 or higher), other (below 70) or review (a missing or unreadable field).
Every row is written to the Leads tab of the "Hubtel Reply Triage" Google Sheet (updated by email, or appended if there is no email), and each run adds a row to the Runs tab.
Hot rows also post an alert to Slack #replies. If a Leads write fails, the error path posts the row to Slack and logs `leads_write_failed` in Runs.
Rules, branches and test cases are in [wireframe.md](wireframe.md).

### Import into n8n
1. In n8n, create a new workflow, open the ... menu, choose **Import from File** and select `clay-to-sheet.json`.
2. In all 8 Google Sheets nodes, choose your Google Sheets credential and pick the "Hubtel Reply Triage" sheet. The Leads and Runs tabs are set by name.
3. In both Slack nodes, replace `PASTE_YOUR_SLACK_WEBHOOK_URL_HERE` with your #replies webhook URL. Never commit the real URL.
4. Send one test row, check the Sheet and Slack, then publish.

### Canvas

![n8n canvas: Clay operators to Leads sheet](09-n8n-canvas.png)
