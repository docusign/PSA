HR operationsWrites (with approval)

# Get new-hire paperwork moving

See who is holding onboarding packets, chase policy acknowledgements, and start the onboarding workflow.

## The problem

Packets stall, and nobody knows who is holding them.

## How it runs

1.  1
    
    Run the onboarding status board prompt with the exact subject text your packets use. The assistant lists onboarding envelopes and who has not signed.
    
2.  2
    
    Use policy-ack-tracker to find unsigned policy acknowledgements, grouped by recipient, with reminders drafted but not sent.
    
3.  3
    
    To start onboarding, use onboarding-orchestrator. It lists your Workflow Builder workflows and shows the inputs the onboarding one needs.
    
4.  4
    
    You confirm every input. The assistant then starts the workflow with a name for the run, only after your approval.
    
5.  5
    
    It checks the packet again and reports who still needs to sign.
    

## What you get

Who needs to sign, and for how long. The workflow started once you approved it.

## Use these prompts

[Read only**Onboarding status board**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/hr-operations/#hr-operations-onboarding-status-board)[Read only**Policy acknowledgements not yet signed**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/hr-operations/#hr-operations-policy-acknowledgements-not-yet-signed)[Writes (with approval)**Start the onboarding workflow**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/hr-operations/#hr-operations-start-the-onboarding-workflow)

## Or run these skills

[Writes (with approval)**onboarding-orchestrator**Open the skill →](/PSA/AI-Cookbook-v3/skills/onboarding-orchestrator/)[Read only**policy-ack-tracker**Open the skill →](/PSA/AI-Cookbook-v3/skills/policy-ack-tracker/)

## What you need

The Docusign connector in your assistant

A Docusign IAM subscription, for Workflow Builder

An onboarding workflow whose start method is From an API call

## What the tools cannot do

Envelope search is not fuzzy. Give the exact subject text.

No tool returns a manager or org chart, so results group by recipient, not manager.

Source: /PSA/AI-Cookbook-v3/use-cases/new-hire-paperwork/
