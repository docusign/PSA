[FAQ](/PSA/AI-Cookbook-v3/faq/)[Troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/)[Tool names](/PSA/AI-Cookbook-v3/reference/tools/)

[**Something not working?** Start with the symptom: connection errors, missing tools, partial results and duplicate drafts.Troubleshooting →](/PSA/AI-Cookbook-v3/reference/troubleshooting/)

# FAQ

Answers you can check. Each set-up answer links to its source. Anything we could not confirm is marked **verify**.

Plans and skills

Which plan do I need for each assistant?

Claude: Skills: Free, Pro, Max, Ultra, Team and Enterprise. Code execution must be on.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

Claude Desktop: Same plans as the web app. Docusign says Pro, Team or Enterprise for the official connector.

verify[Source](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

ChatGPT: Official connector: a ChatGPT account. No tier stated.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)

ChatGPT Desktop: Same account and plan as the web app.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)

Microsoft Copilot Studio: A Microsoft Copilot Studio plan is required. Tier not stated by Docusign.

Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)

Gemini Enterprise: Docusign says: a Google Gemini Enterprise, Premier or Business plan. Google's current editions are Business, Standard, Plus, Pay-as-you-go and Frontline. Confirm with Google.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)

GitHub Copilot: Developer guide only. No official connector. No Copilot plan is stated in the sources.

Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)

Other: Depends on the client. Docusign does not state plan requirements for generic clients.

verify[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Plans for the Docusign connector are often not stated in Docusign's docs. Check your assistant's plan page before you rely on it.

Which assistants take skills, and which take pasted instructions?

Claude (web and desktop): skills, uploaded as a ZIP. Code execution must be on.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

ChatGPT: skills for Business, Enterprise, Healthcare and Edu. Other plans paste the text into Project instructions. The skill file format is not documented.

Documented[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

Microsoft Copilot Studio standard agents: instructions, not skill files.

Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-overview)

Microsoft 365 Copilot Chat: skills with a Premium licence. Basic users cannot use them.

Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)

Microsoft Copilot Cowork: skills, uploaded as SKILL.md or a ZIP.

Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)

GitHub Copilot: skill folders with a SKILL.md file.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

Mistral Vibe: skills under Context > Skills. Gemini Enterprise and Perplexity: not documented.

verify

How do I install the core docusign-agreements skill?

Choose your assistant in the bar at the top. Each set-up below gives the exact steps for it.

[Open docusign-agreements and copy SKILL.md →](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

Prompts, drafts and approvals

What do I do when a prompt returns partial data?

Agreement Manager returns up to 20 agreements per page, and envelope searches return up to 40 with no total. Envelope search is not fuzzy or semantic, so results can be incomplete.

1.  1
    
    Read the answer for a "partial" or "missing" note. The skill rules tell the assistant to say so.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)
    
2.  2
    
    Narrow the question: add a customer, a date range, a status or an agreement type, then ask again.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)
    
3.  3
    
    Check high-stakes figures against Docusign before you act.
    

How are drafts created, and what sends them?

A draft is created with `createEnvelope` and status `created`. To send it, the assistant calls `updateEnvelope` with status `sent`. It never creates a second envelope to send the first one. Every send, reminder, trigger or change waits for your yes.

1.  1
    
    Creating an envelope with status created saves it as a draft. Check your first draft in Docusign before you rely on it.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)
    
2.  2
    
    Sending a draft: updateEnvelope with status sent. Voiding: updateEnvelope with a reason.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)
    

Does it invent numbers or dates?

No. Every prompt and skill says to label missing values rather than guess. Check high-stakes figures against Docusign before you act.

What can it see?

