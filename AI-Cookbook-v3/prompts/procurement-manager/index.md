# Procurement manager Procurement

Know which vendor NDAs and contracts exist, when they renew, and how the terms compare.

### It can

Check for an existing NDA before a new one is drafted

List auto-renewals and open notice windows

Compare payment terms, governing law and custom provisions across vendors

### It won't

Send an NDA without approval

Give a legal view on a clause

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Do we already have an NDA?](/PSA/AI-Cookbook-v3/prompts/procurement-manager/#procurement-manager-do-we-already-have-an-nda-with-vendor)

## Starter prompts

### Do we already have an NDA with \[vendor\]?

StarterReads agreements

Read only

Show any NDA with \[vendor\]: type, status, effective and expiration dates, and governing law. If none exists, say so and stop. Do not create one.

Tools:  · 

### Auto-renewals in the next 90 days

StarterReads agreements

Read only

List agreements that auto-renew in the next 90 days. Filter by renewal type and expiration date, then work out each notice date as the expiration date minus the notice period, and say the notice date is calculated. Show counterparty, renewal date and notice date. Flag any where the notice window has already opened. Sort by renewal date. If a value is missing, say so. Do not guess.

Tools:  ·  · 

### Vendor NDA draft from approved template

StarterCreates draft on approval

Writes (with approval)

Show the approved mutual NDA template and its required fields. Create a draft envelope for \[vendor, contact, email\] saved as created, not sent, and show me the summary first. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Compare vendor terms

StarterReads agreements

Read only

Compare payment terms, governing law and termination provisions across our agreements with \[vendor A\], \[vendor B\] and \[vendor C\] in a table. Mark any field you could not find.

Tools:  · 

Additional prompts (8)

### Existing NDA check

AdditionalAgreement insights: discovery

Read only

Do we already have an NDA with \[VENDOR\]? Show type, status, effective and expiry dates, and governing law.

Tools:  · 

### Vendor footprint

AdditionalAgreement insights: discovery

Read only

List all agreements with \[VENDOR\] grouped by type, with expiry dates.

Tools: 

### Renewal and price terms

AdditionalAgreement insights: clauses and risk

Read only

List our vendor MSAs with renewal type, expiration date and any custom provisions recorded about price increases. Mark anything that is not recorded.

Tools:  · 

### Vendor terms comparison

AdditionalAgreement insights: clauses and risk

Read only

Compare payment terms, termination and liability cap across \[VENDOR A\], \[VENDOR B\] and \[VENDOR C\]. Mark any field not found.

Tools: 

### Workflow inventory

AdditionalWorkflows: Workflow Builder and CLM

Read only

Which Workflow Builder workflows handle vendor onboarding, and what inputs does each need?

Tools:  · 

### Onboarding trigger · writes

AdditionalWorkflows: Workflow Builder and CLM

Writes (with approval)

Start the vendor onboarding workflow for \[VENDOR\] with the inputs I confirm. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

### Template discovery

AdditionaleSignature: envelopes, recipients and templates

Read only

Show our vendor NDA templates and the fields each one needs.

Tools: 

### Draft NDA · writes

AdditionaleSignature: envelopes, recipients and templates

Writes (with approval)

Create a mutual NDA draft for \[VENDOR CONTACT, EMAIL\] from the approved template, saved as a draft and not sent. Confirm with me before you send, remind, trigger or change anything.

Tools:  · 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### vendor-nda-gate

Checks for an existing NDA before drafting a new one.

](/PSA/AI-Cookbook-v3/skills/vendor-nda-gate/)[Automation

### renewal-radar

Lists auto-renewals due in 90 days and works out each notice date. Runs weekly as a scheduled task.

](/PSA/AI-Cookbook-v3/skills/renewal-radar/)[Skill

### term-comparator

Compares payment terms, governing law and custom provisions across vendors in one table.

](/PSA/AI-Cookbook-v3/skills/term-comparator/)

Source: /PSA/AI-Cookbook-v3/prompts/procurement-manager/
