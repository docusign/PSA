# Legal operations Legal

Find the terms, deadlines and non-standard clauses that matter, quickly and with the source cited.

### It can

Find agreements by governing law, term or custom provision

Build a 120-day expiry digest

List custom provisions captured on agreements, with their values

Start a CLM intake after you approve the inputs

### It won't

Give legal advice or approve exceptions

Start a CLM workflow without your yes

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Governing law check](/PSA/AI-Cookbook-v3/prompts/legal-operations/#legal-operations-governing-law-check)

## Starter prompts

### Governing law check

StarterReads agreements

Read only

Find agreements governed by \[State/Country\]. Then summarize the rest by governing law. The filter cannot say 'not equal', so exclude matches in the summary. Say clearly if results are partial.

Tools:  · 

### Expiring contracts digest (120 days)

StarterReads agreements

Read only

List agreements expiring between today and 120 days from now. Include counterparty, type, renewal type, notice date if captured, and owner. Group by month. End with the top 3 I should look at first and why.

Tools:  · provisions/expiration\_date

### Start a CLM workflow for an intake

StarterRuns workflow on approval

Writes (with approval)

List the CLM workflows I can start. For a mutual NDA with \[counterparty\], show the inputs the workflow needs and ask me for missing ones. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Non-standard provisions

StarterReads agreements

Read only

For \[customer or vendor\], summarize custom provisions captured in Agreement Manager and compare them with standard terms (term, termination, liability, governing law). Flag differences. Do not give legal advice.

Tools:  · 

Additional prompts (8)

### Governing law search

AdditionalAgreement insights: discovery

Read only

Find agreements where governing law is \[STATE\]. Show counterparty and expiry date.

Tools:  · 

### Expiry watch

AdditionalAgreement insights: discovery

Read only

List agreements expiring in the next 120 days with owner and renewal type.

Tools: 

### Custom provision search

AdditionalAgreement insights: clauses and risk

Read only

Find every agreement with a custom provision named \[CLAUSE NAME\]. Show the recorded value and a link to the agreement. Do not quote clause text.

Tools:  · 

### Liability exposure

AdditionalAgreement insights: clauses and risk

Read only

Which agreements have a liability cap below \[AMOUNT\], or no cap recorded?

Tools: 

### CLM workflow inventory

AdditionalWorkflows: Workflow Builder and CLM

Read only

List the CLM workflows I can start and the inputs each one needs.

Tools: 

### CLM intake · writes

AdditionalWorkflows: Workflow Builder and CLM

Writes (with approval)

Start a CLM intake for a mutual NDA with \[COUNTERPARTY\]. Ask me for any missing input first. Confirm with me before you send, remind, trigger or change anything.

Tools: 

### Template discovery

AdditionaleSignature: envelopes, recipients and templates

Read only

Show the NDA templates and the fields each one requires.

Tools: 

### Signer status

AdditionaleSignature: envelopes, recipients and templates

Read only

For \[AGREEMENT NAME\], list each recipient and their signing status.

Tools:  · 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### contract-intake

Turns a contract request into the right CLM workflow with the required inputs.

](/PSA/AI-Cookbook-v3/skills/contract-intake/)[Skill

### provision-sweep

Finds agreements by governing law, term or custom provision and flags partial results.

](/PSA/AI-Cookbook-v3/skills/provision-sweep/)[Automation

### expiry-digest

Monthly digest of agreements expiring in the next 120 days, grouped by month, with the top three to review.

](/PSA/AI-Cookbook-v3/skills/expiry-digest/)

Source: /PSA/AI-Cookbook-v3/prompts/legal-operations/
