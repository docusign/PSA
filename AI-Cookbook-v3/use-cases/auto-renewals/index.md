Procurement managerRead only

# Catch auto-renewals before the notice window closes

List agreements that auto-renew soon, with the notice date worked out for each.

## The problem

Missed notice windows lock in renewals for another term.

## How it runs

1.  1
    
    Run the auto-renewals prompt, or the renewal-radar skill. If your assistant has scheduled tasks, run it every week.
    
2.  2
    
    The assistant reads the allowed filter fields, then filters agreements by renewal type and an expiration date range.
    
3.  3
    
    It works out each notice date as the expiration date minus the notice period, and says that the date is calculated.
    
4.  4
    
    It flags any notice window that has already opened and returns a table sorted by renewal date.
    

## What you get

A table sorted by renewal date, with the notice date worked out for each.

## Use these prompts

[Read only**Auto-renewals in the next 90 days**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/procurement-manager/#procurement-manager-auto-renewals-in-the-next-90-days)[Read only**Renewal and price terms**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/procurement-manager/#procurement-manager-2-1)

## Or run these skills

[Read only**renewal-radar**Open the skill →](/PSA/AI-Cookbook-v3/skills/renewal-radar/)

## What you need

The Docusign connector in your assistant

A Docusign IAM subscription, for Agreement Manager tools

Scheduled tasks in your assistant, for weekly runs

## What the tools cannot do

A notice date is not stored on the agreement. It is calculated, so check it against the contract.

Sorting applies to the page of results the assistant has, not the whole account.

Source: /PSA/AI-Cookbook-v3/use-cases/auto-renewals/
