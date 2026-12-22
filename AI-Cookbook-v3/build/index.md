# Build agents

Choose where the agent should live. Both use the same agreement data, and both keep a human approval step.

Option A

### Build agents in Docusign

Best for admins and operations teams who want repeatable workflows that run inside Docusign on approved templates.

1.  1
    
    Confirm your IAM subscription covers Workflow Builder workflows (verify: the plan is not stated in the MCP docs).
    
2.  2
    
    Upload agreements to Agreement Manager and wait for extraction.
    
3.  3
    
    Build or import a workflow, set the Agreement Desk routing email, then Save, Review and Publish.
    
4.  4
    
    Set the start method to From an API call so an assistant can start it.
    
5.  5
    
    Test the trigger inputs before any real send.
    

**Ready assets:** renewal workflow import and document template from the sample agreement pack. Approval happens in the workflow's review steps.

Option B

### Build agents in your AI tool, with Docusign MCP

Best for teams already in Claude, ChatGPT, Microsoft Copilot Studio or Gemini who want one agent that reads Docusign and works with calendar, mail or CRM too.

1.  1
    
    Your admin enables MCP access for the account.
    
2.  2
    
    Add the official connector (production), or a custom connector with your Integration Key for demo.
    
3.  3
    
    Install the core docusign-agreements skill.
    
4.  4
    
    Add team skills, and paste the platform set-up where the tool needs instructions.
    
5.  5
    
    Run the connector test on the Connect page and confirm the tool call appears in the activity view.
    
6.  6
    
    Publish to your team's channel once the write approvals behave as expected.
    

**Ready assets:** core skill, team skills, platform set-up and the prompts by role.

|  | Build in Docusign | Build in your AI tool with MCP |
| --- | --- | --- |
| **Who builds** | Docusign admins and operations | Makers, AEs and ops leads in their own AI tool |
| **Where it runs** | Inside Docusign, on published workflows | In your AI tool, reading Docusign data |
| **Approval model** | Workflow review and routing steps | Instructions and approval gates you write |
| **Needs** | IAM subscription for Workflow Builder workflows (verify) | Connector access and that tool's plan |
| **Good first build** | Renewal workflow | Renewal brief and signature chaser |

## Skill builder

Turn prompts from this playbook into a SKILL.md for your assistant. Everything runs in your browser. The file is assembled only from the prompts you choose, with no AI calls.

Interactive tool, five steps: pick a persona, choose and order prompts by describing what you need, name the skill, review SKILL.md, and see the install steps for your assistant.

## Blueprints

Legal

### Renewal Desk

Weekly schedule. Filters agreements by expiry and renewal type and prepares a digest. Posting it to Slack or email needs another connector in your AI assistant.

Legal

### Contract Request Intake

A request arrives; the agent lists CLM workflows and starts the right one after approval.

HR

### HR Onboarding Agent

Chat request triggers a Workflow Builder onboarding workflow after trigger requirements are confirmed; reports packet status.

Procurement

### Vendor Check Agent

Answers 'do we have an NDA and when does it expire' before a new one is drafted.

Sales

### Stalled Deal Monitor

Daily scheduled job lists envelopes waiting 3+ days; drafts nudges for approval.

IT and admin

### Account Audit Agent (read-only)

Starter agent: reviews an account's users, templates and workflows. It cannot read MCP settings. Reads only.

[Assistant set-up and prerequisites →](/PSA/AI-Cookbook-v3/build/platforms/)

Source: /PSA/AI-Cookbook-v3/build/
