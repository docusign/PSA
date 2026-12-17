# Partner and ISV builder Partners and ISVs

Ship an agent to your own customers, with each customer's admin in control.

### It can

Build with your allowlisted Integration Key

Reuse the core skill and team skills across customers

Use the platform setup for each tool

### It won't

Skip customer admin enablement

Run production without IK allowlisting

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[Build agents in the AI tool you use](/PSA/AI-Cookbook-v3/build/) · [Platform setup](/PSA/AI-Cookbook-v3/build/)

## Starter prompts

No starter prompts for this role. See the additional prompts below.

Additional prompts (6)

### Scope a partner build

AdditionalAgreement insights: discoveryRead only

Which Docusign MCP tools work on production accounts, and which need a developer or demo account? Cite the docs.

Tools: searchDocusignDocs

### Scope check

AdditionalAgreement insights: discoveryRead only

Which scopes are needed to read agreement terms and to create envelopes? Cite the docs.

Tools: searchDocusignDocs

### Design review

AdditionalAgreement insights: clauses and riskRead only

Suggest best practices for an agent that reads agreement terms and flags clauses for legal review.

Tools: suggestBestPractices

### Trigger design

AdditionalWorkflows: Workflow Builder and CLMRead only

What trigger requirements would a partner app need to expose before a Workflow Builder workflow can be started?

Tools: getWorkflowTriggerRequirements

### Allowlist request prep

AdditionaleSignature: envelopes, recipients and templatesRead only

Draft the summary for an Integration Key allowlist request for \[PARTNER\], listing tools and scopes. Do not submit it.

Tools: searchDocusignDocs

### Operations design

AdditionaleSignature: envelopes, recipients and templatesRead only

Suggest token refresh and approval-gate practices for an agent that runs unattended jobs.

Tools: suggestBestPractices

## Skills for this role

Install the core skill first, then add the team skills.

[docusign-agreements (core)](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

Source: /PSA/AI-Cookbook-v3/prompts/partner-and-isv-builder/
