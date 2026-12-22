# HR operations HR

Get new-hire paperwork and policy sign-offs moving without chasing people one by one.

### It can

Show each onboarding packet, who is holding it and how long

List policy acknowledgements still unsigned

Draft offer letters as drafts

Start the onboarding workflow after you confirm inputs

### It won't

Trigger a workflow or send an offer without your yes

Make hiring or pay decisions

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Onboarding status board](/PSA/AI-Cookbook-v3/prompts/hr-operations/#hr-operations-onboarding-status-board)

## Starter prompts

### Onboarding status board

StarterReads envelopes

Read only

Show every onboarding packet sent in the last 14 days. For each new hire, list who still needs to sign, which step they are on, and days outstanding. Highlight anything over 5 days.

Tools:  ·  · waiting\_for\_others

### Offer letter draft from template

StarterCreates draft on approval

Writes (with approval)

List my offer letter templates and their required fields. Prepare a draft envelope for \[candidate, email, role, start date\] saved as created, not sent, and show it to me. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Start the onboarding workflow

StarterRuns workflow on approval

Writes (with approval)

List the Workflow Builder workflows available to me. Show the inputs the onboarding workflow needs for \[employee name\]. Confirm the inputs with me, then wait for my yes before triggering it. Confirm with me before you send, remind, trigger or change anything.

Tools:  ·  · 

### Policy acknowledgements not yet signed

StarterReads envelopes

Read only

Which employees have not yet signed the \[policy name\] acknowledgement sent on or after \[date\]? Group by status and give a reminder-ready list. Do not send reminders.

Tools:  ·  · search\_text

Additional prompts (9)

### Onboarding paperwork status

AdditionalAgreement insights: discovery

Read only

Show the onboarding envelopes sent this month and their status.

Tools:  · 

### Document checklist

AdditionalAgreement insights: discovery

Read only

Summarize which onboarding documents are in use for a \[ROLE\] hire and which are missing.

Tools: 

### Custom provision inventory

AdditionalAgreement insights: clauses and risk

Read only

Which employment agreements have a custom provision named like non-compete or notice? List each provision's name and recorded value, and the agreement. Do not quote clause text.

Tools:  · 

### Unsigned offers

AdditionalAgreement insights: clauses and risk

Read only

List offer-letter envelopes sent in the last \[N\] days that are not completed, with the recipient and days waiting.

Tools:  · 

### Workflow inventory

AdditionalWorkflows: Workflow Builder and CLM

Read only

List the onboarding workflows available and the inputs each one needs.

Tools:  · 

### Run status

AdditionalWorkflows: Workflow Builder and CLM

Read only

Show the onboarding workflow runs for \[NEW HIRE\] and the step they are on.

Tools: 

### Onboarding status board

AdditionaleSignature: envelopes, recipients and templates

Read only

Show onboarding envelopes sent in the last 14 days: who still needs to sign and how many days each has been out.

Tools:  · 

### Offer draft · writes

AdditionaleSignature: envelopes, recipients and templates

Writes (with approval)

Create an offer letter draft for \[CANDIDATE, EMAIL, ROLE, START DATE\] from the offer template, saved as a draft and not sent. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Recipient change · writes

AdditionaleSignature: envelopes, recipients and templates

Writes (with approval)

Change the recipient on the \[ENVELOPE NAME\] envelope from \[OLD EMAIL\] to \[NEW EMAIL\]. Confirm with me before you send, remind, trigger or change anything.

Tools: 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### onboarding-orchestrator

Finds the onboarding Workflow Builder workflow, confirms inputs and triggers it after approval. Then tracks packet status.

](/PSA/AI-Cookbook-v3/skills/onboarding-orchestrator/)[Skill

### offer-letter-sender

Drafts an offer letter from the role template for review before anything is sent.

](/PSA/AI-Cookbook-v3/skills/offer-letter-sender/)[Automation

### policy-ack-tracker

Finds policy acknowledgements still unsigned and groups them by recipient for a reminder list.

](/PSA/AI-Cookbook-v3/skills/policy-ack-tracker/)

Source: /PSA/AI-Cookbook-v3/prompts/hr-operations/
