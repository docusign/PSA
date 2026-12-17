# FAQ

Answers you can check. Each set-up answer links to its source, and anything we could not confirm is marked **verify**.

Plans and skills

Which plan do I need for each assistant?

Claude: Skills: Free, Pro, Max, Ultra, Team and Enterprise. Code execution must be on.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

ChatGPT: Projects are listed for Free, Go, Plus, Pro, Business, Enterprise and Edu. Check your plan shows Projects.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

Microsoft Copilot (Copilot Studio): A Microsoft Copilot Studio plan is required. The tier is not stated.

Documented[Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

Gemini: Gemini Enterprise plan or edition: not stated in the sources we could open.

verify

GitHub Copilot: Copilot plan: not stated in the sources we could open.

verify[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

Other: Plan requirements depend on the client. Docusign does not state them for generic clients.

verify[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Plans for the Docusign connector itself are often not stated in Docusign's docs. Check your assistant's plan page before you rely on it.

Do ChatGPT and Microsoft Copilot Studio take skills?

**ChatGPT:** a skill upload is not confirmed in the sources we could open. Paste the docusign-agreements body into Project instructions. verify

**Microsoft Copilot Studio:** a skill upload is not confirmed. Paste the body into the agent's Instructions. verify

Claude has a documented skill upload, and GitHub Copilot reads skill folders. [See the skills](/PSA/AI-Cookbook-v3/skills/).

How do I install the core docusign-agreements skill?

Pick your assistant in the bar at the top, then follow its steps. Short version:

Claude: Upload: Plugins > Add > Upload plugin. If you see Customize in the sidebar, use Customize > Skills > + > + Create skill > Upload a skill.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

ChatGPT: Project instructions: open the project, then ... > Project settings > Instructions. A skill upload menu is not confirmed.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

Microsoft Copilot Studio: Agent Overview page > Instructions > Edit. A skill upload menu is not confirmed.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions)

GitHub Copilot: put the folder under .github/skills, with SKILL.md inside. The filename is verify.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

[Open docusign-agreements and copy SKILL.md →](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

Prompts, drafts and approvals

What do I do when a prompt returns partial data?

Docusign's docs say a single Agreement Manager request cannot retrieve the whole set of agreements, so a result can cover only part of it. Envelope search is not fuzzy or semantic, so results can also be incomplete.

1

Read the answer for a "partial" or "missing" note. The skill rules tell the assistant to say so.

Documented[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)

2

Narrow the question: add a customer, a date range, a status or an agreement type, then ask again.

Documented[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)

3

Check high-stakes figures against Docusign before you act.

How are drafts created, and why does nothing send?

The core skill saves a draft with `createEnvelope` and status `created`. It never uses a send path for a draft. Before any send, reminder, trigger or change, the skill shows what will happen and waits for your yes. The approval line is the same in every prompt and skill: _"Confirm with me before you send, remind, trigger or change anything."_

1

Docusign lists createEnvelope as "Builds a new envelope". Docusign does not say on that page that status created saves a draft.

verify[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)

2

Check your first draft in Docusign before you trust the flow.

Does it invent numbers or dates?

No. Every prompt and skill says to label missing values rather than guess. Check high-stakes figures against Docusign before you act.

What can it see?

Only what your Docusign user can see. The connector acts as you. Admins can turn MCP access on or off for the account, but cannot restrict read and write tools by user group. [Docusign limitations](https://developers.docusign.com/platform/mcp-server/limitations-workarounds).

Is this legal advice?

No. The prompts summarize agreements and flag differences. Legal decisions stay with your legal team.

Does it work in other languages?

The MCP server is released in English, and its apps interface is English only. Docusign says quality in other languages depends on the assistant, and customers should check other languages themselves. [Docusign limitations](https://developers.docusign.com/platform/mcp-server/limitations-workarounds).

Where does my data live?

Regional hosting in the US, EU, Australia, Canada and Japan is reported. We could not find it in Docusign's MCP docs, so verify it before you promise a region. Once data reaches your AI tool, that tool's data terms apply.

Microsoft Copilot Studio, step by step

How do I connect Docusign to Microsoft Copilot Studio?

Use the Docusign demo steps for a test agent, or the production connector for a live account. The menu names come from the sources in each step.

1

Demo: sign in to Copilot Studio, then Agents > New agent. Open the agent's three-dot menu > Settings > AI & behaviour > Orchestration, turn on Allow other agents to connect, then Done.

Documented[Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

2

On the agent's Tools page, select + and filter by Model Context Protocol. Pick Docusign MCP Server, select Not Connected > Create new connection, then Allow Access, then Add.

Documented[Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

3

Or, in Copilot Studio's own wizard: Tools > Add a tool > New tool > Model Context Protocol. Enter the server name, description and Server URL, then choose the authentication type.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)

4

Save, then Publish.

Documented[Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

Which file do I paste into Copilot Studio?

Open the docusign-agreements skill, select **Copy SKILL.md**, then remove the front matter: the lines between the two `---` markers at the top. Paste the rest into the agent's Instructions.

1

Agent Overview page > Instructions > Edit. Paste the body of docusign-agreements, without the front matter.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions)

2

Settings > Generative AI > Orchestration: set Use generative AI orchestration for your agent's responses? to Yes. Docusign's page uses the label AI & behaviour > Orchestration, so confirm the label in your tenant.

reported[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)

3

Test in the Preview or test pane with the activity map open. The tools/call label is not confirmed in the docs.

verify[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)

4

Add the agent to Microsoft Teams or Microsoft 365 Copilot: verify.

verify

Reference

[Tool names](/PSA/AI-Cookbook-v3/reference/tools/) · [Troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/)

Source: /PSA/AI-Cookbook-v3/faq/
