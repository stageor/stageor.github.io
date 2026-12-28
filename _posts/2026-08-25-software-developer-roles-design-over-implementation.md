---
title: "Software Developer Roles: Design Over Implementation"
tags: [career, software-engineering, system-design]
excerpt: "Hiring-share deltas and ten-year growth projections across AI, data, security and frontend roles; architectural decision load as the durable discriminator."
---

I watched a breakdown of which software jobs look safest for 2027 and pulled out the parts I found useful. It runs every main software role through two tests and then asks a sharper question: which half of the job is actually safe? The figures below are the video's, not mine, and I have not re-checked them against the original job-posting data. Treat the argument as a framework and the numbers as a snapshot.

## The two tests

Each role gets the same two questions:

1. **Is the job expected to grow over the next 10 years?**
2. **Are US companies hiring more people for it right now?**

Only one role clearly passed both.

## Role by role

**AI engineer.** Hiring is growing fast, but AI engineers are still under 2% of software hires, and there is no ten-year forecast for the role yet. The example used is a support agent that can look up an order and refund it by itself. The model can already write the replies, so a large part of the real work is the **harness**: which tools the model can call, and when it must stop and ask a person.

**Data and security.** Both have huge ten-year forecasts, but current hiring is weak. Since the pandemic, data job posts have fallen further than any other field on Indeed, and by one count security posts are having their slowest year in four. The jobs may still come, but that does not help someone who needs one in 2027.

**Frontend.** Expected to grow a little, but its share of software hires keeps shrinking. Most of that drop happened before ChatGPT was released, so AI is not the main cause.

**Full stack.** Its share of software hires has about doubled. The server side is where you decide how a refund actually works, so that is the next thing to learn after frontend.

## Programmer vs developer

These two titles sound almost the same, but the government projections point in opposite directions.

| Title | Projected change | What the job is |
|---|---|---|
| Computer programmer | about -7% | Turns a design into code |
| Software developer | about +10% | Comes up with the design |

Software developer is the one role that clearly passed both tests: it is expected to grow, and job posts are up about 23% in a year. They are still below pre-pandemic levels and most are for senior people, which makes sense because senior people do a lot of the deciding.

## Which half is safe

A lot of people already hold the developer title, but one developer does what the ticket says all week and another decides how things should work. The deciding half is the safe one.

## System design is how you build that half

System design is how the pieces of a system fit together and what happens when one of them breaks. AI can already write a lot of the code for the support agent. The harder questions are these:

- What happens when 10,000 people message it at once?
- What happens when the model goes down in the middle of a refund?
- What happens when the agent retries and refunds somebody twice?

The suggested practice is to take one app you have already built, or a small one if you are starting out, and draw what happens when each piece goes down. AI will probably get better at suggesting designs too, but somebody still has to pick one and answer for it when it breaks.

## The ten-things check

To find out which half you are in, write down the last 10 things you did at work and mark the ones where you had to decide something.

- A ticket says add an API and you just added it: **no mark**.
- You worked out who is allowed to call it and what happens when it fails: **one mark**.

If the list is mostly empty, ask to design the next small feature.

## What I take from it

- Do not drop everything to become an AI engineer. The role is real but small, and the harness design it needs sits on top of normal engineering skill.
- Put time into the part that shapes the whole system. For most roles that is **system design**, and for anyone building with AI it is **harness design** too.
- Start inside the job you already have. The first practice problem is one app and a list of what breaks.

## Limits

This is one viewpoint built on hiring-share trends and projections, and both can change quickly. A role's share of hires is not the same as the number of openings, and a growing share can still mean few jobs. I would use it to choose what to practise, not to predict a career.
