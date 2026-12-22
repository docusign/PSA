Sales leader and RevOpsWrites (with approval)

# Chase only what is stuck

Find envelopes waiting on a signer for three days or more, and draft the nudge for each.

## The problem

Stalled signatures are the fastest revenue leak. Reps forget to chase, and the nudge sits in a notes app.

## How it runs

1.  1
    
    Run the chase prompt, or the signature-chaser skill. If your assistant has scheduled tasks, run it weekly.
    
2.  2
    
    The assistant lists envelopes in the waiting-for-others folder from the last 60 days. Envelope lists return up to 40 per page.
    
3.  3
    
    It keeps envelopes waiting three days or more, oldest first, and checks each one's recipients to see who has not signed.
    
4.  4
    
    It drafts a short nudge for each. Nothing is sent.
    
5.  5
    
    To send, use the nudge-sender skill. It shows who will get the reminder and waits for your yes. A reminder reaches every pending signer on that envelope.
    

## What you get

A short list with drafted nudges you approve.

## Use these prompts

[Read only**Chase stalled signatures**Open the prompt →](/PSA/AI-Cookbook-v3/prompts/account-executive/#account-executive-chase-stalled-signatures)

## Or run these skills

[Read only**signature-chaser**Open the skill →](/PSA/AI-Cookbook-v3/skills/signature-chaser/)[Writes (with approval)**nudge-sender**Open the skill →](/PSA/AI-Cookbook-v3/skills/nudge-sender/)

## What you need

The Docusign connector in your assistant

Scheduled tasks in your assistant, if you want it to run every week

## What the tools cannot do

The reminder cannot target one signer. It goes to everyone pending on the envelope.

Counts come from paging through results. A very long list can be partial.

Source: /PSA/AI-Cookbook-v3/use-cases/chase-stuck-signatures/
