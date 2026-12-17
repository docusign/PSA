# Connect Docusign

Your admin turns on MCP access once. Then you add the Docusign connector to your AI tool and run a read-only test.

## Three steps

1

Your Docusign admin turns on MCP access for the account. Admins can turn MCP access on or off. The exact menu path (Admin → Integrations → MCP Connections) is unconfirmed.

verify[Source](https://developers.docusign.com/platform/mcp-server/connectors)

2

Add the Docusign connector in your AI tool: the official connector for production, or a custom connector with your Integration Key for demo. Use the steps for your assistant below.

Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)

3

Run the connector test below and confirm your AI tool shows a Docusign tool call.

## Set up your assistant

Choose your assistant in the bar above to see only its steps.

### Claude

1

Demo or build: Avatar > Settings > Connectors > Add. Name it, enter https://mcp-d.docusign.com/mcp as the server URL, choose Continue, then Continue anyway.

Documented[Source](https://developers.docusign.com/platform/mcp-server/anthropic-claude)

2

Under OAuth client, choose Use your own OAuth client. Enter your Integration Key as the OAuth client ID and the client secret. Select Add, then Connect, then Allow Access.

Documented[Source](https://developers.docusign.com/platform/mcp-server/anthropic-claude)

3

In Docusign Apps and Keys, add the redirect URIs https://claude.ai/api/mcp/auth\_callback and https://claude.com/api/mcp/auth\_callback.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

4

Production: the official connector. The support article did not load, so its menu clicks are unconfirmed.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con54692874-8229-4739-916f-fdb70778038a.html&_LANG=enus)

### ChatGPT

1

Turn on Developer mode in ChatGPT.

Documented[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)

2

Avatar (bottom left) > Settings > Plugins > Browse plugins > + (New Plugin). Name it, set Connection to https://mcp-d.docusign.com/mcp, and set Authentication to OAuth.

Documented[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)

3

Copy the callback URL from ChatGPT's Advanced OAuth Settings into the redirect URIs in Docusign Apps and Keys. Enter the Integration Key as the OAuth Client ID and the secret as the OAuth Client Secret.

Documented[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)

4

Select I understand and want to continue, then Create. Sign in and select Allow Access.

Documented[Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)

5

Enable the Docusign app: this step is not in Docusign's ChatGPT page. The official connector article did not load.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=on203761d9-ec8f-4767-b84c-08fa72a1a49d.html&_LANG=enus)

### Microsoft Copilot (Copilot Studio)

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

### Gemini

1

Official connector for production. The Docusign support article for Gemini Enterprise did not load, so its steps are unconfirmed.

verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con7d418007-d283-41eb-8ea6-6d28e80c161d.html&_LANG=enus)

2

Custom connector: not available for Gemini Enterprise, per Docusign's connector table.

Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)

### GitHub Copilot

1

In VS Code, open the Command Palette and run MCP: Add Server.

Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)

2

Choose the HTTP protocol. Enter the server URL https://mcp-d.docusign.com/mcp and press Enter.

Documented[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)

3

Choose Global or Workspace as the configuration target. The config file path is not stated.

verify[Source](https://developers.docusign.com/platform/mcp-server/github-copilot)

### Other

1

Resource URL: https://mcp-d.docusign.com/mcp. Authorization server base URL: https://mcp-d.docusign.com.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

2

Authentication URL: https://account-d.docusign.com/oauth/auth. Token URL: https://account-d.docusign.com/oauth/token. Client ID: your Integration Key.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

3

Production: OAuth with the scopes you need, an Integration Key approved for production, and a review of how your tool stores and processes Docusign data.

Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)

### Perplexity

1

Perplexity Pro or Perplexity Max account, per Docusign's page.

Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)

2

Docusign: Apps and Keys > Add App and Integration Key. Copy the Integration Key, select Add Secret Key, and add redirect URIs https://www.perplexity.ai/rest/connections/oauth\_callback and https://enterprise.perplexity.ai/rest/connections/oauth\_callback.

Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)

3

Perplexity: Avatar > All Settings > Computer > Connectors > Custom connector > + Add MCP connector. Enter the MCP Server URL https://mcp-d.docusign.com/mcp, open Advanced, set Authentication to OAuth, and enter the Integration Key as Client ID and the secret as Client Secret.

Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)

4

Set Transport to Streamable HTTP and Network access to Public, then Add. Add the connector from the Connectors search, and sign in to Docusign when asked.

