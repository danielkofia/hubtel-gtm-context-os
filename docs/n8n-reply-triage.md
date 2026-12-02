# n8n reply triage

Hubtel sends cold emails to licensed online betting operators in Ghana about payment collections and payouts (MoMo, cards, settlement), and the operators' payments or finance leads reply. This workflow ([n8n/hubtel-replies.json](../n8n/hubtel-replies.json)) receives each reply on a webhook, sorts it with simple keyword rules, and sends it to the right place. Interested replies are logged to the Interested tab, posted to Slack and created or updated as a HubSpot contact, so a rep can follow up fast. Unsubscribe replies go to the Suppression tab so nobody emails that person again. Anything the rules cannot place goes to the Review tab and to Slack for a person to read. The rules are kept simple on purpose, so every routing decision is easy to check.

## Hubtel reply rules

Checked in this order. The first rule that matches decides the route.

| Order | If the reply contains any of | category | route | Where it goes |
|---|---|---|---|---|
| 1 | unsubscribe, remove, stop, not interested, opt out | unsubscribe | unsubscribe | Suppression tab |
| 2 | demo, pricing, price, fees, rates, call, send, book, api, integrate | interested | interested | Interested tab, Slack: interested, HubSpot: create contact |
| 3 | none of the above | other | review | Review tab, Slack: needs review |

Matching ignores case and works on whole words only, so "api" does not match "capital" and "price" does not match "prices". An unsubscribe word always wins, even when an interested word is also present (for example "not interested in a demo" routes to unsubscribe).

## Why there is an AI version

The keyword rules read words, not meaning. In testing on 2026-12-01, three replies were wrongly sent to Suppression: reply 4 said "not interested right now" but asked to be contacted again in March, reply 5 said they would "stop" using their current provider and asked for our rates, and reply 6 said "not interested in a demo" but referred us to their finance manager. [n8n/hubtel-replies-ai.json](../n8n/hubtel-replies-ai.json) replaces the keyword node with a Claude Haiku 5.5 classifier that returns interested, not_now, referral, unsubscribe or other, with a confidence score. Only interested or unsubscribe at 0.7 confidence or higher are routed automatically. Everything else, including not_now, referral, low confidence and any answer that cannot be read, goes to Review, so a person decides before anyone is suppressed.
