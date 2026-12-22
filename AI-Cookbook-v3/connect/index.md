# Connect Docusign

Your admin turns on MCP access once. Then you add the Docusign connector to your AI tool and run a read-only test.

## Three steps

1.  1
    
    Your Docusign account administrator turns on MCP access: Admin > Integrations > MCP Connections, set the MCP access toggle, then Save. It takes about 10 minutes to apply.
    
    Documented[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=task-595.html&_LANG=enus)
    
2.  2
    
    Add the Docusign connector in your AI assistant. Use the steps for your assistant below. Production uses the official connector. Demo uses a custom connector with your Integration Key.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)
    
3.  3
    
    Run the connector test below and confirm your assistant shows a Docusign tool call.
    

## Set up your assistant

Each assistant opens its own steps. Choose one in the bar above to open it directly.

Claude4 steps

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
    

Claude Desktop4 steps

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
    

ChatGPT6 steps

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
    

ChatGPT Desktop3 steps

1.  1
    
    Open the ChatGPT desktop app for macOS or Windows. Sign in to the same account you use on web.
    
    Documented[Source](https://help.openai.com/en/articles/20001276)
    
2.  2
    
    Install the official Docusign plugin, or open it from the web. The install steps on desktop are not documented separately.
    
    verify[Source](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tske7df4c60-ed5a-4165-a00c-0d0135c2011b.html&_LANG=enus)
    
3.  3
    
    Custom MCP connectors cannot be created in the desktop app. Create them on chatgpt.com, then use them from the account.
    
    Documented[Source](https://help.openai.com/en/articles/12584461-developer-mode-apps-and-full-mcp-connectors-in-chatgpt-beta)
    

Microsoft Copilot Studio6 steps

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
    

Microsoft 365 Copilot Chat5 steps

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
    

Microsoft Copilot Cowork4 steps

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
    

Gemini Enterprise5 steps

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
    

GitHub Copilot5 steps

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
    

Mistral Vibe4 steps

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
    

Perplexity4 steps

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
    

Slackbot4 steps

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
    

Other3 steps

1.  1
    
    Resource URL: https://mcp-d.docusign.com/mcp (demo). Authorisation server: https://mcp-d.docusign.com.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)
    
2.  2
    
    Authentication URL https://account-d.docusign.com/oauth/auth. Token URL https://account-d.docusign.com/oauth/token. Client ID is your Integration Key.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)
    
3.  3
    
    Production: OAuth with the scopes you need, an Integration Key approved for production, and a review of how your tool stores and processes Docusign data.
    
    Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)
    

## Connectors on the Docusign MCP page

Official connectors are for production accounts. Custom connectors use your own Integration Key, and the demo environment unless your key is approved for production.

| Platform | Official connector | Custom connector | Status |
| --- | --- | --- | --- |
| **Claude** | Yes | Yes | Released. GA 30 Sep 2026. |
| **ChatGPT** | Yes (plugin) | Yes, on web for Business and Enterprise or Edu | Released. GA 30 Sep 2026. |
| **Microsoft Copilot Studio** | Yes (demo and production) | Yes | Released. GA 30 Sep 2026. |
| **Microsoft 365 Copilot Chat and Copilot Cowork** | Yes (one plugin) | No | Released 19 Nov 2026. |
| **Gemini Enterprise** | Yes (production only) | No | Released. GA 30 Sep 2026. |
| **GitHub Copilot** | No | Yes (developer guide, demo) | Developer guide only. |
| **Perplexity** | Yes | Yes | Released. GA 30 Sep 2026. |
| **Slackbot** | Yes | Yes | Released. GA 30 Sep 2026. |
| **Mistral Vibe** | Yes, per Docusign | Yes | Released 14 Dec 2026. Production not confirmed. |
| **Grok and Cursor** | No | Yes (developer guide) | Launch status not confirmed. |
| **Now Assist (ServiceNow)** | \- | \- | Not released. Not listed. |
| **Agentforce, Microsoft Teams, Joule, Meta Muse** | \- | \- | Planned only. |

**Labels:** _reported_ means stated by Docusign or a third party but not yet confirmed. _Verify_ means we could not find it, so confirm before relying on it.

## Endpoints

Production endpoint: https://mcp.docusign.com/mcp. Use the official connector for live accounts.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Demo and build endpoint: https://mcp-d.docusign.com/mcp. Custom connector with your Integration Key. Test data only.

Documented[Source](https://developers.docusign.com/platform/mcp-server/custom-connectors)

Custom connectors for production need OAuth with the right scopes, an Integration Key approved for production, and a review of how your tool handles Docusign data.

Documented[Source](https://developers.docusign.com/platform/mcp-server/connectors)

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
