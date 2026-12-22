CI

# contract-intake

LegalSkillWrites (with approval)

Turns a contract request into the right CLM workflow with the required inputs.

### Why it is needed

Intake is where contract requests stall. A standard starter removes back-and-forth.

### Needs

CLM workflows (CLM and IAM setup).

Your approval for every write.

## Steps

1.  1
    
    Identify the contract type.
    
2.  2
    
    List CLM workflows and pick the match.
    
3.  3
    
    Ask for each input. The inputs a CLM workflow needs are not published, so do not guess them. Resolve documents from existing agreements.
    
4.  4
    
    Start after approval.
    

## Tools it calls

List CLM workflow definitions for an account.

Start a CLM workflow by its definition name.

List Agreement Manager agreements, including CLM-sourced ones, with optional filters.

[All tool names →](/PSA/AI-Cookbook-v3/reference/tools/)

## Install in your assistant

Choose your assistant in the bar above. Install the core skill first.

ClaudeUpload the docusign-agreements skill as a zipped folder. Code execution must be on.

**Takes skills.** Upload the docusign-agreements skill as a zipped folder. Code execution must be on.

1.  1
    
    Settings > Capabilities: turn on Code execution and file creation.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    
2.  2
    
    Zip the contract-intake folder so the folder itself sits at the root of the ZIP.
    
    Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
    
3.  3
    
    Plugins > Add > Upload plugin, or Customize > Skills > + > Create skill > Upload a skill.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    
4.  4
    
    Turn it on under Customize > Skills.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    

Claude DesktopSame connector and skill steps as the web app.

**Takes skills.** Same connector and skill steps as the web app.

1.  1
    
    Turn on Code execution and file creation under Settings > Capabilities.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    
2.  2
    
    Zip the contract-intake folder and upload it with Plugins > Add > Upload plugin.
    
    Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
    
3.  3
    
    Turn it on under Customize > Skills.
    
    Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
    

ChatGPTSkills exist in ChatGPT for Business, Enterprise, Healthcare and Edu. For other plans, paste the body into Project instructions.

**Takes skills.** Skills exist in ChatGPT for Business, Enterprise, Healthcare and Edu. For other plans, paste the body into Project instructions.

1.  1
    
    Option A, if your plan has skills: Plugins > Skills > Add > Upload from your computer. Choose the contract-intake skill.
    
    Documented[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
    
2.  2
    
    Option B, any plan: open or create a project, select ... in the upper right, then Project settings. Paste the body of contract-intake into Instructions, without the front matter.
    
    Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)
    
3.  3
    
    Skill file format and size limits are not documented. Check the upload accepts SKILL.md.
    
    verify[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
    

ChatGPT DesktopUse the official plugin in the desktop app. Create custom connectors on web.

**Takes skills.** Use the official plugin in the desktop app. Create custom connectors on web.

1.  1
    
    Create or open a project. Select ... then Project settings, and paste the body of contract-intake into Instructions.
    
    Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)
    
2.  2
    
    Skills on desktop are not specified in OpenAI's skills article. Use the web app for skill upload.
    
    verify[Source](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
    

Microsoft Copilot StudioStandard Copilot Studio agents take instructions, not skill files. Paste the skill text into the agent's instructions.

**Pasted instructions.** Standard Copilot Studio agents take instructions, not skill files. Paste the skill text into the agent's instructions.

1.  1
    
    Overview > Instructions > Edit. Paste the body of contract-intake, without the front matter.
    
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
    

Microsoft 365 Copilot ChatSkills need a Premium licence. Connect Docusign with Change data sources.

**Takes skills.** Skills need a Premium licence. Connect Docusign with Change data sources.

1.  1
    
    Plugins > Add > New skill, or Upload the contract-intake skill.
    
    Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)
    
2.  2
    
    Skills need Microsoft 365 Copilot Premium. Not supported with Purview Information Barriers.
    
    Documented[Source](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)
    

Microsoft Copilot CoworkCowork takes skills and instructions. Add the Docusign plugin from Plugins, then upload the skill.

**Takes skills.** Cowork takes skills and instructions. Add the Docusign plugin from Plugins, then upload the skill.

1.  1
    
    Plugins > Add > Upload, and choose the contract-intake skill.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)
    
2.  2
    
    Or create the skill folder in OneDrive at Documents/Cowork/skills/contract-intake/SKILL.md.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)
    
