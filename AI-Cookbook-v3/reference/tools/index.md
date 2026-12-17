# Tool names

Tools the prompts and skills call. Documented means the tool name is on Docusign's [MCP tools page](https://developers.docusign.com/platform/mcp-server/mcp-tools). It does not confirm the gotcha beside it. verify means the name is not on that page.

| Tool | Use it for | Gotcha | Status |
| --- | --- | --- | --- |
| `getEnvelopeVsAgreementSkill` | Route a request to agreements, envelopes or both | Call first, before getAllAgreements or getEnvelopes | Documented |
| `getAgreementFilterSkill` | Exact filter fields and OData syntax | Call before any filtered getAllAgreements | Documented |
| `getAllAgreements` | Agreement terms: expiry, renewal, governing law, payment terms | Filters: eq, gt, ge, lt, le, in, and only. Max 20 per page | Documented |
| `getAgreementDetails` | Full record for one agreement | Needs agreementId | Documented |
| `getEnvelopes` | Signing status, folders such as waiting\_for\_others, completed and voided | Needs from\_date or envelope IDs; defaults to 30 days | Documented |
| `getTemplates` | Find the template before any send or draft | Never assume a template; the user must name it | Documented |
| `createEnvelope` | Build an envelope. The core skill saves drafts with status created | Use status created for drafts; documents cannot be added later | Documented |
| `createEnvelopeFromTemplate` | Template-based envelope that sends to recipients | Not on Docusign tool list. The core skill treats it as a send: verify the name before relying on it | verify |
| `updateEnvelopeRecipients` | Change recipients on an in-flight envelope | Write action; confirm first | Documented |
| `sendReminder` | Reminder to pending remote signers | After approval only; embedded signers are skipped | Documented |
| `listRecipients` | Who still has to act on an envelope | Check before reminders | Documented |
| `getWorkflowsList` | List Workflow Builder workflows (active or paused) | Ask CLM or Workflow Builder first | Documented |
| `getWorkflowTriggerRequirements` | Inputs a Workflow Builder workflow needs | Call before triggerWorkflow | Documented |
| `triggerWorkflow` | Start a Workflow Builder workflow | Only workflows with start method From an API call | Documented |
| `getWorkflowInstancesList` | Status of running Workflow Builder runs | Needs workflowId | Documented |
| `getClmWorkflowDefinitions` | List CLM workflow definitions | CLM only; paged with cursor | Documented |
| `startClmWorkflow` | Start a CLM workflow by name | Exact definition name; documents need an href | Documented |
| `getAccount · getBrands · getUsers` | Admin checks: account, brands, users | Read only | Documented |
| `searchDocusignDocs` | Search Developer Center docs | Public docs | Documented |

Also see [troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/), or [back to the FAQ](/PSA/AI-Cookbook-v3/faq/).

Source: /PSA/AI-Cookbook-v3/reference/tools/
