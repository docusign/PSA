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

[Onboarding status board](/PSA/AI-Cookbook-v3/prompts/hr-operations/#hr-operations-onboarding-status-board) · [onboarding-orchestrator](/PSA/AI-Cookbook-v3/skills/onboarding-orchestrator/) · [policy-ack-tracker](/PSA/AI-Cookbook-v3/skills/policy-ack-tracker/)

## Starter prompts

### Onboarding status board

StarterReads envelopesRead only

Show every onboarding packet sent in the last 14 days. For each new hire, list who still needs to sign, which step they are on, and days outstanding. Highlight anything over 5 days.

Tools: getEnvelopes · waiting\_for\_others

### Offer letter draft from template

StarterCreates draft on approvalWrites (with approval)

List my offer letter templates and their required fields. Prepare a draft envelope for \[candidate, email, role, start date\] saved as created, not sent, and show it to me. Confirm with me before you send, remind, trigger or change anything.

Tools: getTemplates · createEnvelope (status created)

### Start the onboarding workflow

StarterRuns workflow on approvalWrites (with approval)

List the Workflow Builder workflows available to me. Show the inputs the onboarding workflow needs for \[employee name\]. Confirm the inputs with me, then wait for my yes before triggering it. Confirm with me before you send, remind, trigger or change anything.

Tools: getWorkflowsList · getWorkflowTriggerRequirements · triggerWorkflow

### Policy acknowledgements not yet signed

StarterReads envelopesRead only

Which employees have not yet signed the \[policy name\] acknowledgement sent on or after \[date\]? Group by status and give a reminder-ready list. Do not send reminders.

Tools: getEnvelopes · search\_text

Additional prompts (9)

### Onboarding paperwork status

AdditionalAgreement insights: discoveryRead only

Show the onboarding agreements sent this month and their status.

Tools: getAllAgreements

### Document checklist

AdditionalAgreement insights: discoveryRead only

Summarize which onboarding documents are in use for a \[ROLE\] hire and which are missing.

Tools: getAllAgreements

### Clause inventory

AdditionalAgreement insights: clauses and riskRead only

Which employment agreements have a custom non-compete or notice clause? Quote each clause and name the agreement.

Tools: getAllAgreements · getAgreementDetails

### Missing signed offers

AdditionalAgreement insights: clauses and riskRead only

Which offer letters have a start date that has passed without a signed copy on file?

Tools: getAllAgreements

### Workflow inventory

AdditionalWorkflows: Workflow Builder and CLMRead only

List the onboarding workflows available and the inputs each one needs.

Tools: getWorkflowsList · getWorkflowTriggerRequirements

### Run status

AdditionalWorkflows: Workflow Builder and CLMRead only

Show the onboarding workflow runs for \[NEW HIRE\] and the step they are on.

Tools: getWorkflowInstancesList

### Onboarding status board

AdditionaleSignature: envelopes, recipients and templatesRead only

Show onboarding envelopes sent in the last 14 days: who still needs to sign and how many days each has been out.

Tools: getEnvelopes · listRecipients

### Offer draft · writes

AdditionaleSignature: envelopes, recipients and templatesWrites (with approval)

Create an offer letter draft for \[CANDIDATE, EMAIL, ROLE, START DATE\] from the offer template, saved as a draft and not sent. Confirm with me before you send, remind, trigger or change anything.

Tools: getTemplates · createEnvelope

### Recipient change · writes

AdditionaleSignature: envelopes, recipients and templatesWrites (with approval)

Change the recipient on the \[ENVELOPE NAME\] envelope from \[OLD EMAIL\] to \[NEW EMAIL\]. Confirm with me before you send, remind, trigger or change anything.

Tools: updateEnvelopeRecipients

## Skills for this role

Install the core skill first, then add the team skills.

[docusign-agreements (core)](/PSA/AI-Cookbook-v3/skills/docusign-agreements/) · [onboarding-orchestrator](/PSA/AI-Cookbook-v3/skills/onboarding-orchestrator/) · [offer-letter-sender](/PSA/AI-Cookbook-v3/skills/offer-letter-sender/) · [policy-ack-tracker](/PSA/AI-Cookbook-v3/skills/policy-ack-tracker/)

Source: /PSA/AI-Cookbook-v3/prompts/hr-operations/
