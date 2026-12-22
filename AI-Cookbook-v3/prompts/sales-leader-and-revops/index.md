# Sales leader and RevOps Sales

See which deals are signed, stalled or waiting on the customer, without building a report by hand.

### It can

List signed agreements and envelopes by period

List stalled signatures by owner

Summarize what changed this week

### It won't

Change deal records or forecasts

Chase signers directly

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Weekly close report](/PSA/AI-Cookbook-v3/prompts/account-executive/#account-executive-weekly-close-report)

## Starter prompts

No starter prompts for this role. See the additional prompts below.

Additional prompts (8)

### Monthly execution trend

AdditionalAgreement insights: discovery

Read only

How many agreements did we execute each month this year? Show the monthly count and total.

Tools: 

### High-value signings

AdditionalAgreement insights: discovery

Read only

Which agreements signed last quarter have a total value over \[AMOUNT\]? List counterparty and date.

Tools: 

### Compliance gap report

AdditionalAgreement insights: clauses and risk

Read only

Which of my customers are missing a DPA or AI addendum? Order by annual value.

Tools: 

### Renewal exceptions

AdditionalAgreement insights: clauses and risk

Read only

Which renewals in the next 120 days have a non-standard renewal type? List them with the agreement name.

Tools: 

### In-flight workflow status

AdditionalWorkflows: Workflow Builder and CLM

Read only

Show the renewal workflow runs started this month: which step each is on, who is acting, and what is blocked.

Tools: 

### Workflow usage check

AdditionalWorkflows: Workflow Builder and CLM

Read only

Which workflows have not been started in the last 30 days?

Tools:  · 

### Stalled signatures by owner

AdditionaleSignature: envelopes, recipients and templates

Read only

Which envelopes have been waiting on a signer for more than 7 days? Group them by owner.

Tools: 

### Drafts that never left the desk

AdditionaleSignature: envelopes, recipients and templates

Read only

List envelopes created as drafts this week that have not been sent.

Tools: 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### signature-chaser

Lists envelopes waiting 3+ days and drafts a nudge for each signer.

](/PSA/AI-Cookbook-v3/skills/signature-chaser/)[Skill

### deal-desk-assistant

Builds an order form from the approved template as a draft and checks required fields.

](/PSA/AI-Cookbook-v3/skills/deal-desk-assistant/)[Skill

### renewal-brief

One-page account brief: terms, expiry, auto-renewal and governing law.

](/PSA/AI-Cookbook-v3/skills/renewal-brief/)[Skill

### nudge-sender

Sends approved reminders to pending remote signers on an existing envelope.

](/PSA/AI-Cookbook-v3/skills/nudge-sender/)

Source: /PSA/AI-Cookbook-v3/prompts/sales-leader-and-revops/
