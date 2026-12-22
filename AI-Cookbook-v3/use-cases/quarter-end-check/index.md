Finance and revenue opsRead only

# Quarter-end: nothing signed is missing

Match open order forms and SOWs against executed agreements before the quarter closes.

## The problem

Revenue documents still open at quarter end delay recognition.

## How it runs

1.  1
    
    Run the signed-this-quarter prompt. The assistant lists agreements that are complete, executed since the date you give.
    
2.  2
    
    Run the revenue-documents prompt to list order forms and SOWs still waiting on signers, using exact subject text.
    
3.  3
    
    Use quarter-close-audit to match the open documents against the executed agreements.
    
4.  4
    
    It reports gaps with names and dates.
    

## What you get

Open order forms and SOWs, matched to executed agreements.

## Use these prompts

[Read only**Signed this quarter**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/finance-and-revenue-ops/#finance-and-revenue-ops-signed-this-quarter)[Read only**Revenue documents waiting on signers**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/finance-and-revenue-ops/#finance-and-revenue-ops-revenue-documents-waiting-on-signers)

## Or run these skills

[Read only**quarter-close-audit**Open the skill →](/PSA/AI-Cookbook-v3/skills/quarter-close-audit/)

## What you need

The Docusign connector in your assistant

A Docusign IAM subscription, for the agreement list

## What the tools cannot do

Agreement lists return up to 20 per page and envelopes up to 40, so a total can be partial. The assistant should say when it is.

A counting tool for agreements exists, but it is not visible to every integration key.

Source: /PSA/AI-Cookbook-v3/use-cases/quarter-end-check/
