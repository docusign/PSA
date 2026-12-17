# CX and FINS operations CX and FINS

Move account updates and account openings through without missing fields or stalled steps.

### It can

Show account-update envelopes stuck on a step

List account openings with missing fields or signers

### It won't

Contact customers

Change customer data in your systems

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Account-update envelopes stuck](/PSA/AI-Cookbook-v3/prompts/cx-and-fins-operations/#cx-and-fins-operations-account-update-envelopes-stuck) · [account-update-tracker](/PSA/AI-Cookbook-v3/skills/account-update-tracker/)

## Starter prompts

### Account-update envelopes stuck

StarterReads envelopesRead only

List account-update envelopes sent in the last 30 days that are still waiting on a customer or staff signer. Group by step and days outstanding. Highlight anything over 5 days.

Tools: getEnvelopes · search\_text 'account'

### Account-opening packets with missing fields

StarterReads agreementsRead only

For account-opening agreements sent this month, list any with blank required fields or missing signers. Show counts by status. Do not contact customers.

Tools: getAllAgreements · getAgreementDetails

Additional prompts (7)

### Account documents

AdditionalAgreement insights: discoveryRead only

Show the agreements on file for \[CUSTOMER\] and their status.

Tools: getAllAgreements

### Data completeness

AdditionalAgreement insights: discoveryRead only

Which account-opening agreements have no expiration date recorded?

Tools: getAllAgreements

### Custom terms check

AdditionalAgreement insights: clauses and riskRead only

Summarize custom provisions in our account-opening agreements against the standard set. Flag differences.

Tools: getAgreementDetails

### Workflow inventory

AdditionalWorkflows: Workflow Builder and CLMRead only

List the Workflow Builder workflows for account updates and the inputs each one needs.

Tools: getWorkflowsList · getWorkflowTriggerRequirements

### Run status

AdditionalWorkflows: Workflow Builder and CLMRead only

Show the running account-update workflow instances and the step each one is on.

Tools: getWorkflowInstancesList

### Stuck account updates

AdditionaleSignature: envelopes, recipients and templatesRead only

Show account-update envelopes waiting on a signer for more than 5 days, with the recipient for each.

Tools: getEnvelopes · listRecipients

### Reminder · writes

AdditionaleSignature: envelopes, recipients and templatesWrites (with approval)

Send a reminder to the recipient on \[ENVELOPE NAME\] and tell me when it expires. Confirm with me before you send, remind, trigger or change anything.

Tools: sendReminder

## Skills for this role

Install the core skill first, then add the team skills.

[docusign-agreements (core)](/PSA/AI-Cookbook-v3/skills/docusign-agreements/) · [account-update-tracker](/PSA/AI-Cookbook-v3/skills/account-update-tracker/)

Source: /PSA/AI-Cookbook-v3/prompts/cx-and-fins-operations/