Only what your Docusign user can see. The connector acts as you. Admins can turn MCP access on or off for the account, but cannot restrict read and write tools by user group. [Docusign limitations](https://developers.docusign.com/platform/mcp-server/limitations-workarounds).

Can it read clause wording?

No. Agreement tools return metadata and document links. They do not return clause wording or document text, so the assistant lists recorded custom provisions and their values instead. [Docusign limitations](https://developers.docusign.com/platform/mcp-server/limitations-workarounds).

Is this legal advice?

No. The prompts summarize agreements and flag differences. Legal decisions stay with your legal team.

Does it work in other languages?

The MCP server is released in English, and its apps interface is English only. Docusign says quality in other languages depends on the assistant, and customers should check other languages themselves. [Docusign limitations](https://developers.docusign.com/platform/mcp-server/limitations-workarounds).

Where does my data live?

The MCP Server is deployed in North America, the EU, Australia, Canada and Japan. Requests are routed by location, and data stays at rest in the account's home region. Once data reaches your AI assistant, that assistant's data terms apply.

Set up each assistant

Open an assistant to see its steps. Each one covers the connector, skills, scheduled tasks and approvals, with a source for each step.

Claude

**Skills:** Upload the docusign-agreements skill as a zipped folder. Code execution must be on.

**Connect**

1.  1
    
    Open claude.ai or Claude Desktop. Go to Customize > Connectors, select + and then Browse Connectors.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskaae913c2-c79e-43bd-b32f-f629e5ce358f.html&_LANG=enus)
    
2.  2
    
    Search for Docusign and select + to connect. Sign in to your Docusign production account and select Allow Access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskaae913c2-c79e-43bd-b32f-f629e5ce358f.html&_LANG=enus)
    
3.  3
    
    Test with: List my account information for me.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskaae913c2-c79e-43bd-b32f-f629e5ce358f.html&_LANG=enus)
    
4.  4
    
    Team or Enterprise: an Owner adds the connector for the organisation at Organization settings > Connectors > Browse connectors > Add to your team. Each person still signs in to Docusign themselves.
    
    Documented[Source](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
    

**Install the skill or instructions**

1.  1
    
    Settings > Capabilities: turn on Code execution and file creation.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    
2.  2
    
    Zip the docusign-agreements folder so the folder itself sits at the root of the ZIP.
    
    Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
    
3.  3
    
    Plugins > Add > Upload plugin, or Customize > Skills > + > Create skill > Upload a skill.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    
4.  4
    
    Turn it on under Customize > Skills.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    

Claude Desktop

**Skills:** Same connector and skill steps as the web app.

**Connect**

1.  1
    
    Open Claude Desktop. Go to Customize > Connectors, select + and then Browse Connectors.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskaae913c2-c79e-43bd-b32f-f629e5ce358f.html&_LANG=enus)
    
2.  2
    
    Search for Docusign, select + to connect, sign in to Docusign and select Allow Access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskaae913c2-c79e-43bd-b32f-f629e5ce358f.html&_LANG=enus)
    
3.  3
    
    Connectors are account-level. A connector you add on claude.ai also works in Claude Desktop, and the connection comes from Anthropic's servers.
    
    Documented[Source](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
    
4.  4
    
    Do not use a local config file (claude\_desktop\_config.json) for Docusign. Docusign's connector is a remote connector, added through Customize > Connectors.
    
    Documented[Source](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
    

**Install the skill or instructions**

1.  1
    
    Turn on Code execution and file creation under Settings > Capabilities.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    
2.  2
    
    Zip the docusign-agreements folder and upload it with Plugins > Add > Upload plugin.
    
    Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
    
3.  3
    
    Turn it on under Customize > Skills.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    

ChatGPT

**Skills:** Skills exist in ChatGPT for Business, Enterprise, Healthcare and Edu. For other plans, paste the body into Project instructions.

**Connect**

1.  1
    
    Open the Docusign plugin page in ChatGPT, or go to chatgpt.com and select Plugins in the left menu. Search for Docusign.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)
    
2.  2
    
    Select + Install plugin, enter your Docusign production credentials and select Allow Access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)
    
3.  3
    
    Test in a new chat: List my account information for me.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)
    
4.  4
    
    Demo connector: Avatar > Settings > Plugins > Browse plugins > +. Name it, set Connection to https://mcp-d.docusign.com/mcp, set Authentication to OAuth, and copy the callback URL from Advanced OAuth Settings into your Docusign app.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)
    
5.  5
    
    Enter the Integration Key as the OAuth Client ID and the secret as the OAuth Client Secret. Select I understand and want to continue, then Create, and sign in to Docusign.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)
    
