# Assistant set-up

Only what each assistant needs on top of the core skill. Choose yours in the bar above. Every fact shows its status and source.

## By assistant

### Claude

#### Where it goes

Plugins > Add > Upload plugin. In the older layout: Customize > Skills > + > + Create skill > Upload a skill. Then switch it on in Customize > Skills.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

#### File format

A ZIP of a folder that holds skill.md with YAML front matter: name (64 characters max) and description (200 characters max). The article writes skill.md in lowercase, so confirm the filename case on upload.

Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

#### Plan needed

Skills: Free, Pro, Max, Ultra, Team and Enterprise. Code execution must be on.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

Docusign connector: plan not stated in Docusign's docs.

verify

#### Scheduled tasks

Yes. Scheduled tasks run on all paid plans: Scheduled in the left sidebar > New task > Create with Claude, or Set up manually. Tasks run remotely unless you choose a folder.

Documented[Source](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)

#### Admin

Team and Enterprise owners: Organization settings > Plugins & skills > Policy tab. Check Code execution and file creation and Skills.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

### ChatGPT

#### Where it goes

Project instructions: open the project, then ... > Project settings > Instructions. A skill upload menu is not confirmed.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

#### File format

No skill file format is confirmed for ChatGPT. Use the pasted instruction text.

verify

#### Plan needed

Projects are listed for Free, Go, Plus, Pro, Business, Enterprise and Edu. Check your plan shows Projects.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

Docusign connector plan: not stated. Developer mode must be on.

verify[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)

#### Scheduled tasks

Scheduled tasks: not confirmed.

verify

#### Admin

Not stated in Docusign's ChatGPT page.

verify

### Microsoft Copilot (Copilot Studio)

#### Where it goes

Agent Overview page > Instructions > Edit. A skill upload menu is not confirmed.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions)

#### File format

No skill file is confirmed. Paste the text into Instructions.

verify

#### Plan needed

A Microsoft Copilot Studio plan is required. The tier is not stated.

Documented[Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

Plan tier and licences beyond that: verify.

verify

#### Scheduled tasks

Scheduled triggers: not found in Copilot Studio's trigger list. Verify.

verify[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers)

#### Admin

Tenant admin approval may be needed for Teams or Microsoft 365 channels: verify.

verify

### Gemini

#### Where it goes

Agent instructions in Gemini Enterprise. Where the field sits: verify.

verify[Source](https://docs.cloud.google.com/gemini/enterprise/docs/agents-overview)

#### File format

No skill file format is confirmed for Gemini Enterprise.

verify

#### Plan needed

Gemini Enterprise plan or edition: not stated in the sources we could open.

verify

#### Scheduled tasks

Scheduled tasks: not stated.

verify

#### Admin

Docusign admin turns on MCP access. Menu path: verify.

verify

### GitHub Copilot

#### Where it goes

.github/skills/docusign-agreements/ in your project, or ~/.copilot/skills for every project.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

#### File format

A folder with SKILL.md. The name must match the folder name. Length and format rules are not stated.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

#### Plan needed

Copilot plan: not stated in the sources we could open.

verify[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

Official Docusign connector: not available. Use a custom connector.

Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)

#### Scheduled tasks

Scheduled tasks: not stated.

verify

#### Admin

Organization policy can restrict marketplace features, per GitHub's skills page.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

### Other

#### Where it goes

The client's custom instructions or saved prompt. The menu is client-specific: verify.

verify

#### File format

No file format assumed. Use the pasted text.

verify

#### Plan needed

Plan requirements depend on the client. Docusign does not state them for generic clients.

verify[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

#### Scheduled tasks

Not stated.

verify

#### Admin

Access tokens: the default lifetime is 8 hours for ACG and 1 hour for JWT. Refresh logic is needed for unattended jobs.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Perplexity and Slackbot steps are on the [Connect page](/PSA/AI-Cookbook-v3/connect/).

## What else it needs

### Claude

Official connector for production, or a demo connector with your Integration Key

Docusign admin turns on MCP access (menu path: verify)

### ChatGPT

Connector URL https://mcp-d.docusign.com/mcp (demo) or the official connector (production)

Integration Key for demo or custom connectors

**Without skill upload:** Project instructions. Paste the body of docusign-agreements into the project. Project instructions apply only inside that project.

### Microsoft Copilot (Copilot Studio)

Connector URL https://mcp-d.docusign.com/mcp (demo) or the official connector (production)

Integration Key for demo connectors

Microsoft Copilot Studio plan

**Without skill upload:** Instructions. Paste the body of docusign-agreements into the agent's Instructions. Upload is not confirmed.

### Gemini

Official connector (production)

Docusign admin turns on MCP access

**Without skill upload:** Agent instructions. Paste the body of docusign-agreements into the agent. Confirm where the instructions field sits.

### GitHub Copilot

Custom connector with your Integration Key (demo or approved production key)

A Copilot plan: verify

### Other

Integration Key (demo) or an approved production key

OAuth redirect URI, if your client asks for one

## Who builds what

### Customers: in-house builders

**Build agents for your own company in Copilot Studio, Claude or your own code.**

Start with the official connector in your AI platform. Custom agents use your own allowlisted IK and your own approval step.

### Partners and ISVs

**Build agents for your customers: leasing, renewal desks, vertical apps.**

Your agent uses your allowlisted IK. Each customer signs in with their own account and their admin enables MCP, so one agent serves many customers.

### No-code power users

**Ops leads in legal, sales, procurement, HR and FINS.**

Official connector in Claude, a skill and a scheduled task. No IK needed.

## Prerequisites

### Docusign account (developer account for demo)

**Customers:** Production account

**Partners and ISVs:** Developer account, then production

Demo endpoint uses test data

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

### Integration Key with secret and redirect URIs

**Customers:** Only for custom agents

**Partners and ISVs:** Yes

Identifies your app. Add the redirect URI your AI tool shows.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

### Integration Key approved for production

**Customers:** Custom agents only

**Partners and ISVs:** Yes, before go-live

Keys need MCP allowlisting through a form before use.

Documented[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)

### Admin turns on MCP access

**Customers:** Yes

**Partners and ISVs:** Each customer admin

Admins can turn MCP access on or off for the account. The menu path (Admin → Integrations → MCP Connections) is unconfirmed.

verify[Source](https://developers.docusign.com/platform/mcp-server/connectors)

### IAM or CLM entitlements

**Customers:** For Workflow Builder and CLM tools

**Partners and ISVs:** Per customer plan

Tools depend on plan. Plan details: verify.

verify[Source](https://developers.docusign.com/platform/mcp-server/connectors)

### Approval step

**Customers:** Build it for jobs and custom agents

**Partners and ISVs:** Build it

Chat assistants prompt for approval automatically (verify per assistant)

verify

### Token strategy (OAuth, ACG or JWT)

**Customers:** Refresh logic for unattended jobs

**Partners and ISVs:** Per-customer sign-in

Default lifetime: ACG 8 hours, JWT 1 hour

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Source: /PSA/AI-Cookbook-v3/build/platforms/
