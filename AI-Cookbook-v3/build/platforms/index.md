# Assistant set-up

Only what each assistant needs on top of the core skill. Choose yours in the bar above. Every fact shows its status and source.

## By assistant

ClaudeUpload a zipped skill · Skills on Free, Pro, Max, Ultra, Team and Enterprise

Where it goes

Plugins > Add > Upload plugin. If you still see Customize in the sidebar: Customize > Skills > + > + Create skill > Upload a skill.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

File format

A ZIP of one folder, with skill.md inside it that has name and description at the top. The article writes skill.md in lowercase, so check the filename case.

Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

Plan needed

Skills: Free, Pro, Max, Ultra, Team and Enterprise. Code execution must be on.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

Scheduled tasks

Yes, on paid plans. Scheduled in the left sidebar > New task > Create with Claude, or Set up manually. Tasks run remotely unless you pick a folder.

Documented[Source](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)

Admin

Docusign: Admin > Integrations > MCP Connections, MCP access toggle, Save. Takes about 10 minutes. Team and Enterprise owners: Organization settings > Plugins & skills > Policy tab.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Tool permissions

Customize > Connectors > Docusign > Tool permissions: Always allow, Needs approval (now Always ask), or Blocked.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk7f340ebf-141d-4512-822f-0a5a690e69d2.html&_LANG=enus)

What else it needs

Official connector for production, or a demo connector with your Integration Key

Docusign admin turns on MCP access

Claude DesktopUpload a zipped skill · Same plans as the web app

Where it goes

Plugins > Add > Upload plugin, or Customize > Skills > + > Create skill > Upload a skill.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

File format

A ZIP of one folder containing skill.md. The article writes skill.md in lowercase, so check the filename case.

Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

Plan needed

Same plans as the web app. Docusign says Pro, Team or Enterprise for the official connector.

verify[Source](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

Scheduled tasks

Cowork scheduled tasks. If you pick a folder, Require this computer turns on, and the task runs only while the computer is awake and Claude Desktop is open.

Documented[Source](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)

Admin

Same as the web app: the Docusign MCP toggle, then owner enablement in Organization settings for Team and Enterprise.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Tool permissions

Customize > Connectors > Docusign > Tool permissions. Same as the web app.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk7f340ebf-141d-4512-822f-0a5a690e69d2.html&_LANG=enus)

What else it needs

Official connector, or a demo connector with your Integration Key

Docusign admin turns on MCP access

ChatGPTSkill (Business and Enterprise) or Project instructions · Projects on Free and paid plans

Where it goes

Project settings > Instructions for a project. For skills: Plugins > Skills > Add > Upload from your computer.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

File format

Skills: format not documented (verify). Project instructions: plain text.

verify

Plan needed

Official connector: a ChatGPT account. No tier stated.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)

Scheduled tasks

Yes, on Free and paid plans. Scheduled in the sidebar > New task. Actions that send messages or change external data can pause the task for approval.

Documented[Source](https://help.openai.com/en/articles/10291617-tasks-in-chatgpt)

Admin

Business and Enterprise: admins control apps and plugins in the Admin console (admin.openai.com) under Plugins. Docusign: the MCP toggle, Admin > Integrations > MCP Connections.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Tool permissions

Per-app permissions: Always ask, Allow read actions, Allow low-risk actions (the default), or Allow all actions.

Documented[Source](https://help.openai.com/en/articles/11487775-apps-in-chatgpt)

What else it needs

Connector URL https://mcp-d.docusign.com/mcp (demo) or the official plugin (production)

Integration Key for demo connectors

Without a skill upload

Project instructions. Paste the body of docusign-agreements into a project. Project instructions apply only inside that project.

ChatGPT DesktopSkills, where your plan allows · Same plans as web

Where it goes

Projects are supported in the desktop app. Project settings > Instructions.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

File format

Project instructions: plain text.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

Plan needed

Same account and plan as the web app.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)

Scheduled tasks

Desktop can show existing tasks but cannot create or edit event-triggered ones. Use the web app to create tasks.

Documented[Source](https://help.openai.com/en/articles/10291617-tasks-in-chatgpt)

Admin

Same workspace admin controls as the web app.

verify

Tool permissions

Not documented separately for desktop. Assume the same per-app permissions as web.

verify

What else it needs

The same account as the web app

A custom connector, if you use demo, created on web

Microsoft Copilot StudioPaste into agent Instructions · A Copilot Studio plan

Where it goes

Agent Overview page > Instructions > Edit.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions)

File format

No skill file. Standard agents use instructions. Skill files are for the Microsoft Copilot harness (see Microsoft).

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-overview)

