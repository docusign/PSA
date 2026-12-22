CX and FINS operationsRead only

# Spot stuck account updates early

Group account-update envelopes by step and days outstanding, and flag anything over five days.

## The problem

Account updates are time-bound. Stuck steps cost customers their service.

## How it runs

1.  1
    
    Run the stuck-updates prompt with the subject text your account updates use.
    
2.  2
    
    The assistant lists envelopes from the last 30 days that are still waiting.
    
3.  3
    
    It checks each one's recipients to see who holds it, then groups by step and days outstanding.
    
4.  4
    
    It flags anything over five days. It does not contact customers.
    

## What you get

Stuck steps grouped by who holds them.

## Use these prompts

[Read only**Account-update envelopes stuck**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/cx-and-fins-operations/#cx-and-fins-operations-account-update-envelopes-stuck)[Read only**Account-opening packets with missing fields**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/cx-and-fins-operations/#cx-and-fins-operations-account-opening-packets-with-missing-fields)

## Or run these skills

[Read only**account-update-tracker**Open the skill →](/PSA/AI-Cookbook-v3/skills/account-update-tracker/)

## What you need

The Docusign connector in your assistant

## What the tools cannot do

Envelope search is not fuzzy. A broad word such as account returns too much, so use exact subject text.

You only see envelopes your Docusign user can see.

Source: /PSA/AI-Cookbook-v3/use-cases/stuck-account-updates/
