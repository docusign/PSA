[FAQ](/PSA/AI-Cookbook-v3/faq/)[Troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/)[Tool names](/PSA/AI-Cookbook-v3/reference/tools/)

# Tool names

Select a tool name for its details and developer docs. Tools marked **Not the same everywhere** differ by assistant or environment. Access shows whether a tool only reads, or can change data after your approval.

## Authentication

| Tool | Use it for | Access |
| --- | --- | --- |
| Not the same everywhere: Demo accounts only | Interactive sign-in that returns OAuth access tokens. Demo only. | Read only |

## Agreement Manager API

| Tool | Use it for | Access |
| --- | --- | --- |
|  | List Agreement Manager agreements, including CLM-sourced ones, with optional filters. | Read only |
|  | Get the record for one agreement: metadata, status and document links. | Read only |
|  | Count, total and average agreement values, with optional grouping. | Read only |
|  | Returns the filter syntax and fields to use before a filtered getAllAgreements call. | Read only |
|  | Tells the assistant whether a request needs envelopes, agreements, or both. | Read only |

## CLM API

| Tool | Use it for | Access |
| --- | --- | --- |
|  | List CLM workflow definitions for an account. | Read only |
|  | Start a CLM workflow by its definition name. | Writes (with approval) |
|  | Stop (abort) a pending or running CLM workflow instance by workflow INSTANCE ID. | Writes (with approval) |
| Not the same everywhere: Claude only for now | List CLM workflow instances in a CLM account. | Read only |
| Not the same everywhere: Claude only for now | Retrieve one CLM workflow instance: execution status, start/end time, step counts; option to inspect runtime variables. | Read only |
| Not the same everywhere: Claude only for now | Step-by-step activity details plus summary counts (total, failed, waiting); helps find where a workflow is stalled. | Read only |
| Not the same everywhere: Claude only for now | Status, output, start/end timestamps, error codes/messages and execution history for ONE activity. | Read only |
| Not the same everywhere: Claude only for now | List CLM tasks assigned to the logged-in user, ordered by due date (task name, workflow name, due/assigned date, link to open task in CLM). | Read only |
| Not the same everywhere: Claude only for now | Full details of a CLM task: type, step/task name, workflow name, instructions, assignee, available completion options, attached documents. | Read only |
| Not the same everywhere: Claude only for now | Complete a CLM task. | Writes (with approval) |

## Connected fields API

| Tool | Use it for | Access |
| --- | --- | --- |
| Not the same everywhere: Demo accounts only | Retrieve tab groups associated with Connected Fields for an account. | Read only |

## Data Verification (DV) API

| Tool | Use it for | Access |
| --- | --- | --- |
| Not the same everywhere: Demo accounts only | Analyzes templates to identify fields suitable for DV. | Read only |
| Not the same everywhere: Demo accounts only | Clones templates and applies DV field mappings. | Writes (with approval) |
| Not the same everywhere: Demo accounts only | Identifies compatible DV apps based on field types. | Read only |
| Not the same everywhere: Demo accounts only | Installs selected DV applications into the account. | Writes (with approval) |
| Not the same everywhere: Demo accounts only | Generates a plan to prepare templates for DV enablement. | Read only |

## eSignature API

| Tool | Use it for | Access |
| --- | --- | --- |
|  | Create an envelope from a template or a document URL, as a draft or sent. | Writes (with approval) |
| Not the same everywhere: Claude and ChatGPT | Open an upload widget for local documents. The assistant then creates a draft envelope. | Writes (with approval) |
|  | Returns step-by-step orchestration instructions for sending a Docusign envelope for signature. | Read only |
|  | Retrieve detailed information for a specific eSign account. | Read only |
| Not the same everywhere: Demo accounts only | Retrieve details for a specific billing plan ID. | Read only |
| Not the same everywhere: Demo accounts only | Retrieve information about a specific brand. | Read only |
| Not the same everywhere: Demo accounts only | Retrieve list of brands configured for an account. | Read only |
|  | Get status and metadata of a single envelope. | Read only |
|  | List templates, with search and filters. | Read only |
|  | Retrieve detailed information for a specific eSign user. | Read only |
|  | Get profile and account context (name, email, account IDs, organization details) for the authenticated user. | Read only |
|  | Retrieve a list of eSign users for an account with optional filtering. | Read only |
| Not the same everywhere: Demo accounts only | Retrieve billing plans associated with a distributor. | Read only |
|  | Show who has signed or still has to act on an envelope, and their tab values. | Read only |
|  | Search envelopes by date, ID, status, folder, or sender and recipient. | Read only |
|  | Send a reminder to every pending remote recipient on an envelope. | Writes (with approval) |
|  | Change an existing envelope: send a saved draft, void it, purge it, or change its email. | Writes (with approval) |
|  | Add, update or remove recipients on an existing envelope. | Writes (with approval) |

## Workflow Builder API

| Tool | Use it for | Access |
| --- | --- | --- |
|  | Cancel a running workflow instance. | Writes (with approval) |
|  | Retrieve details of a specific workflow instance. | Read only |
|  | List the runs of one Workflow Builder workflow. | Read only |
|  | List Workflow Builder workflows. | Read only |
|  | Get the inputs a Workflow Builder workflow needs before it can start. | Read only |
|  | Pause new instances from being created for a workflow. | Writes (with approval) |
|  | Resume a paused workflow. | Writes (with approval) |
|  | Start a Workflow Builder workflow run. | Writes (with approval) |

## Others

| Tool | Use it for | Access |
| --- | --- | --- |
| Not the same everywhere: Demo accounts only | Search and reason over public Developer Center documentation. | Read only |
| Not the same everywhere: Demo accounts only | Analyze integration patterns and provide upgrade recommendations. | Read only |

Also see [troubleshooting](/PSA/AI-Cookbook-v3/reference/troubleshooting/), or [back to the FAQ](/PSA/AI-Cookbook-v3/faq/).

Source: /PSA/AI-Cookbook-v3/reference/tools/