Plan needed

A Microsoft Copilot Studio plan is required. Tier not stated by Docusign.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)

Scheduled tasks

Yes, with a Recurrence trigger: Overview > Triggers > Add trigger. Triggers run with the maker's credentials and use Copilot Credits.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-trigger-event)

Admin

Power Platform data policies can block the connector. Microsoft 365 admin centre approval for org-wide catalogue. Docusign: Admin > Integrations > MCP Connections.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)

Tool permissions

Per-tool toggles under Tools: turn off Allow all and choose tools. Publish to apply.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-components-to-agent)

What else it needs

Demo or production connector from Tools > Add a tool

A Copilot Studio plan

Docusign admin turns on MCP access

Microsoft 365 Copilot ChatSkill with a Premium licence · Microsoft 365 Copilot plan

Where it goes

Plugins > Add > New skill, or Upload (a SKILL.md file or a ZIP with SKILL.md at the root).

Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)

File format

SKILL.md, or a ZIP with SKILL.md at the root.

Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)

Plan needed

A Microsoft 365 Copilot plan. Skills need Microsoft 365 Copilot Premium.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-6966.html&_LANG=enus)

Scheduled tasks

Not confirmed for Copilot Chat. Scheduling is documented for Cowork.

verify

Admin

Microsoft 365 admin centre > Agents > Tools > the plugin, to install it for users or block it. Docusign: the MCP toggle.

Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-manage-plugins)

Tool permissions

Microsoft says Copilot asks before sensitive actions. Whether each Docusign write prompts is not confirmed.

verify

What else it needs

A Microsoft 365 Copilot plan

Docusign production or demo account

Microsoft Copilot CoworkUpload a skill or plugin · Microsoft 365 Copilot licence with Cowork enabled

Where it goes

Plugins > Add > New skill, or Add > Upload (a SKILL.md file, or a ZIP or .skill file with SKILL.md at the root).

Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)

File format

SKILL.md, or a ZIP or .skill file with SKILL.md at the root. Up to 50 custom skills; SKILL.md up to 1 MB.

Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)

Plan needed

A Microsoft 365 Copilot licence with Cowork enabled.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-7294.html&_LANG=enus)

Scheduled tasks

Yes. Automations page, Create > a scheduled prompt. Up to 25 scheduled prompts. Actions still need approval in GCC.

Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)

Admin

Microsoft 365 admin centre > Agents > Tools > the plugin > Installed for all users or specific users. Users cannot remove admin-deployed plugins.

Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-manage-plugins)

Tool permissions

Cowork asks before sensitive actions such as sending an email, with a risk level. Whether each Docusign write prompts is not confirmed.

verify[Source](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)

What else it needs

A Microsoft 365 Copilot licence with Cowork enabled

Docusign production or demo account

Gemini EnterpriseAgent instructions (location not confirmed) · Gemini Enterprise plan

Where it goes

The agent instructions field location is not confirmed.

verify

File format

Not documented for Gemini Enterprise.

verify

Plan needed

Docusign says: a Google Gemini Enterprise, Premier or Business plan. Google's current editions are Business, Standard, Plus, Pay-as-you-go and Frontline. Confirm with Google.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)

Scheduled tasks

Not documented publicly.

verify

Admin

Google Cloud console: create the Docusign data store (Discovery Engine Editor role). Docusign: the MCP toggle.

Documented[Source](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/docusign/set-up-data-store)

Tool permissions

Not documented publicly.

verify

What else it needs

A Gemini Enterprise plan

A Gemini Enterprise admin to create the data store

Docusign admin turns on MCP access

GitHub CopilotSkill folder with SKILL.md · Plan not stated

Where it goes

.github/skills/docusign-agreements/ in your project, or ~/.copilot/skills for every project.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

File format

A folder with SKILL.md. Name and description are required. Names are lowercase with hyphens.

Documented[Source](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills)

Plan needed

Developer guide only. No official connector. No Copilot plan is stated in the sources.

Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)

Scheduled tasks

Not documented for GitHub Copilot.

verify

Admin

Organisation policy can restrict agent features. Docusign: the MCP toggle, Admin > Integrations > MCP Connections.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

Tool permissions

Not documented for the Docusign tools. VS Code asks before running tools by default.

