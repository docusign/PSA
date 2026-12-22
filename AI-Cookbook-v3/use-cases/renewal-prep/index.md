Account executiveRead only

# Renewal prep in one brief

Get a customer's terms, dates and renewal type in one answer before the call.

## The problem

Terms, dates and renewal type sit in different contracts. Before a call, that is a lot of digging.

## How it runs

1.  1
    
    Run the renewal prep prompt with the customer's name, or ask the renewal-brief skill.
    
2.  2
    
    The assistant routes the request, lists the customer's agreements in Agreement Manager (up to 20 per page) and opens the details of each.
    
3.  3
    
    It reports type, status, expiration date, renewal type and governing law, and flags anything expiring in the next 120 days.
    
4.  4
    
    Anything missing is labelled as missing. Nothing is guessed.
    

## What you get

One brief with the gaps flagged, ready before the call.

## Use these prompts

[Read only**Renewal prep for an account**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/account-executive/#account-executive-renewal-prep-for-an-account)[Read only**Account renewal view**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/account-executive/#account-executive-1-2)

## Or run these skills

[Read only**renewal-brief**Open the skill →](/PSA/AI-Cookbook-v3/skills/renewal-brief/)

## What you need

The Docusign connector in your assistant

A Docusign IAM subscription, for Agreement Manager tools

## What the tools cannot do

Agreement tools return metadata and document links, not clause text.

Governing law and renewal type are fields in the response. On a large account the list can be partial, and the assistant should say so.

Source: /PSA/AI-Cookbook-v3/use-cases/renewal-prep/
