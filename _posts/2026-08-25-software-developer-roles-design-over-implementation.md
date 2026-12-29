---
title: "Software Developer Roles: Design Over Implementation"
tags: [career, software-engineering, system-design]
excerpt: "Hiring-share deltas and ten-year growth projections across AI, data, security and frontend roles; architectural decision load as the durable discriminator."
---

I have spent a lot of time reading software job posts, trying to work out which roles are worth aiming for. After enough of them, a pattern showed up that I did not expect. The titles on the posts matter less than one question: **is the person in this job told what to build, or do they decide what to build?**

This post is how I got there. I ran the main software roles through two tests, and the second test is where the useful part is.

## The two tests

Each role gets the same two questions:

1. **Is the job expected to grow over the next 10 years?** I used published government projections for this.
2. **Are US companies actually hiring more people for it right now?** I used job-posting trends for this.

Only one role clearly passed both. The numbers below come from public projections and hiring data, so treat them as a snapshot that can change, not as something I measured myself.

## Role by role

**AI engineer.** The posts for this role are growing fast, but AI engineers are still under 2% of software hires, and I found no ten-year forecast for it yet. Think of a support agent that can look up an order and refund it by itself. The model can already write the replies, so a lot of the real work sits around it: which tools the model may call, and when it must stop and ask a person. That surrounding layer is the **harness**, and the job posts that ask for it keep describing design work, not model work.

**Data and security.** Both have huge ten-year forecasts, which makes them look like the safe bet. The current posts say otherwise. Since the pandemic, data job posts have fallen further than any other field on Indeed, and by one count security posts are having their slowest year in four. The jobs may still come, but that does not help someone who needs one in 2027.

**Frontend.** Expected to grow a little, but its share of software hires keeps shrinking. Most of that drop happened before ChatGPT was released, so I do not think AI is the main cause.

**Full stack.** Its share of software hires has about doubled. When I read these posts, the extra half is the server side, which is where you decide how a refund actually works. That is the part I would learn next after frontend.

## Programmer vs developer

These two titles sound almost the same, but the projections point in opposite directions.

| Title | Projected change | What the job is |
|---|---|---|
| Computer programmer | about -7% | Turns a design into code |
| Software developer | about +10% | Comes up with the design |

Software developer is the one role that clearly passed both tests. It is expected to grow, and posts for it are up about 23% in a year. They are still below pre-pandemic levels, and most are for senior people. That made sense to me once I read the requirements: senior people do a lot of the deciding.

## Which half is safe

Many people already hold the developer title, but one developer does what the ticket says all week and another decides how things should work. The deciding half is the one I would call safe.

## System design is how you build that half

System design is how the pieces of a system fit together and what happens when one of them breaks. AI can already write a lot of the code for the support agent. The harder questions are these:

- What happens when 10,000 people message it at once?
- What happens when the model goes down in the middle of a refund?
- What happens when the agent retries and refunds somebody twice?

My plan is to take one app I have already built, or a small one if I am starting out, and draw what happens when each piece goes down. AI will probably get better at suggesting designs too, but somebody still has to pick one and answer for it when it breaks.

## The ten-things check

To find out which half you are in, write down the last 10 things you did at work and mark the ones where you had to decide something.

- A ticket says add an API and you just added it: **no mark**.
- You worked out who is allowed to call it and what happens when it fails: **one mark**.

If the list is mostly empty, ask to design the next small feature.

## What I take from it

- I would not drop everything to become an AI engineer. The role is real but small, and the harness design it needs sits on top of normal engineering skill.
- I would put my time into the part that shapes the whole system. For most roles that is **system design**, and for anyone building with AI it is **harness design** too.
- You can start inside the job you already have. The first practice problem is one app and a list of what breaks.

## Limits

This is one reading of hiring-share trends and projections, and both can change quickly. A role's share of hires is not the same as the number of openings, and a growing share can still mean few jobs. I use it to choose what to practise, not to predict a career.
