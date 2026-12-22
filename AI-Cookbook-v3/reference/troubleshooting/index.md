[FAQ](/PSA/AI-Cookbook-v3/faq/)[Troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/)[Tool names](/PSA/AI-Cookbook-v3/reference/tools/)

# Troubleshooting

Start with what you see. Each row gives the likely cause, the fix, and a link to the step or prompt that helps. **Verify** marks a fix we could not confirm yet.

22 common problems, grouped by where they happen.

## Connecting Docusign

Your assistant shows no Docusign toolsDocumented

**Likely cause.** MCP access is off for the account, the connector is set to Blocked, or new tools are not yet allowed in the assistant.

**Fix.** Ask your Docusign account administrator to set MCP access on at Admin > Integrations > MCP Connections, then Save. It takes about 10 minutes. In your assistant, set the connector to anything except Blocked and allow the Docusign tools.

[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)[Connect your assistant →](/PSA/AI-Cookbook-v3/connect/)

Error: AI assistant access disabledDocumented

**Likely cause.** MCP access is turned off for the account. Existing connections become inactive.

**Fix.** An administrator turns MCP access back on, then the assistant reconnects.

[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)

Error: This integration is not currently approved for use with Docusign MCPDocumented

**Likely cause.** A production Integration Key has not been approved for MCP. Keys with no MCP calls in September 2026 were disabled at GA.

**Fix.** Submit the Integration Key allowlisting form. Only a Docusign administrator can submit it. Demo keys are not affected.

[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)[Custom connectors →](/PSA/AI-Cookbook-v3/connect/)

Copilot used the production connector when you asked for the demoDocumented

**Likely cause.** Copilot can route a request to the wrong connector.

**Fix.** Check which connector Copilot used before you act on the answer. Name the connector in the prompt, for example: Call the Docusign MCP demo server. If it still picks the wrong one, disconnect the other connector.

[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-6966.html&_LANG=enus)[Microsoft 365 Copilot →](/PSA/AI-Cookbook-v3/connect/)

Cannot find the Docusign connector in your assistant's listverify

**Likely cause.** The connector is not available for that assistant or edition, or the platform admin has not allowed it.

**Fix.** Check the connector list on the Connect page. Gemini Enterprise needs a Docusign data store created by an administrator in Google Cloud. Ask your platform administrator to allow it.

[Connectors on the MCP page →](/PSA/AI-Cookbook-v3/connect/)

## Plans and tools

Workflow and Agreement Manager tools return an upgrade promptDocumented

**Likely cause.** Your Docusign account has no IAM subscription. eSignature tools work on an eSignature plan.

**Fix.** Check your plan. Workflow Builder and Agreement Manager tools need an active IAM subscription.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)[Plans on the FAQ →](/PSA/AI-Cookbook-v3/faq/)

A tool is missing in one assistant but works in anotherDocumented

**Likely cause.** Tools can appear at different times in different connectors. Demo-only tools do not appear on production.

**Fix.** Check the tool's entry in the tool names page. A tool marked Not the same everywhere is limited to some assistants or to demo accounts.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)[Tool names →](/PSA/AI-Cookbook-v3/reference/tools/)

The file upload option is missingDocumented

**Likely cause.** The upload widget currently works in Claude and ChatGPT only.

**Fix.** Use Claude or ChatGPT for local files. In other assistants, paste a document link instead.

[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con0fca1485-bf4d-461b-b109-a406e376e655.html&_LANG=enus)

The assistant says it cannot find a tool you expectedDocumented

**Likely cause.** The tool is demo-only (for example searchDocusignDocs or getBrands) or Claude-only (the CLM task tools).

**Fix.** Check the tool's entry in the tool names page, and run the task in an assistant or environment that has it.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)[Tool names →](/PSA/AI-Cookbook-v3/reference/tools/)

## Results that look wrong or incomplete

Results are partial, or a count is too lowDocumented

**Likely cause.** Agreement lists return up to 20 per page, and envelope lists up to 40. Envelope lists have no total.

**Fix.** Ask for the next page, narrow the question with a date range, status or customer, and check that the answer says it is partial.

[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)[Use cases →](/PSA/AI-Cookbook-v3/use-cases/)

Envelope search finds nothing, or the wrong envelopesDocumented

**Likely cause.** Envelope search is not fuzzy or semantic. A broad word such as account matches too much.

**Fix.** Use the exact subject text, and add a date range or the recipient's email.

[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)

A date filter on created dates returns an errorverify

**Likely cause.** The filter used created\_at. Use metadata/created\_at.

**Fix.** Filter with metadata/created\_at. Docusign has reported this as a known issue, so check it is resolved.

An agreement is shown as not expired when it has expiredverify

**Likely cause.** The agreement details can return a wrong expiry flag.

**Fix.** Read the expiration date from the provisions instead of the expiry flag. Docusign has reported this as a known issue, so check it is resolved.

Clause wording or document text is missingDocumented

**Likely cause.** The tools return metadata and links, not clause wording or document text.

**Fix.** Open the document link in Docusign to read the clause. The assistant can list the recorded custom provisions and their values.

[Source](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)

The signed PDF cannot be shown in the chatDocumented

**Likely cause.** The assistant cannot render or bulk-download a document.

**Fix.** Use the document link from the agreement details, and open it in Docusign.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)

## Drafts, sends and reminders

A second envelope was created when you asked to send a draftDocumented

**Likely cause.** The assistant called createEnvelope with status sent, instead of updating the draft.

**Fix.** Ask the assistant to send the existing draft with updateEnvelope and status sent. Check Docusign for duplicates, and void the extra one.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)

A reminder went to everyone, not just one signerDocumented

**Likely cause.** sendReminder reminds every pending remote recipient on the envelope. It cannot target one signer.

**Fix.** Check who is pending with listRecipients before you send, and tell the assistant to wait for your yes. Embedded signers are not reminded.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)[Chase stalled signatures →](/PSA/AI-Cookbook-v3/prompts/account-executive/#account-executive-chase-stalled-signatures)

The assistant offers to void or change an envelope and you did not askDocumented

**Likely cause.** Changing an envelope is a write action, so the assistant must ask first.

**Fix.** Say no. Every change waits for your yes.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)

## Workflows and skills

A workflow is not listedDocumented

**Likely cause.** Only workflows that are active or paused are listed, and only workflows whose start method is From an API call can be started.

**Fix.** Set the workflow's start method to From an API call, and make sure it is active.

[Source](https://developers.docusign.com/platform/mcp-server/mcp-tools)

A workflow says it started but did not runverify

**Likely cause.** The trigger inputs did not match the workflow's required fields.

**Fix.** Check the required inputs with getWorkflowTriggerRequirements, then start it again. Check the run in Workflow Builder.

The skill does not appear in your assistantverify

**Likely cause.** Skill upload is not available on every plan, or the folder or file name is wrong.

**Fix.** Check your plan supports skills, that the folder has the same name as the skill, and that the file is named SKILL.md. Claude's article writes skill.md in lowercase, so check the case.

[Skills →](/PSA/AI-Cookbook-v3/skills/)

The skill ignores the approval stepDocumented

**Likely cause.** The skill was copied without the approval line, or the assistant is not reading the rules.

**Fix.** Paste the full docusign-agreements rules into the assistant's instructions, and keep the approval line.

[Core skill →](/PSA/AI-Cookbook-v3/skills/docusign-agreements/)

Source: /PSA/AI-Cookbook-v3/reference/troubleshooting/
