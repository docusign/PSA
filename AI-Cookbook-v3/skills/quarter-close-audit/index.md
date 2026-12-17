QA

# quarter-close-audit

Finance and RevOpsSkillRead only

Checks that revenue documents are executed before quarter end and reports the gaps.

### Why it is needed

Revenue recognition needs signed paper. Finding gaps in the last week of a quarter is too late.

### Needs

Nothing beyond the Docusign connector

## Steps

1

List order forms and SOWs still open.

2

Match them to executed agreements.

3

Report gaps with names and dates.

## Tools it calls

`getEnvelopes`

Signing status, folders such as waiting\_for\_others, completed and voided

`getAllAgreements`

Agreement terms: expiry, renewal, governing law, payment terms

[All tool names →](/PSA/AI-Cookbook-v3/reference/tools/)

## Install in your assistant

Choose your assistant in the bar above. Install the core skill first.

### Claude

**Takes skills.** Skills are supported. Upload the zipped docusign-agreements folder.

1

Settings > Capabilities: turn on Code execution and file creation (shown as Create and edit files in the newer layout).

Documented[Source](https://support.claude.com/en/articles/12512180-using-skills-in-claude)

2

Zip the quarter-close-audit folder so the folder itself is at the root of the ZIP.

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

In the Instructions field, paste the body of quarter-close-audit, without the front matter (the lines between the --- markers).

Documented[Source](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)

3

Uploading a SKILL.md file: verify. We could not confirm ChatGPT accepts skills.

verify

### Microsoft Copilot (Copilot Studio)

**Pasted instructions.** Skill upload is not confirmed. Paste the skill into the agent's Instructions.

1

Agent Overview page > Instructions > Edit. Paste the body of quarter-close-audit, without the front matter.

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

Paste the body of quarter-close-audit into the agent instructions. Where the instructions field sits: verify.

verify

### GitHub Copilot

**Takes skills.** Agent skills are supported in VS Code agent mode, Visual Studio, JetBrains, the Copilot CLI and the Copilot app.

1

Create a folder named quarter-close-audit under .github/skills in your project. Project skills are read from .github/skills, .claude/skills or .agents/skills.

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

No skill upload is assumed. Paste the body of quarter-close-audit into the client's custom instructions or saved prompt. The exact menu is client-specific: verify.

verify

#### Claude

Listed for this skill.

#### ChatGPT

Listed for this skill.

#### Microsoft Copilot (Copilot Studio)

Listed for this skill.

#### Gemini

Listed for this skill.

#### GitHub Copilot

Not listed for this skill. Verify before use.

#### Other

Not listed for this skill. Verify before use.

SKILL.md

**quarter-close-audit/SKILL.md**

\---
name: quarter-close-audit
description: Checks that revenue documents are executed before quarter end and reports the gaps. Use with the Docusign connector.
---
# quarter-close-audit

Why: Revenue recognition needs signed paper. Finding gaps in the last week of a quarter is too late.

Follows the docusign-agreements rules: read first, save drafts as created, approve before any write.

## Tools
- getEnvelopes
- getAllAgreements

## Steps
1. List order forms and SOWs still open.
2. Match them to executed agreements.
3. Report gaps with names and dates.

## Related Finance and RevOps skills

[terms-outliers](/PSA/AI-Cookbook-v3/skills/terms-outliers/) — Flags agreements with payment terms longer than 45 days.

Source: /PSA/AI-Cookbook-v3/skills/quarter-close-audit/