Documented[Source](https://developers.docusign.com/platform/mcp-server/perplexity)

5

Saved instruction: Perplexity has no confirmed saved-prompt menu. Paste the compact instruction into a new chat, then confirm where to save it.

verify

### Slackbot

1

Docusign developer account (demo). Plan tiers are not stated. Production: see the Docusign support article.

Documented[Source](https://developers.docusign.com/platform/mcp-server/slackbot)

2

Docusign demo: Apps and Keys > Add App and Integration Key. Copy the Integration Key and secret, then add the redirect URI https://oauth2.slack.com/external/auth/callback.

Documented[Source](https://developers.docusign.com/platform/mcp-server/slackbot)

3

Slack API (api.slack.com/apps): Create New App > Blank app. Under OAuth & Permissions, add the Bot Token Scope mcp:connect. Under MCP Servers > Get Started, enter https://mcp-d.docusign.com/mcp and Manual OAuth values, then Save.

Documented[Source](https://developers.docusign.com/platform/mcp-server/slackbot)

4

Slack workspace: Agents & apps > Slackbot > Apps > Manage apps, then add the Docusign connector and Allow Access.

Documented[Source](https://developers.docusign.com/platform/mcp-server/slackbot)

5

Saved instruction or channel instruction: not stated by Docusign. Verify before use.

verify

## Endpoints

Production endpoint: https://mcp.docusign.com/mcp. Use the official connector for live accounts.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Demo and build endpoint: https://mcp-d.docusign.com/mcp. Custom connector with your Integration Key. Test data only.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Custom connectors for production need OAuth with the right scopes, an Integration Key approved for production, and a review of how your tool handles Docusign data.

Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)

## Where Docusign connects today

| Platform | Official connector | Custom connector | Plan |
| --- | --- | --- | --- |
| **Claude** | Yes | Yes | Connector plan not stated verify [Source](https://developers.docusign.com/platform/mcp-server/anthropic-claude) |
| **ChatGPT** | Yes | Yes (Developer mode) | Connector plan not stated verify [Source](https://developers.docusign.com/platform/mcp-server/openai-chatgpt) |
| **Microsoft Copilot Studio** | Yes | Yes | A Copilot Studio plan, tier not stated Documented [Source](https://developers.docusign.com/platform/mcp-server/microsoft-copilot) |
| **Gemini Enterprise** | Yes | No | Edition not stated verify [Source](https://developers.docusign.com/platform/mcp-server/connectors) |
| **GitHub Copilot** | No | Yes | Copilot plan not stated verify [Source](https://developers.docusign.com/platform/mcp-server/github-copilot) |
| **Perplexity** | Yes | Yes | Pro or Max for the custom connector Documented [Source](https://developers.docusign.com/platform/mcp-server/perplexity) |
| **Slackbot** | Yes | Yes (demo via a Slack app) | Plan tiers not stated verify [Source](https://developers.docusign.com/platform/mcp-server/slackbot) |
| **Any MCP client** | No | Yes, with your own Integration Key | Depends on the client verify [Source](https://developers.docusign.com/platform/mcp-server/custom-connectors) |

**Labels:** _reported_ means stated by Docusign or a third party but not yet confirmed. _Verify_ means we could not find it, so confirm before relying on it.

**Plan matters.** Docusign Workflow Builder and Docusign Agreement Manager tools need an active IAM subscription (_verify_). CLM-backed queries need an eligible CLM and IAM setup (_verify_). Not yet available for Docusign Government (FedRAMP) (_verify_). The MCP server is released in English, and its apps interface is English only ([Docusign limitations](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)).

## Test the connector

Read only  
**Is Docusign connected? Find out in 30 seconds.**

Run this once before anything else. It only reads, so it is safe on any account.

Use the Docusign connector to list my five most recent envelopes, with status and sent date. Name the Docusign tool you used. Read only: do not send, change or create anything.

**It worked if:** you see a list of your recent envelopes, and your AI tool shows it used a Docusign tool. If your account has no envelopes, the answer says so, and that still proves the connection works. **It did not work if:** no Docusign tool was used. Ask your admin to turn on MCP, or add the Docusign connector in your AI tool, then run it again.

## Go deeper

Official Docusign documentation and blogs. **1P** means Docusign's own AI (Docusign Iris and Agent Studio). **3P** means third-party AI tools that connect through MCP.

[MCP connectors: Connectors](https://developers.docusign.com/platform/mcp-server/connectors)

[MCP connectors: Limitations and workarounds](https://developers.docusign.com/platform/mcp-server/limitations-workarounds)

[Custom connectors: Custom connectors](https://developers.docusign.com/platform/mcp-server/custom-connectors)

[Custom connectors: Authentication and scopes](https://developers.docusign.com/platform/mcp-server/authentication-scopes)

[Tool reference: MCP tools](https://developers.docusign.com/platform/mcp-server/mcp-tools)

[Platform set-up guides: Claude](https://developers.docusign.com/platform/mcp-server/anthropic-claude)

[Platform set-up guides: ChatGPT](https://developers.docusign.com/platform/mcp-server/openai-chatgpt)

[Platform set-up guides: Copilot Studio](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

[Platform set-up guides: GitHub Copilot](https://developers.docusign.com/platform/mcp-server/github-copilot)

[Build agentic agreement workflows](https://www.docusign.com/blog/developers/momentum-26-agentic-agreement-workflows)

[Developer guide to Iris agentic capabilities](https://www.docusign.com/blog/developers/developers-guide-docusign-iris-agentic-capabilities)

[Build agreement agents in Copilot Studio](https://www.docusign.com/blog/build-docusign-agreement-agents-microsoft-copilot-studio)

[MCP Server general availability](https://www.docusign.com/blog/developers/docusign-mcp-server-general-availability)

[MCP Server for legal AI platforms](https://www.docusign.com/blog/developers/docusign-mcp-server-legal-ai-integration)

[Developer guide: Claude connector](https://www.docusign.com/blog/developers/claude-docusign-mcp-connector-guide)

Source: /PSA/AI-Cookbook-v3/connect/
