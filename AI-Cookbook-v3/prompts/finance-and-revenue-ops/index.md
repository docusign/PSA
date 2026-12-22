# Finance and revenue ops Finance and RevOps

Confirm revenue documents are executed before close and flag unusual payment terms.

### It can

List agreements executed this quarter, with totals by type

Find payment terms longer than 45 days

List revenue documents still waiting on signers

### It won't

Change billing or invoicing

Restate revenue figures; always check the source

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Signed this quarter](/PSA/AI-Cookbook-v3/prompts/finance-and-revenue-ops/#finance-and-revenue-ops-signed-this-quarter)

## Starter prompts

### Signed this quarter

StarterReads agreements

Read only

List agreements executed since \[quarter start date\] with counterparty, type, value if captured and effective date. Total by type. Mark any fields missing.

Tools:  · status COMPLETE

### Payment terms longer than 45 days

StarterReads agreements

Read only

Find agreements with payment terms of 60 days or more. Show counterparty, term, renewal date and status.

Tools:  · payment\_terms\_due\_date in (SIXTY\_DAYS, NINETY\_DAYS, OVER\_NINETY\_DAYS)

### Revenue documents waiting on signers

StarterReads envelopes

Read only

List envelopes tied to order forms, SOWs or amendments that are still waiting on any signer. Group by who is holding each one up.

Tools:  ·  · waiting\_for\_others

Additional prompts (7)

### Signed value by customer

AdditionalAgreement insights: discovery

Read only

Total the contract value signed this quarter by counterparty. Show the working before the totals.

Tools: 

### Execution list

AdditionalAgreement insights: discovery

Read only

List agreements executed since \[DATE\] with effective date and value, if captured.

Tools: 

### Payment terms outliers

AdditionalAgreement insights: clauses and risk

Read only

Find agreements with payment terms of 60 days or more. Show counterparty, renewal date and status.

Tools: 

### Data gaps

AdditionalAgreement insights: clauses and risk

Read only

Which agreements have an annual value but no total value captured? Flag them for correction.

Tools: 

### Open workflow runs

AdditionalWorkflows: Workflow Builder and CLM

Read only

List workflow runs that are still open, with the step each one is on.

Tools: 

### Revenue documents at risk

AdditionaleSignature: envelopes, recipients and templates

Read only

List order forms and SOWs still waiting on any signer, grouped by who is holding them up.

Tools: 

### Signed copy link

AdditionaleSignature: envelopes, recipients and templates

Read only

Give me the document link for the signed agreement \[AGREEMENT NAME\] for the revenue file, from the agreement details.

Tools:  · 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### quarter-close-audit

Checks that revenue documents are executed before quarter end and reports the gaps.

](/PSA/AI-Cookbook-v3/skills/quarter-close-audit/)[Skill

### terms-outliers

Flags agreements with payment terms longer than 45 days.

](/PSA/AI-Cookbook-v3/skills/terms-outliers/)

Source: /PSA/AI-Cookbook-v3/prompts/finance-and-revenue-ops/
