# n8n workflow builder: Hubtel GTM

## What this folder is for
Build, test and fix n8n workflows for Hubtel, a Ghana payments company selling pay-in and payout rails to operators licensed by the Gaming Commission of Ghana (sources: ../context/docs/research/company.md, ../context/icp/icp.md segment 3). Claude writes importable workflow JSON into this folder. I paste it into n8n myself.

## Environment
- n8n: Cloud free trial, version 3.4.1.
- Data comes from: (1) Clay rows from the gaming operators table, posted to an n8n Webhook; (2) cold email replies, posted to an n8n Webhook.
- Results go to: Google Sheet "Hubtel Reply Triage". Tabs: Interested, Suppression, Review (reply triage) and Leads (Clay scoring).
- Context files: ../CLAUDE.md (root map and rules), ../context/icp/icp.md, and the workflow spec in ../output/campaigns/gaming-operators/workflow-spec.md

## Tools
- n8n MCP server (n8n-mcp): docs and validation only, no n8n API key. Use it to search nodes and templates, check settings and validate workflows. Never guess a node name or a parameter.
- n8n Skills: start with `using-n8n-mcp-skills`, which routes to expression syntax, workflow patterns, validation, node configuration, error handling, AI agents, and JavaScript and Python code nodes.

## How to build
1. Read wireframe.md. If the trigger, a failure path or "Done means" is missing, ask me before building.
2. Search the n8n templates and nodes with the MCP.
3. Write the workflow as importable JSON in this folder.
4. Validate it with the MCP before showing it to me.
5. Explain each node in one line, and list what I must do by hand (credentials, picking the sheet).
6. Check the result against "Done means" in wireframe.md.
7. Log the change in this week's work log, as the root CLAUDE.md rules say.

## Conventions
- Every workflow has an error path. Errors go to a Slack webhook message. I paste the webhook URL into n8n myself.
- Every run writes one row to the "Runs" tab of "Hubtel Reply Triage" with timestamp, route and status.
- Name nodes for what they do ("Score vs ICP", not "Code1").
- Use the exact field names in wireframe.md.

## Rules
- Never put credentials, API keys, sheet IDs or webhook URLs in a file.
- Never activate a workflow. I do that myself.
- Never change a live workflow in place. Write a new or copied JSON file. I import and test it before it replaces the live one.
- For any AI node, use claude-haiku-5-5 unless I name another model. Ask before using any other model.
- Missing data goes to review. Never score or route on a guess.
- Confirm, never assume. If a requirement is unclear, ask.