6.  6
    
    Docusign's page says Developer mode must be on. OpenAI's current article says it is not needed for plugins. Check in your workspace.
    
    verify[Source](https://help.openai.com/en/articles/12584461-developer-mode-apps-and-full-mcp-connectors-in-chatgpt-beta)
    

**Install the skill or instructions**

1.  1
    
    Option A, if your plan has skills: Plugins > Skills > Add > Upload from your computer. Choose the docusign-agreements skill.
    
    Documented[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
    
2.  2
    
    Option B, any plan: open or create a project, select ... in the upper right, then Project settings. Paste the body of docusign-agreements into Instructions, without the front matter.
    
    Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)
    
3.  3
    
    Skill file format and size limits are not documented. Check the upload accepts SKILL.md.
    
    verify[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
    

ChatGPT Desktop

**Skills:** Use the official plugin in the desktop app. Create custom connectors on web.

**Connect**

1.  1
    
    Open the ChatGPT desktop app for macOS or Windows. Sign in to the same account you use on web.
    
    Documented[Source](https://help.openai.com/en/articles/20001276)
    
2.  2
    
    Install the official Docusign plugin, or open it from the web. The install steps on desktop are not documented separately.
    
    verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)
    
3.  3
    
    Custom MCP connectors cannot be created in the desktop app. Create them on chatgpt.com, then use them from the account.
    
    Documented[Source](https://help.openai.com/en/articles/12584461-developer-mode-apps-and-full-mcp-connectors-in-chatgpt-beta)
    

**Install the skill or instructions**

1.  1
    
    Create or open a project. Select ... then Project settings, and paste the body of docusign-agreements into Instructions.
    
    Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)
    
2.  2
    
    Skills on desktop are not specified in OpenAI's skills article. Use the web app for skill upload.
    
    verify[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
    

Microsoft Copilot Studio

**Skills:** Standard Copilot Studio agents take instructions, not skill files. Paste the skill text into the agent's instructions.

**Connect**

1.  1
    
    Open Copilot Studio. Go to Agents > + Create blank agent, enter a name and select Create.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)
    
2.  2
    
    Turn on generative orchestration: Settings > Generative AI > Orchestration > Yes. New agents use it by default.
    
    Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)
    
3.  3
    
    Go to Tools > Add a tool, select the Model Context Protocol filter and search for Docusign. Choose Docusign Demo or Docusign Production.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)
    
4.  4
    
    Select Add and configure, sign in to Docusign and select Allow Access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)
    
5.  5
    
    Demo connector: Docusign's developer page also shows Settings > AI & behaviour > Orchestration > Allow other agents to connect. The support article does not mention this, so confirm the label in your tenant.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)
    
6.  6
    
    Save, test in the Test pane with: Can you list the Docusign tools available to me?, then Publish.
    
    Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)
    

**Install the skill or instructions**

1.  1
    
    Overview > Instructions > Edit. Paste the body of docusign-agreements, without the front matter.
    
    Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions)
    
2.  2
    
    Test with the activity map open. The tools/call label is not confirmed.
    
    verify[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)
    
3.  3
    
    Channels tab > Microsoft 365 and Microsoft Teams > Add channel to publish to Teams and Microsoft 365 Copilot.
    
    Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)
    
4.  4
    
    Organisation-wide sharing goes through the admin catalogue approval in Teams.
    
    Documented[Source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)
    

Microsoft 365 Copilot Chat

**Skills:** Skills need a Premium licence. Connect Docusign with Change data sources.

**Connect**

1.  1
    
    Open Microsoft 365 Copilot at copilot.cloud.microsoft. In the chat window, select + > Change data sources.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-6966.html&_LANG=enus)
    
2.  2
    
    Scroll to Docusign MCP (production) or Docusign MCP Demo, and select Connect.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-6966.html&_LANG=enus)
    
3.  3
    
    In the pop-up, select Continue to Docusign MCP, enter your Docusign credentials and select Allow Access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-6966.html&_LANG=enus)
    
4.  4
    
    Connect only one Docusign connector at a time. If Copilot calls the wrong one, name it in the prompt, for example: Call the Docusign MCP demo server.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-6966.html&_LANG=enus)
    
