# Account executive Sales

Know where a customer's agreement stands before the next call, and get order forms out without rework.

### It can

Look up agreement terms, expiry and renewal type

See who is holding up an envelope

Draft order forms and reminders as drafts

### It won't

Send, remind, void or trigger anything without your yes

See agreements your Docusign user cannot see

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Renewal prep for an account](/PSA/AI-Cookbook-v3/prompts/account-executive/#account-executive-renewal-prep-for-an-account)

## Starter prompts

### Chase stalled signatures

StarterReads envelopes

Read only

List envelopes I sent in the last 60 days that are still waiting on others. Show recipient, sent date and days waiting. Highlight anything waiting 3+ days, oldest first. Draft a short, friendly nudge for each. Do not send reminders. Confirm with me before you send, remind, trigger or change anything.

Tools:  ·  · waiting\_for\_others

### Order form draft from template

StarterCreates draft on approval

Writes (with approval)

Find my templates matching 'order form'. Show the required fields for the best match and ask me for anything missing. Then create a draft envelope for \[customer, signer name, email\] saved as created, not sent, and summarize it. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Renewal prep for an account

StarterReads agreements

Read only

Find every agreement with \[customer\]. For each, give type, status, expiration date, renewal type and governing law. Flag anything expiring in the next 120 days. If a value is missing, say so. Do not guess.

Tools:  ·  · 

### Weekly close report

StarterReads envelopes

Read only

Which envelopes did I send that completed this week? Give a count, the list with recipients, and days from sent to completed where dates are available.

Tools:  · Completed

Additional prompts (8)

### Renewal pipeline

AdditionalAgreement insights: discovery

Read only

Show me all upcoming renewals for my accounts in the next 90 days.

Tools: 

### Account renewal view

AdditionalAgreement insights: discovery

Read only

What is renewing for \[CUSTOMER\] in the next 6 months? Show type, renewal date and notice period.

Tools: 

### Custom provisions to review

AdditionalAgreement insights: clauses and risk

Read only

\[CUSTOMER\] wants \[N\] seats at \[X\]% off. List the custom provisions recorded on our other customer agreements, with each agreement and its link, so I can review them. Say if none are recorded. Do not interpret them or give legal advice.

Tools:  · 

### Custom terms review

AdditionalAgreement insights: clauses and risk

Read only

For \[CUSTOMER\], compare custom provisions with our standard terms and flag the differences. Do not give legal advice.

Tools: 

### Confirm the workflow before any template fallback

AdditionalWorkflows: Workflow Builder and CLM

Read only

List the Workflow Builder workflows I can use for renewals and the inputs each one needs.

Tools:  · 

### Renewal trigger · writes

AdditionalWorkflows: Workflow Builder and CLM

Writes (with approval)

Start the renewal workflow for \[CUSTOMER\]: \[N\] seats, \[X\]% off, 1-year term, sent to \[EMAIL\]. Ask me for any missing input first. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Signing status by recipient

AdditionaleSignature: envelopes, recipients and templates

Read only

Show the envelopes sent to \[CUSTOMER\] that are still open, and who has not signed yet.

Tools:  · 

### Draft from template · writes

AdditionaleSignature: envelopes, recipients and templates

Writes (with approval)

Create a draft order form for \[CUSTOMER\] from the \[TEMPLATE NAME\] template, saved as a draft and not sent. Show me the fields first. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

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

Source: /PSA/AI-Cookbook-v3/prompts/account-executive/
