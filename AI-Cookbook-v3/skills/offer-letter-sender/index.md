OL

# offer-letter-sender

HRSkillWrites (with approval)

Drafts an offer letter from the role template for review before anything is sent.

### Why it is needed

Offer letters are high-stakes. A draft review step prevents wrong salary or start-date errors.

### Needs

Your approval for every write.

## Steps

1

Pick the offer template for the role.

2

Fill required fields from the candidate record.

3

Save as a draft with status created.

4

Show the summary. Send only on yes.

## Tools it calls

`getTemplates`

Find the template before any send or draft

`createEnvelope`

Build an envelope. The core skill saves drafts with status created

[All tool names →](/PSA/AI-Cookbook-v3/reference/tools/)

## Install in your assistant

Choose your assistant in the bar above. Install the core skill first.

### Claude

**Takes skills.** Skills are supported. Upload the zipped docusign-agreements folder.

1

Settings > Capabilities: turn on Code execution and file creation (shown as Create and edit files in the newer layout).

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

2

Zip the offer-letter-sender folder so the folder itself is at the root of the ZIP.

Documented[Source](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

3

Upload: Plugins > Add > Upload plugin. If you see Customize in the sidebar, use Customize > Skills > + > + Create skill > Upload a skill.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

4

Turn the skill on under Customize > Skills.

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

### ChatGPT

**Pasted instructions.** Skill upload is not confirmed. Paste the skill into Project instructions.

1

Create or open a project. Select the more options menu (...) in the upper right, then Project settings.

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

2

In the Instructions field, paste the body of offer-letter-sender, without the front matter (the lines between the --- markers).

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

3

Uploading a SKILL.md file: verify. We could not confirm ChatGPT accepts skills.

verify

### Microsoft Copilot (Copilot Studio)

**Pasted instructions.** Skill upload is not confirmed. Paste the skill into the agent's Instructions.

1

Agent Overview page > Instructions > Edit. Paste the body of offer-letter-sender, without the front matter.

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

### Gemini

**Pasted instructions.** Skill upload is not confirmed for Gemini Enterprise. Paste the instructions into the agent.

1

Add the Docusign connector to the agent. Menu path: verify.

verify

2

Paste the body of offer-letter-sender into the agent instructions. Where the instructions field sits: verify.

verify

### GitHub Copilot

**Takes skills.** Agent skills are supported in VS Code agent mode, Visual Studio, JetBrains, the Copilot CLI and the Copilot app.

1

Create a folder named offer-letter-sender under .github/skills in your project. Project skills are read from .github/skills, .claude/skills or .agents/skills.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

2

Put SKILL.md in that folder. The filename is not named on GitHub's page, so confirm it.

verify[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

3

Personal skills go in ~/.copilot/skills. Use the Workspace or User choice in the Agent Customizations editor.

Documented[Source](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

### Other

**Pasted instructions.** Other MCP clients: use the client's own connector settings, and paste the instructions if it has no skill upload.

1

No skill upload is assumed. Paste the body of offer-letter-sender into the client's custom instructions or saved prompt. The exact menu is client-specific: verify.

verify

#### Claude

Listed for this skill.

#### ChatGPT

Not listed for this skill. Verify before use.

#### Microsoft Copilot (Copilot Studio)

Listed for this skill.

#### Gemini

Not listed for this skill. Verify before use.

#### GitHub Copilot

Not listed for this skill. Verify before use.

#### Other

Not listed for this skill. Verify before use.

SKILL.md

**offer-letter-sender/SKILL.md**

\---
name: offer-letter-sender
description: Drafts an offer letter from the role template for review before anything is sent. Use with the Docusign connector.
---
# offer-letter-sender

Why: Offer letters are high-stakes. A draft review step prevents wrong salary or start-date errors.

Follows the docusign-agreements rules: read first, save drafts as created, approve before any write.

## Tools
- getTemplates
- createEnvelope

## Steps
1. Pick the offer template for the role.
2. Fill required fields from the candidate record.
3. Save as a draft with status created.
4. Show the summary. Send only on yes.

## Related HR skills

[onboarding-orchestrator](/PSA/AI-Cookbook-v3/skills/onboarding-orchestrator/) — Finds the onboarding Workflow Builder workflow, confirms inputs and triggers it after approval. Then tracks packet status.

[policy-ack-tracker](/PSA/AI-Cookbook-v3/skills/policy-ack-tracker/) — Finds policy acknowledgements still unsigned and groups them for a reminder list.

Source: /PSA/AI-Cookbook-v3/skills/offer-letter-sender/