verify

What else it needs

A Docusign developer account and Integration Key (demo)

VS Code with the Copilot agent mode

Mistral VibeSkill with SKILL.md · Free, Pro, Team, Enterprise

Where it goes

Context > Skills > New Skill.

Documented[Source](https://docs.mistral.ai/vibe/work/web/skills)

File format

SKILL.md instructions, plus optional files. The file-count limit is not stated.

Documented[Source](https://docs.mistral.ai/vibe/work/web/skills)

Plan needed

Free, Pro ($14.99 a month), Team ($24.99 a user a month) or Enterprise.

Documented[Source](https://mistral.ai/products/vibe/)

Scheduled tasks

Yes, in Public Preview. Scheduled > New Task, with Once, Daily, Weekly, Monthly or Yearly. Concurrent tasks depend on plan.

Documented[Source](https://docs.mistral.ai/vibe/work/web/scheduled-tasks)

Admin

Adding connectors is administrator-only. On Free and Pro the account owner is the admin. Team and Enterprise are not stated.

Documented[Source](https://docs.mistral.ai/vibe/work/web/connectors)

Tool permissions

Set each tool to Ask or Allow. For unattended runs, Mistral recommends Always allow for sensitive actions.

Documented[Source](https://docs.mistral.ai/vibe/work/web/scheduled-tasks)

What else it needs

A Mistral Vibe account

A Docusign developer account and Integration Key (demo)

PerplexityNot documented · Pro or Max

Where it goes

Not documented.

verify

File format

Not documented.

verify

Plan needed

A Perplexity Pro or Max account.

Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)

Scheduled tasks

Not documented.

verify

Admin

The Docusign MCP toggle applies. Perplexity admin controls are not documented.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Tool permissions

Set each tool to Allow, Always ask or Disable after you re-sync tools.

Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)

What else it needs

Pro or Max

Docusign account (production) for the official connector

SlackbotNot documented · Plan not stated

Where it goes

Not documented.

verify

File format

Not documented.

verify

Plan needed

Plan requirements for Slack are not stated in any public source.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-4130.html&_LANG=enus)

Scheduled tasks

Not documented.

verify

Admin

The Docusign MCP toggle applies. Whether a Slack admin must approve the app is not confirmed.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Tool permissions

Allow Once or Always Allow when a tool runs.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-4130.html&_LANG=enus)

What else it needs

A Slack account

A Docusign account

OtherPaste the instructions · Depends on the client

Where it goes

The client's own custom instructions or saved prompt. The menu depends on the client.

verify

File format

No file format assumed. Use the pasted text.

verify

Plan needed

Depends on the client. Docusign does not state plan requirements for generic clients.

verify[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Scheduled tasks

Not stated.

verify

Admin

The Docusign MCP toggle, Admin > Integrations > MCP Connections.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Tool permissions

Set in the client. Docusign says the client decides whether tool permissions can be changed.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con1438e5dd-ae84-435f-8b2e-028117782a6d.html&_LANG=enus)

What else it needs

Integration Key (demo) or an approved production key

OAuth redirect URI, if your client asks for one

Perplexity and Slackbot steps are on the [Connect page](/PSA/AI-Cookbook-v3/connect/).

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

Admin, then Integrations, then MCP Connections: set the MCP access toggle and Save. It applies in about 10 minutes. On by default for standard accounts, off for sensitive accounts. The AI platform admin must also allow the tools.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

### Docusign IAM subscription

**Customers:** Workflow Builder and Agreement Manager tools

**Partners and ISVs:** Per customer plan

Without an IAM subscription these tools return an upgrade prompt. eSignature tools need an eSignature plan. CLM-sourced agreements need CLM and IAM.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=ref42cd09eb-6ce7-4866-89b1-171e4a932feb.html&_LANG=enus)

### Approval step

**Customers:** Set tool permissions in your AI assistant. Build your own approval for jobs and custom agents.

**Partners and ISVs:** Build it

Approval is the AI assistant's decision. Docusign marks each tool as read-only or changing, and each platform sets its own permission levels.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con1438e5dd-ae84-435f-8b2e-028117782a6d.html&_LANG=enus)

### Token strategy (OAuth, ACG or JWT)

**Customers:** Refresh logic for unattended jobs

**Partners and ISVs:** Per-customer sign-in

Default lifetime: ACG 8 hours, JWT 1 hour

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Source: /PSA/AI-Cookbook-v3/build/platforms/