5.  5
    
    Microsoft now describes Plugins in Copilot. The Change data sources path is Docusign's wording, so confirm it in your tenant.
    
    verify[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-plugins)
    

**Install the skill or instructions**

1.  1
    
    Plugins > Add > New skill, or Upload the docusign-agreements skill.
    
    Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)
    
2.  2
    
    Skills need Microsoft 365 Copilot Premium. Not supported with Purview Information Barriers.
    
    Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)
    

Microsoft Copilot Cowork

**Skills:** Cowork takes skills and instructions. Add the Docusign plugin from Plugins, then upload the skill.

**Connect**

1.  1
    
    Open Microsoft Copilot Cowork at copilot.cloud.microsoft. In the left pane, select Plugins.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-7294.html&_LANG=enus)
    
2.  2
    
    Search for Docusign MCP or Docusign MCP Demo, select the plugin, and select Install in the top right.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-7294.html&_LANG=enus)
    
3.  3
    
    Under Connections, select Connect. Enter your Docusign credentials if asked, and allow access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-7294.html&_LANG=enus)
    
4.  4
    
    Each user signs in to Docusign for themselves. Admins cannot sign in on a user's behalf.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-manage-plugins)
    

**Install the skill or instructions**

1.  1
    
    Plugins > Add > Upload, and choose the docusign-agreements skill.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)
    
2.  2
    
    Or create the skill folder in OneDrive at Documents/Cowork/skills/docusign-agreements/SKILL.md.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)
    
3.  3
    
    Share it with Only you, Specific users, or publish it.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)
    

Gemini Enterprise

**Skills:** Use the official connector. Skill upload is not documented. Agent instructions field location is not confirmed.

**Connect**

1.  1
    
    Sign in at gemini.google.com. On the Gemini home page, select Connectors.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)
    
2.  2
    
    Find the Docusign connector and select Authorize. In the pop-up, sign in to your Docusign production account and select Allow Access.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)
    
3.  3
    
    Test with: List my account information for me.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)
    
4.  4
    
    Production only. The connector is not available as a demo connector.
    
    reported[Source](https://developers.docusign.com/platform/mcp-server/connectors)
    
5.  5
    
    Admin step: a Gemini Enterprise admin creates a Docusign data store in the Google Cloud console (Discovery Engine Editor role). Google manages the OAuth app.
    
    Documented[Source](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/docusign/set-up-data-store)
    

**Install the skill or instructions**

1.  1
    
    Connect the Docusign connector to your agent, following the steps above.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)
    
2.  2
    
    Paste the body of docusign-agreements into the agent instructions. The field location is not confirmed.
    
    verify[Source](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/docusign/set-up-data-store)
    

GitHub Copilot

**Skills:** Agent skills are folders with a SKILL.md file, in .github/skills in your project.

**Connect**

1.  1
    
    Create an Integration Key in your developer account. Add redirect URIs http://127.0.0.1:33418 and https://vscode.dev/redirect.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)
    
2.  2
    
    In VS Code, open the Command Palette and run MCP: Add Server.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)
    
3.  3
    
    Choose HTTP, enter https://mcp-d.docusign.com/mcp and press Enter. Enter a server ID such as Docusign-MCP.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)
    
4.  4
    
    Choose Global or Workspace, select Start, then Copy URIs & Proceed. Enter the Integration Key and client secret, select Allow, and sign in to Docusign.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)
    
5.  5
    
    Verify in Copilot Chat: select Configure Tools and confirm the Docusign tools appear.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)
    

**Install the skill or instructions**

1.  1
    
    Create a folder named docusign-agreements under .github/skills in your project.
    
    Documented[Source](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills)
    
2.  2
    
    Put a file named SKILL.md in that folder, with name and description at the top. The name must match the folder name.
    
    Documented[Source](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills)
    
