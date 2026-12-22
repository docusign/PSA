# IT and admin IT and admin

Roll out MCP access safely, and spot failed or timed-out envelopes early.

### It can

Read account details

Review users (admin rights needed)

Report failed, declined and timed-out envelopes daily

### It won't

Change tenant or MCP settings from the assistant

Grant access to people outside your policy

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

## Starter prompts

No starter prompts for this role. See the additional prompts below.

Additional prompts (6)

### Account set-up

AdditionalAgreement insights: discovery

Read only

Show the account name and plan details.

Tools: 

### User review

AdditionalAgreement insights: discovery

Read only

List active users on the account. This needs admin rights.

Tools: 

### Workflow usage audit

AdditionalWorkflows: Workflow Builder and CLM

Read only

List all published Workflow Builder workflows and flag any that have not been started in 30 days.

Tools:  · 

### Trigger readiness

AdditionalWorkflows: Workflow Builder and CLM

Read only

Which workflows use the From an API call start method, and which cannot be triggered by an assistant?

Tools:  · 

### Health check

AdditionaleSignature: envelopes, recipients and templates

Read only

Summarize envelope volume by status for the last 30 days.

Tools: 

### Failure review

AdditionaleSignature: envelopes, recipients and templates

Read only

List envelopes voided or declined this week, with the sender for each.

Tools: 

## Skills for this role

Install the core skill first, then add the team skills.

[Core · all teams

### docusign-agreements

The rules every skill follows. Install this first.

](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)[Skill

### mcp-access-audit

Reviews the account before rollout: account details and users, and where to check MCP access and approvals.

](/PSA/AI-Cookbook-v3/skills/mcp-access-audit/)[Automation

### envelope-health

Daily view of voided, declined and timed-out envelopes with likely causes.

](/PSA/AI-Cookbook-v3/skills/envelope-health/)

Source: /PSA/AI-Cookbook-v3/prompts/it-and-admin/