3.  3
    
    Share it with Only you, Specific users, or publish it.
    
    Documented[Source](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize)
    

Gemini EnterpriseUse the official connector. Skill upload is not documented. Agent instructions field location is not confirmed.

**Pasted instructions.** Use the official connector. Skill upload is not documented. Agent instructions field location is not confirmed.

1.  1
    
    Connect the Docusign connector to your agent, following the steps above.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tskf30f06be-3dc2-4fe1-ba02-555c2a21a211.html&_LANG=enus)
    
2.  2
    
    Paste the body of contract-intake into the agent instructions. The field location is not confirmed.
    
    verify[Source](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/docusign/set-up-data-store)
    

GitHub CopilotAgent skills are folders with a SKILL.md file, in .github/skills in your project.

**Takes skills.** Agent skills are folders with a SKILL.md file, in .github/skills in your project.

1.  1
    
    Create a folder named contract-intake under .github/skills in your project.
    
    Documented[Source](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills)
    
2.  2
    
    Put a file named SKILL.md in that folder, with name and description at the top. The name must match the folder name.
    
    Documented[Source](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills)
    
3.  3
    
    In VS Code: Chat: Open Customizations > Skills > New Skill, to create it from the editor.
    
    Documented[Source](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
    

Mistral VibeSkills follow the open Agent Skills standard. Add them under Context > Skills.

**Takes skills.** Skills follow the open Agent Skills standard. Add them under Context > Skills.

1.  1
    
    Context > Skills > New Skill. Enter a title, a description of when to use it, and the SKILL.md instructions.
    
    Documented[Source](https://docs.mistral.ai/vibe/work/web/skills)
    
2.  2
    
    Create Skill. You can also say "turn this into a Skill" in chat.
    
    Documented[Source](https://docs.mistral.ai/vibe/work/web/skills)
    

PerplexitySkills and saved instructions are not documented. Use the connector.

**Pasted instructions.** Skills and saved instructions are not documented. Use the connector.

1.  1
    
    Skills and saved instructions for Perplexity are not documented. Paste the compact instruction into each chat.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/perplexity)
    

SlackbotUse the official app from Slack. Skills and scheduled tasks are not documented.

**Pasted instructions.** Use the official app from Slack. Skills and scheduled tasks are not documented.

1.  1
    
    Skills and channel instructions are not documented for Slackbot.
    
    verify[Source](https://developers.docusign.com/platform/mcp-server/slackbot)
    

OtherAny other MCP client: add the Docusign connector with its endpoint and paste the instructions if the client has no skill upload.

**Pasted instructions.** Any other MCP client: add the Docusign connector with its endpoint and paste the instructions if the client has no skill upload.

1.  1
    
    Paste the body of contract-intake into the client's custom instructions or saved prompt.
    
    verify
    

**Listed for:** Claude, Claude Desktop, Microsoft Copilot Studio, Microsoft 365 Copilot Chat, Microsoft Copilot Cowork.  
**Not listed:** ChatGPT, ChatGPT Desktop, Gemini Enterprise, GitHub Copilot, Mistral Vibe, Perplexity, Slackbot, Other. Verify before use.

SKILL.md

**contract-intake/SKILL.md**

\---
name: contract-intake
description: Turns a contract request into the right CLM workflow with the required inputs. Use with the Docusign connector.
---
# contract-intake

Why: Intake is where contract requests stall. A standard starter removes back-and-forth.

Follows the docusign-agreements rules: read first, save drafts as created, approve before any write.

## Tools
- getClmWorkflowDefinitions
- startClmWorkflow
- getAllAgreements

## Steps
1. Identify the contract type.
2. List CLM workflows and pick the match.
3. Ask for each input. The inputs a CLM workflow needs are not published, so do not guess them. Resolve documents from existing agreements.
4. Start after approval.

## Related Legal skills

[provision-sweep](/PSA/AI-Cookbook-v3/skills/provision-sweep/) — Finds agreements by governing law, term or custom provision and flags partial results.

[expiry-digest](/PSA/AI-Cookbook-v3/skills/expiry-digest/) — Monthly digest of agreements expiring in the next 120 days, grouped by month, with the top three to review.

Source: /PSA/AI-Cookbook-v3/skills/contract-intake/
