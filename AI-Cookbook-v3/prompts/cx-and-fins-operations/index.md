# CX and FINS operations CX and FINS

Move account updates and account openings through without missing fields or stalled steps.

### It can

Show account-update envelopes stuck on a step

List account openings with missing fields or signers

### It won't

Contact customers without your yes

Change customer data in your systems

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Account-update envelopes stuck](/PSA/AI-Cookbook-v3/prompts/cx-and-fins-operations/#cx-and-fins-operations-account-update-envelopes-stuck)

## Starter prompts

### Account-update envelopes stuck

StarterReads envelopes

Read only

List account-update envelopes sent in the last 30 days whose subject contains \[SUBJECT TEXT\] and that are still waiting on a customer or staff signer. Group by step and days outstanding. Highlight anything over 5 days. Do not contact customers.

Tools:  ·  · search\_text

### Account-opening packets with missing fields

StarterReads envelopes

Read only

List account-opening envelopes sent this month that are not completed. For each, show the recipients who have not signed and any blank required fields, using the recipients' tab values. Show counts by status. Do not contact customers.

Tools:  ·  · 

Additional prompts (7)

### Account documents

AdditionalAgreement insights: discovery

Read only

Show the agreements on file for \[CUSTOMER\] and their status.

Tools: 

### Data completeness

AdditionalAgreement insights: discovery

Read only

List account-opening agreements and flag any with no expiration date in the returned fields. Say the result is a partial scan.

Tools: 

### Custom terms check

AdditionalAgreement insights: clauses and risk

Read only

Summarize custom provisions in our account-opening agreements against the standard set. Flag differences.

Tools: 

### Workflow inventory

AdditionalWorkflows: Workflow Builder and CLM

Read only

List the Workflow Builder workflows for account updates and the inputs each one needs.

Tools:  · 

### Run status

AdditionalWorkflows: Workflow Builder and CLM

Read only

Show the running account-update workflow instances and the step each one is on.

Tools: 

### Stuck account updates

AdditionaleSignature: envelopes, recipients and templates

Read only

Show account-update envelopes waiting on a signer for more than 5 days, with the recipient for each.

Tools:  · 

### Reminder · writes

AdditionaleSignature: envelopes, recipients and templates

Writes (with approval)

Send a reminder for \[ENVELOPE NAME\]. The reminder reaches every pending remote recipient on the envelope, so first show me who will get it and when the envelope expires. Confirm with me before you send, remind, trigger or change anything.

Tools: 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### account-update-tracker

Tracks account-update envelopes waiting on customer or staff signers, by step.

](/PSA/AI-Cookbook-v3/skills/account-update-tracker/)

Source: /PSA/AI-Cookbook-v3/prompts/cx-and-fins-operations/
