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

AdditionalAgreement insights: discovery

Read only

Which Docusign MCP tools work on production accounts, and which need a developer or demo account? Cite the docs. This tool works on demo accounts only.

Tools: 

### Scope check

AdditionalAgreement insights: discovery

Read only

Which scopes are needed to read agreement terms and to create envelopes? Cite the docs. This tool works on demo accounts only.

Tools: 

### Design review

AdditionalAgreement insights: clauses and risk

Read only

Suggest best practices for an agent that reads agreement terms and flags custom provisions for legal review. This tool works on demo accounts only.

Tools: 

### Trigger inputs

AdditionalWorkflows: Workflow Builder and CLM

Read only

List my Workflow Builder workflows and the trigger inputs each one needs, so I can see what a partner app must supply.

Tools:  · 

### Allowlist request prep

AdditionaleSignature: envelopes, recipients and templates

Read only

Draft the summary for an Integration Key allowlist request for \[PARTNER\], listing tools and scopes. Do not submit it. This tool works on demo accounts only.

Tools: 

### Operations design

AdditionaleSignature: envelopes, recipients and templates

Read only

Suggest token refresh and approval-gate practices for an agent that runs unattended jobs. This tool works on demo accounts only.

Tools: 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

Source: /PSA/AI-Cookbook-v3/prompts/partner-and-isv-builder/
