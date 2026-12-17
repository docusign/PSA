# IT and admin IT and admin

Roll out MCP access safely, and spot failed or timed-out envelopes early.

### It can

Check the connector set-up for the account

Review brands and users

Report failed, declined and timed-out envelopes daily

### It won't

Change tenant or MCP settings from the assistant

Grant access to people outside your policy

These prompts run in your assistant once the Docusign connector is added. [Connect steps](/PSA/AI-Cookbook-v3/connect/).

## Start with

[mcp-access-audit](/PSA/AI-Cookbook-v3/skills/mcp-access-audit/) · [envelope-health](/PSA/AI-Cookbook-v3/skills/envelope-health/)

## Starter prompts

No starter prompts for this role. See the additional prompts below.

Additional prompts (6)

### Account set-up

AdditionalAgreement insights: discoveryRead only

Show the account name and the brands configured on it.

Tools: getAccount · getBrands

### User review

AdditionalAgreement insights: discoveryRead only

List active users on the account and their roles.

Tools: getUsers

### Workflow usage audit

AdditionalWorkflows: Workflow Builder and CLMRead only

List all published Workflow Builder workflows and flag any that have not been started in 30 days.

Tools: getWorkflowsList · getWorkflowInstancesList

### Trigger readiness

AdditionalWorkflows: Workflow Builder and CLMRead only

Which workflows use the From an API call start method, and which cannot be triggered by an assistant?

Tools: getWorkflowsList · getWorkflowTriggerRequirements

### Health check

AdditionaleSignature: envelopes, recipients and templatesRead only

Summarize envelope volume by status for the last 30 days.

Tools: getEnvelopes

### Failure review

AdditionaleSignature: envelopes, recipients and templatesRead only

List envelopes voided or declined this week, with the sender for each.

Tools: getEnvelopes

## Skills for this role

Install the core skill first, then add the team skills.

[docusign-agreements (core)](/PSA/AI-Cookbook-v3/skills/docusign-agreements/) · [mcp-access-audit](/PSA/AI-Cookbook-v3/skills/mcp-access-audit/) · [envelope-health](/PSA/AI-Cookbook-v3/skills/envelope-health/)

Source: /PSA/AI-Cookbook-v3/prompts/it-and-admin/
