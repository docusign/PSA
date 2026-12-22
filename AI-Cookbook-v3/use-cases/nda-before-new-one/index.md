Procurement managerWrites (with approval)

# Check for an NDA before sending a new one

Find out whether an NDA already exists for a vendor, and draft one only if it does not.

## The problem

Duplicate NDAs waste legal time and slow vendor onboarding.

## How it runs

1.  1
    
    Ask the vendor-nda-gate skill, or run the NDA lookup prompt with the vendor name.
    
2.  2
    
    The assistant searches agreements for that vendor and reports any NDA with its status, dates and governing law.
    
3.  3
    
    If a valid NDA exists, it stops there.
    
4.  4
    
    If none exists, it drafts one from the NDA template you name, saved as a draft. Nothing is sent.
    
5.  5
    
    To send the draft, it asks for your approval first.
    

## What you get

A yes or no with the existing dates, or a draft ready for review.

## Use these prompts

[Read only**Do we already have an NDA with \[vendor\]?**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/procurement-manager/#procurement-manager-do-we-already-have-an-nda-with-vendor)[Writes (with approval)**Vendor NDA draft from approved template**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/procurement-manager/#procurement-manager-vendor-nda-draft-from-approved-template)

## Or run these skills

[Writes (with approval)**vendor-nda-gate**Open the skill →](/PSA/AI-Cookbook-v3/skills/vendor-nda-gate/)

## What you need

The Docusign connector in your assistant

A Docusign IAM subscription, for the agreement search

An NDA template in your account, which you name

## What the tools cannot do

Which template counts as approved is your own convention. Name the template in the prompt.

A draft is the safe stopping point. Sending is a separate step that waits for your yes.

Source: /PSA/AI-Cookbook-v3/use-cases/nda-before-new-one/