3.  3
    
    In VS Code: Chat: Open Customizations > Skills > New Skill, to create it from the editor.
    
    Documented[Source](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
    

Mistral Vibe

**Skills:** Skills follow the open Agent Skills standard. Add them under Context > Skills.

**Connect**

1.  1
    
    Create an Integration Key in your developer account. Add the redirect URI https://callback.mistral.ai/v1/integrations\_auth/oauth2\_callback.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/mistral-vibe)
    
2.  2
    
    Go to chat.mistral.ai, select Context > Connectors > New connector > + Add custom connector.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/mistral-vibe)
    
3.  3
    
    Enter a title, the server URL (demo: https://mcp-d.docusign.com/mcp, not stated in the guide), and OAuth2.1 with the Integration Key and secret.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/mistral-vibe)
    
4.  4
    
    Select Add connector, sign in to Docusign and select Allow Access. Set each tool to Ask or Allow.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/mistral-vibe)
    

**Install the skill or instructions**

1.  1
    
    Context > Skills > New Skill. Enter a title, a description of when to use it, and the SKILL.md instructions.
    
    Documented[Source](https://docs.mistral.ai/vibe/work/web/skills)
    
2.  2
    
    Create Skill. You can also say "turn this into a Skill" in chat.
    
    Documented[Source](https://docs.mistral.ai/vibe/work/web/skills)
    

Perplexity

**Skills:** Skills and saved instructions are not documented. Use the connector.

**Connect**

1.  1
    
    Official: in Perplexity, select Plugins in the left pane, then Connectors. Search for Docusign and select + Add Connector.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-3611.html&_LANG=enus)
    
2.  2
    
    Sign in to Docusign and select Allow Access for Perplexity. Select Computer and try a prompt.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-3611.html&_LANG=enus)
    
3.  3
    
    Custom (demo): Avatar > All Settings > Computer > Connectors > Custom connector > + Add MCP connector. Enter https://mcp-d.docusign.com/mcp, open Advanced, set Authentication to OAuth, enter the Integration Key and secret, Transport to Streamable HTTP, and Network access to Public.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)
    
4.  4
    
    Add the redirect URIs https://www.perplexity.ai/rest/connections/oauth\_callback and https://enterprise.perplexity.ai/rest/connections/oauth\_callback to your Docusign app.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)
    

**Install the skill or instructions**

1.  1
    
    Skills and saved instructions for Perplexity are not documented. Paste the compact instruction into each chat.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/perplexity)
    

Slackbot

**Skills:** Use the official app from Slack. Skills and scheduled tasks are not documented.

**Connect**

1.  1
    
    Official: in Slack, select More > Tools > Apps. Search for Docusign, select Open App, then Log In and Allow Access for DocuSignBot.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-4130.html&_LANG=enus)
    
2.  2
    
    In Slack, select Apps > Slackbot, select the Apps icon and choose Manage Apps. For the Docusign app, select Connect.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-4130.html&_LANG=enus)
    
3.  3
    
    Select Continue to Docusign, sign in if asked, and select Allow Access. Choose Allow Once or Always Allow when asked to run a tool.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-4130.html&_LANG=enus)
    
4.  4
    
    Custom (demo) uses a Slack API app with the mcp:connect scope. Only if you need your own app.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/slackbot)
    

**Install the skill or instructions**

1.  1
    
    Skills and channel instructions are not documented for Slackbot.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/slackbot)
    

Other

**Skills:** Any other MCP client: add the Docusign connector with its endpoint and paste the instructions if the client has no skill upload.

**Connect**

1.  1
    
    Resource URL: https://mcp-d.docusign.com/mcp (demo). Authorisation server: https://mcp-d.docusign.com.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)
    
2.  2
    
    Authentication URL https://account-d.docusign.com/oauth/auth. Token URL https://account-d.docusign.com/oauth/token. Client ID is your Integration Key.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)
    
3.  3
    
    Production: OAuth with the scopes you need, an Integration Key approved for production, and a review of how your tool stores and processes Docusign data.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)
    

**Install the skill or instructions**

1.  1
    
    Paste the body of docusign-agreements into the client's custom instructions or saved prompt.
    
    verify
    

Reference

[Tool names](/PSA/AI-Cookbook-v3/reference/tools/) · [Troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/)

Source: /PSA/AI-Cookbook-v3/faq/
