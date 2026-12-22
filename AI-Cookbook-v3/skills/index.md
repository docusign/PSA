# Skills

A skill is a SKILL.md file: what it does, what it reads and writes, what it needs, and the steps it follows. Install the core skill first. Team skills build on it.

## 1 · Install the core skill

### [docusign-agreements](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

Core · all teams

[Open and copy →](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

**What it does:** sets the read-first, approve-before-write rules, the tool order and the output format. **Why it is needed:** without it, assistants guess dates, mix up envelope and agreement data, and can send without asking.

## 2 · Team skills (18)

Skill Runs when you ask for it in chat.

Automation Runs on a schedule, with nobody asking.

Claude scheduled tasks are documented. Other assistants are _verify_. Every write still waits for your approval.

### signature-chaser

Read only

SalesSkill

Lists envelopes waiting 3+ days and drafts a nudge for each signer.

Reads

Envelope status, Recipients

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot StudioGemini

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/signature-chaser/)

### deal-desk-assistant

Writes (with approval)

SalesSkill

Builds an order form from the approved template as a draft and checks required fields.

Reads

Templates

Writes

Drafts (saved as created)

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/deal-desk-assistant/)

### renewal-brief

Read only

SalesSkill

One-page account brief: terms, expiry, auto-renewal and governing law.

Reads

Agreement terms, Agreement details

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot StudioGemini

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/renewal-brief/)

### nudge-sender

Writes (with approval)

SalesSkill

Sends approved reminders to pending remote signers on an existing envelope.

Reads

Envelope status, Recipients

Writes

Reminders (after approval)

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/nudge-sender/)

### vendor-nda-gate

Writes (with approval)

ProcurementSkill

Checks for an existing NDA before drafting a new one.

Reads

Agreement terms, Templates

Writes

Drafts (saved as created)

ClaudeMicrosoft Copilot StudioChatGPT

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/vendor-nda-gate/)

### renewal-radar

Read only

ProcurementAutomation

Lists auto-renewals due in 90 days and works out each notice date. Runs weekly as a scheduled task.

Reads

Agreement terms

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/renewal-radar/)

### term-comparator

Read only

ProcurementSkill

Compares payment terms, governing law and custom provisions across vendors in one table.

Reads

Agreement terms, Agreement details

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot StudioGemini

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/term-comparator/)

### onboarding-orchestrator

Writes (with approval)

HRSkill

Finds the onboarding Workflow Builder workflow, confirms inputs and triggers it after approval. Then tracks packet status.

Reads

Workflow Builder workflows, Workflow inputs, Envelope status, Recipients

Writes

Workflow Builder start (after approval)

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/onboarding-orchestrator/)

### offer-letter-sender

Writes (with approval)

HRSkill

Drafts an offer letter from the role template for review before anything is sent.

Reads

Templates

Writes

Drafts (saved as created)

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/offer-letter-sender/)

### policy-ack-tracker

Read only

HRAutomation

Finds policy acknowledgements still unsigned and groups them by recipient for a reminder list.

Reads

Envelope status, Recipients

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/policy-ack-tracker/)

### contract-intake

Writes (with approval)

LegalSkill

Turns a contract request into the right CLM workflow with the required inputs.

Reads

CLM workflows, Agreement terms

Writes

CLM start (after approval)

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/contract-intake/)

### provision-sweep

Read only

LegalSkill

Finds agreements by governing law, term or custom provision and flags partial results.

Reads

Agreement terms

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot StudioGemini

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/provision-sweep/)

### expiry-digest

Read only

LegalAutomation

Monthly digest of agreements expiring in the next 120 days, grouped by month, with the top three to review.

Reads

Agreement terms

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/expiry-digest/)

### quarter-close-audit

Read only

Finance and RevOpsSkill

Checks that revenue documents are executed before quarter end and reports the gaps.

Reads

Envelope status, Agreement terms

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot StudioGemini

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/quarter-close-audit/)

### terms-outliers

Read only

Finance and RevOpsSkill

Flags agreements with payment terms longer than 45 days.

Reads

Agreement terms

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot StudioGemini

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/terms-outliers/)

### account-update-tracker

Read only

CX and FINSSkill

Tracks account-update envelopes waiting on customer or staff signers, by step.

Reads

Envelope status, Recipients

Writes

Nothing

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/account-update-tracker/)

### mcp-access-audit

Read only

IT and adminSkill

Reviews the account before rollout: account details and users, and where to check MCP access and approvals.

Reads

Account settings, Users

Writes

Nothing

ClaudeMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/mcp-access-audit/)

### envelope-health

Read only

IT and adminAutomation

Daily view of voided, declined and timed-out envelopes with likely causes.

Reads

Envelope status

Writes

Nothing

ClaudeChatGPTMicrosoft Copilot Studio

Choose an assistant to check[View details →](/PSA/AI-Cookbook-v3/skills/envelope-health/)

Platform lists come from each skill's current set-up. GitHub Copilot and Other clients have no listed skills yet, so verify each one. [Make your own in the Skill builder.](/PSA/AI-Cookbook-v3/build/#skill-builder)

Source: /PSA/AI-Cookbook-v3/skills/
