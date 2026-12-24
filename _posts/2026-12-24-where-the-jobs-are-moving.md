---
title: "Where the jobs are moving: a data reading of the Future of Jobs Report 2027"
tags: [future-of-work, data, career]
excerpt: "Employers expect 89 million more jobs by 2032. A role by role look at what that means for developers, business analysts and anyone choosing what to learn next."
---

<link rel="stylesheet" href="{{ '/assets/css/future-of-jobs-2027.css' | relative_url }}?v={{ site.time | date: '%s' }}">

The World Economic Forum published its [Future of Jobs Report 2027](https://www.weforum.org/publications/the-future-of-jobs-report-2027) on 3 December 2026. The line most people quote is the good news: employers expect 89 million more jobs in 2032 than today. That number is true, and it hides most of what is useful.

This post takes the report apart. It covers which jobs move, why two kinds of tech job are heading in opposite directions, what companies now want from developers and business analysts, and which problems are worth solving.

<div class="fj-nums">
<div><strong>217 million</strong><span>jobs created by 2032</span></div>
<div><strong>128 million</strong><span>jobs displaced</span></div>
<div><strong>40%</strong><span>of core skills expected to change</span></div>
<div><strong>14 in 100</strong><span>workers unlikely to get the training they need</span></div>
</div>

## The short version

- **345 million job moves** sit behind the net gain of 89 million.
- **AI moves more than 90 jobs for every one it adds.** Cybersecurity moves fewer than two.
- **Tech has split.** Jobs that protect, automate and connect systems grow by 18 to 44%. Web developers shrink by 22% and software testers by 16%.
- **Software developer has lost its place near the top.** It was the 4th fastest growing job in the last edition. It is about 89th of 158 in this one, and inside the IT industry employers expect no growth at all.
- **The new work is directing AI, checking AI and redesigning work around it.** That is close to what a good business analyst already does.
- **The strongest bets** are security, data foundations, AI checking and process automation, held up by clear thinking.

## How I read the report

The survey asked 1,568 employers with at least 500 staff what they expect by 2032. They cover 28 industries, 55 economies and more than 24 million workers. The Forum then combined the answers with employment data from the International Labour Organization.

The report prints exact growth figures for only some jobs. The rest appear as bars in charts, so I measured the bars. For the 73 jobs where the report also prints a number somewhere, every measurement agreed with it after rounding.

<div class="fj">
<h4>Figure 1. From a survey to the findings in this post</h4>
<p class="fj-sub">Blue steps are mine. Everything else is the World Economic Forum's work.</p>
<ol class="fj-flow">
<li><b>Survey</b>1,568 large employers answer 36 questions, May to September 2026</li>
<li><b>Model</b>Answers are joined with ILO job counts for 1.48 billion workers</li>
<li><b>Report</b>345 pages, 109 country, region and industry profiles</li>
<li class="new"><b>Measure</b>Read 158 job roles, 25 trends and 34 skills from the charts and tables</li>
<li class="new"><b>Check and compare</b>Match to printed figures, then test patterns the report does not test</li>
</ol>
</div>

Where a result is my own, it says *my calculation*. It does not appear in the report.

## 1. The calm number and the busy one

Net growth tells you how the world is doing. Total movement tells you how likely your own job is to change. The report covers 1.48 billion jobs, about 48% of world employment, and expects 23% of them to be created or displaced in five years.

<div class="fj">
<h4>Figure 2. Behind 89 million new jobs, 345 million moves</h4>
<p class="fj-sub">Each square is 5 million jobs</p>
<div data-fj="units"><noscript>This chart needs JavaScript. 217 million jobs created, 128 million displaced, 1,480 million covered.</noscript></div>
<p class="fj-src">Source: WEF, Future of Jobs Report 2027, figure 2.4.</p>
</div>

The next question is what causes the movement. I divided each trend's net jobs by all the jobs it moves. Call it the yield of a trend: how much new work you get for the disruption.

<div class="fj">
<h4>Figure 3. AI moves the most jobs and adds almost none</h4>
<p class="fj-sub">25 trends. Further right means more jobs moved. Higher means more jobs added after losses.</p>
<div data-fj="yield"></div>
<p class="fj-src">Source: WEF figures 2.6 to 2.10. Yield is my calculation.</p>
</div>

AI creates 18.7 million jobs and displaces 18.3 million. That is 37 million moves for a gain of 0.4 million, a yield of about 1%. Cybersecurity moves 9.8 million and keeps 6 million, a yield of 61%. Growing young populations yield 84%.

So AI is best understood as a force that *swaps* work. The real question for any person is which side of the swap they stand on.

The report also says AI's footprint has nearly doubled since the [2025 edition](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/). Part of that rise comes from a wider count. The 2025 figures covered 1.18 billion workers and these cover 1.48 billion. Per 1,000 workers, the rise is about 47%. That is still large, but it is not double.

<div class="fj">
<h4>Figure 4. AI's footprint grew by about half once you adjust for coverage</h4>
<p class="fj-sub">Jobs created plus jobs displaced by AI over five years</p>
<div data-fj="footprint"></div>
<p class="fj-src">Source: WEF 2025 and 2027 editions. Adjustment is my calculation.</p>
</div>

## 2. Tech is now two job markets

People talk about "tech jobs" as one thing. The data no longer supports that.

<div class="fj">
<h4>Figure 5. Same industry, opposite futures</h4>
<p class="fj-sub">Expected change by 2032 as a share of today's jobs in each role</p>
<div data-fj="tech"></div>
<p class="fj-src">Source: WEF figure 2.2, measured from the chart. The grouping is mine.</p>
</div>

The pattern is clear once the jobs are grouped by what they do. Protecting systems averages 39% growth. Automating work averages 35%. Working with data averages 22% and building and running systems 19%. Making screens and running tests averages a fall of 12%.

<div class="fj">
<h4>Figure 6. The middle tech job does well, but the spread is wide</h4>
<p class="fj-sub">Each dot is one job role. Hover or tap a dot for its name.</p>
<div data-fj="strip"></div>
<p class="fj-src">Source: WEF figure 2.2, measured from the chart. Medians are my calculation.</p>
</div>

The middle tech role grows 23% and the middle role elsewhere grows 8%. Resampling the roles 10,000 times puts the gap between 9 and 22 points, so it is not down to one or two unusual jobs. But 6 of the 24 tech roles still fall below the report's own midpoint of 9.2%. Being "in tech" is no longer protection by itself.

### The developer surprise

In the 2025 edition, software and application developers were the [4th fastest growing job](https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-the-fastest-growing-and-declining-jobs). In this edition they grow 8%, below the midpoint, and rank about 89th of 158 (my calculation). The industry profile shows something sharper.

<div class="fj">
<h4>Figure 7. Developers are the one growing job that stalls inside the IT industry</h4>
<p class="fj-sub">Expected growth by 2032, all employers and IT companies</p>
<div data-fj="itgap"></div>
<p class="fj-src">Source: WEF industry profile for information and technology services, page 281.</p>
</div>

IT companies expect AI specialist jobs to grow faster than employers overall do. They expect no net growth in software developers. If all employers together expect 8% and the tech industry expects zero, the growth has to come from other places: banks, hospitals, factories, energy. The profiles hint at this. Electricity companies expect data engineer jobs to grow 66%, against 23% overall. Telecom companies expect 42% more data analysts, against 25%.

**My reading:** the next good software job may well be at a company that does not sell software.

### Does more AI mean fewer jobs?

A popular idea says the more a job uses AI, the faster it disappears. The report gives both numbers for 33 roles, so the idea can be tested.

<div class="fj">
<h4>Figure 8. How deeply a job uses AI does not tell you if it grows</h4>
<p class="fj-sub">33 roles with both numbers published. Grey dots are other roles.</p>
<div data-fj="depth"></div>
<p class="fj-src">Source: WEF figures 2.2 and 5.12, measured from the charts. The comparison is my calculation.</p>
</div>

The link is weak (rank correlation of -0.24, p = 0.18), too weak to rely on with 33 roles. DevOps engineers and software testers sit almost side by side on AI use. One grows 18% and the other shrinks 16%.

What does differ is *how* the AI is used. In growing roles employers more often plan for AI to help a person. In declining roles they more often plan for it to run the work.

<div class="fj">
<h4>Figure 9. Helper or operator</h4>
<p class="fj-sub">How employers plan to use AI by 2032, by where the role is heading</p>
<div data-fj="deploy"></div>
<p class="fj-src">Source: WEF figure 5.11.</p>
</div>

Why does AI help in one job and take over in another? Here is my working theory. It is not in the report, but it fits the numbers above.

<div class="fj">
<h4>Figure 10. Three questions that sort a job</h4>
<p class="fj-sub">My working theory, with the report's growth figures placed on it</p>
<div class="fj-ask">
<div class="q" data-down="No"><b>1. Is the output standard and cheap to check?</b>Can someone, or a script, tell quickly that it is right?</div>
<div class="a">Yes</div>
<div class="x down"><b>AI runs it. Jobs fall.</b>Data entry clerks −26%, web developers −22%, software testers −16%</div>
<div class="q" data-down="Yes"><b>2. Must a person answer for it when it goes wrong?</b>Is there a legal, safety or money risk that needs a name on it?</div>
<div class="a">No</div>
<div class="x flat"><b>AI helps. Each person does more, so jobs stay flat.</b>UI and UX designers +3%, writers +3%</div>
<div class="q last"><b>3. Is demand for the work itself rising?</b>Are there more systems, more data, more threats to handle?</div>
<div class="a">Yes</div>
<div class="x up"><b>AI multiplies it. Jobs rise.</b>Security management +44%, process automation +43%, data engineers +23%. If demand is not rising, the job stays about level.</div>
</div>
</div>

## 3. What companies now ask developers to do

The survey asked employers, in their own words, which new kinds of task AI will bring. The answers fall into nine groups, and none of them is plain code writing.

<div class="fj">
<h4>Figure 11. The new work: decide, direct, check and redesign</h4>
<p class="fj-sub">Share of employer answers naming each kind of new task. An answer can name several.</p>
<div data-fj="tasks"></div>
<p class="fj-src">Source: WEF table 5.1. I reordered the groups.</p>
</div>

Developer surveys from 2026 show the shift has already started. In the JetBrains survey, [58% say they spend more time reviewing code](https://sdtimes.com/softwaredev/state-of-developer-ecosystem-report-2026/). A smaller BairesDev survey of 705 developers found that [only 21% spend more than half their week writing new code](https://venturebeat.com/data/the-share-of-developers-using-ai-to-write-half-or-more-code-jumped-from-12-to-42-yoy-in-latest-bairesdev-survey). Sonar found that [96% do not fully trust AI code, yet only 48% always check it](https://community.sonarsource.com/t/results-from-the-2026-state-of-code-developer-survey-are-here/172502) before saving it to the project.

That last gap may be the most important one in software today.

<div class="fj">
<h4>Figure 12. The developer's day, before and now</h4>
<p class="fj-sub">My summary of the shift. Blue steps are new, or used to be someone else's job.</p>
<div class="fj-lane">Before</div>
<ol class="fj-flow">
<li class="old"><b>Ticket</b>Someone else decides what to build</li>
<li class="old"><b>Write code</b>Most of the week goes here</li>
<li class="old"><b>Test</b>Often another person's job</li>
<li class="old"><b>Release</b>Done, next ticket</li>
</ol>
<div class="fj-lane">Now</div>
<ol class="fj-flow">
<li class="new"><b>Write the spec</b>Goal, limits, examples of right and wrong</li>
<li class="new"><b>Give context</b>The right data, tools and permissions for the agent</li>
<li><b>Generate</b>Agents draft much of the code</li>
<li class="new"><b>Check</b>Tests, evals, security, human review</li>
<li class="new"><b>Run and watch</b>Cost, drift, failures, who approved what</li>
</ol>
<div class="fj-back">What goes wrong in the last step becomes a new example in the first one. That loop is the job.</div>
</div>

Here are the ideas in plain words, with the evidence behind each.

| New idea | What it means | Signal in the data |
|---|---|---|
| **Agent direction** | Split a goal into steps, give each to an AI agent, and step in when it goes wrong | 28% of employer answers name it |
| **Evals** | A fixed set of test cases that scores an AI system, run on every change | 19% name checking AI output; 43% are acting on unreliable output |
| **Context and data preparation** | Feeding the AI clean, current and permitted information | 17% name building and feeding AI; 33% see better data as a top route to gains |
| **Systems integration** | Joining AI to the company's real software | 42% overall and 50% in IT see it as a top route to gains |
| **AI security** | Limits on what an agent can read, change or spend | 68% expect to need more security skill |
| **AI governance** | Records of who used AI, for what, and who signed it off | 15% name it; 40% see gaps they are not fixing yet |
| **Work redesign** | Changing the process itself, not adding AI to the old one | 13% name it; only 26% see it as a top route to gains |

### What about programming itself?

Programming is a core skill for 13% of employers, down from 17% in the last edition. Another 24% expect to use it less by 2032. The world is not moving together on this, though. Demand is rising in Africa and South-east Asia, flat in Europe and falling in North America and East Asia.

<div class="fj">
<h4>Figure 13. Programming demand depends on where you are</h4>
<p class="fj-sub">Employers expecting more use minus those expecting less, in percentage points</p>
<div data-fj="prog"></div>
<p class="fj-src">Source: WEF figure 3.7.</p>
</div>

I would not read this as "stop learning to code". You cannot check what you cannot read. Full stack engineers still grow 32%. What is losing value is code writing *on its own*.

## 4. The skills that carry the weight

The report measures 34 skills in three ways: how many employers call them core today, how many expect to need more, and how hard they are to hire. I put all three on one chart.

<div class="fj">
<h4>Figure 14. Cybersecurity is rising far faster than its place today suggests</h4>
<p class="fj-sub">Up means rising by 2032 (net points). Bigger dots are harder to hire. The dashed line is the usual pattern.</p>
<div data-fj="skills"></div>
<p class="fj-src">Source: WEF figures 3.3, 3.6 and 3.10. The line is my calculation.</p>
</div>

The three measures move together closely (rank correlations of 0.74 to 0.86). Skills that matter now are also the ones rising and the ones in short supply. That makes the exceptions interesting.

- **Cybersecurity** sits 25 points above the line. Only 27% call it core today, but 68% expect to need more.
- **Autonomous systems**, meaning robots and self-running machines, sit 23 points above. It is early, and few people have the skill.
- **Writing and speaking** sit 18 points below. Employers may assume AI will do much of it.

Then I averaged the three measures into one score.

<div class="fj">
<h4>Figure 15. Where the pressure is: skills that are core, rising and scarce</h4>
<p class="fj-sub">Average of three standard scores. Zero is a typical skill. Programming is added for comparison.</p>
<div data-fj="index"></div>
<p class="fj-src">Source: WEF figures 3.3, 3.6 and 3.10. The score is my calculation, with equal weights.</p>
</div>

After the two AI skills come creative thinking, analytical thinking, resilience and leadership. This matches another finding: analytical thinking is important in 76% of growing jobs and only 25% of declining ones.

One more number is worth knowing. Coursera data in the report says basic AI literacy takes about 7 hours. Reaching *beginner* level in applied AI, automation and data takes about 136 hours. Knowing how to use a chatbot will soon be ordinary. Building something that works with one is still about three and a half weeks of full-time study away for most people, which is why it is worth doing.

## 5. Problems worth solving now

A good problem has a wide gap between what people need and what exists. I looked for those gaps in the report.

<div class="fj">
<h4>Figure 16. Seven gaps, widest first</h4>
<p class="fj-sub">Orange is the need or worry. Blue is what is in place today. The gap is in percentage points.</p>
<div data-fj="gaps"></div>
<p class="fj-src">Source: WEF figures 1.1, 3.3, 3.6, 5.3, 5.13, 5.14 and box 4.1. Pairing them is my calculation. "Redesigning work" and "Clean, governed data" compare two different questions, so read those as signals.</p>
</div>

Skill erosion is the one that worries me most. More than half of employers are watching it happen without acting, and in every industry more are watching than acting. When juniors stop doing the simple work, nobody learns to do the hard work.

There is a training gap too. In the United States, jobs most exposed to AI mention training in about 4% of adverts. Jobs least exposed mention it in about 10%.

If I were choosing what to build, this is the list I would work from.

| Problem | Why now | Something you could build |
|---|---|---|
| **Is the AI's answer right?** | 41% see unreliable output and are not acting yet | An eval set and scorer for one narrow task, such as invoice reading |
| **Who approved this?** | 40% see accountability gaps they are not fixing yet | A log that records prompt, data used, output and human sign-off |
| **AI cannot reach the real systems** | Integration is the top route to gains in IT | A safe connector between an agent and one business tool, with limits |
| **The data is not ready** | 33% name it, far fewer than the 60% betting on AI | Checks that flag missing, old or conflicting records before AI sees them |
| **Agents are a new way in for attackers** | Security skill has the biggest jump in Figure 14 | A tester that tries to trick an agent into leaking data |
| **People are losing skills** | 53% watching, 29% acting | A tool that asks the person to try first, then shows the AI's answer |
| **Moving between industries is hard** | 74% apply across industries, 26% of hires cross | A matcher that translates one job's tasks into another job's skills |
| **Old processes with AI on top** | 59% will restructure jobs, 26% see redesign as a top route | A before and after process map with time and error cost for one team |

## 6. What a business analyst needs now

This is my own field. The closest official title is *management and organisation analyst*. It grows about 4.5%, with 13% of jobs created and 9% displaced. That is a job being rewritten.

Now look at the jobs around it.

<div class="fj">
<h4>Figure 17. The title is slow, the work around it is fast</h4>
<p class="fj-sub">Expected net growth by 2032 for jobs that share a business analyst's work</p>
<div data-fj="ba"></div>
<p class="fj-src">Source: WEF figure 2.2, measured from the chart. Choosing the neighbours is my judgement.</p>
</div>

Every faster neighbour uses skills an analyst already has: finding the real problem, mapping the process, agreeing what "done" means. What they add is data, automation or control of risk.

The timing helps. 59% of employers plan to restructure jobs, but only 26% name redesigning work as a top way to gain from AI. Someone has to connect those two, and that person looks a lot like a business analyst.

<div class="fj">
<h4>Figure 18. How the analyst's chain of work is growing</h4>
<p class="fj-sub">Blue steps are new or much bigger than before</p>
<div class="fj-lane">Before</div>
<ol class="fj-flow">
<li class="old"><b>Gather</b>Interview stakeholders</li>
<li class="old"><b>Document</b>Requirements and user stories</li>
<li class="old"><b>Hand over</b>Developers build it</li>
<li class="old"><b>Accept</b>User testing, sign-off</li>
</ol>
<div class="fj-lane">Now</div>
<ol class="fj-flow">
<li><b>Find the decision</b>Which choice are we improving, and what is it worth?</li>
<li class="new"><b>Split the work</b>What AI does, what a person does, where they meet</li>
<li class="new"><b>Define good</b>Examples, pass marks, errors we cannot accept</li>
<li class="new"><b>Set controls</b>Access, approvals, records, a way to stop it</li>
<li class="new"><b>Prove the gain</b>Measure time, cost and mistakes after launch</li>
</ol>
</div>

| Add this | Why | First proof to make |
|---|---|---|
| **SQL and basic Python** | Business intelligence analysts grow 19%, data analysts 25% | Answer one business question from raw data, with the query shown |
| **Process automation** | The 2nd fastest growing job, at 43% | Automate one weekly report from start to finish |
| **Writing evals** | It is acceptance criteria for AI, which analysts already write | 50 test cases with expected answers for one AI feature |
| **Splitting work between AI and people** | 28% of answers name directing agents and mixed teams | A process map showing who decides at each step |
| **Risk and control** | Risk specialists grow 17%, governance gaps are open | A one page AI risk register for a real process |
| **Data quality** | 33% of employers see it as a top route to gains | A list of the ten worst data problems in one system, with cost |
| **Measuring benefit** | Only 14% expect training to pay back within three months, so proof matters | A before and after table for one change |

Asking good questions, handling disagreement and writing clearly are still the base. They will not set you apart alone, and everything above depends on them.

## 7. The jobs that will sprout

The fastest growing jobs and the biggest growing jobs are two different lists.

<div class="fj">
<h4>Figure 19. Fast and big are not the same</h4>
<p class="fj-sub">Nurses are the only job in the top 15 of both lists</p>
<div data-fj="sprout"></div>
<p class="fj-src">Source: WEF figures 2.1 and 2.3.</p>
</div>

Farm work alone adds 12 million jobs, close to a third of what AI moves in total. The technology that helps farmers, builders and nurses may turn out to matter more than the technology that helps programmers.

Job titles usually arrive after the work does. These are the roles I expect to see much more of by 2032. The evidence is from the report and the judgement is mine.

| Role | What pushes it | How sure I am |
|---|---|---|
| **AI security engineer** | Two security jobs in the top six, biggest skill jump | High |
| **Process automation owner** | 43% growth, almost nothing displaced | High |
| **Data quality and platform engineer** | Data warehousing 35%, data engineers 23% | High |
| **AI evaluation engineer** | Checking is new work, and trust in AI output is low | High |
| **AI governance analyst** | Accountability gaps, new rules, risk jobs up 17% | Medium |
| **Agent operations lead** | 28% name directing agents, but tools may simplify it | Medium |
| **Energy and grid data specialist** | Data engineers up 66% in electricity, renewable engineers 24% | Medium |
| **Care technology specialist** | 8 million more nurses, plus growth in health technology | Medium |
| **Work transition coach** | 19 in 100 workers will need to move to a new role | Low |

### The door is open now

The report also counts how many growing jobs are a short step away for people in shrinking ones, and models how that changes.

<div class="fj">
<h4>Figure 20. For web developers and testers, the easy exits are closing</h4>
<p class="fj-sub">Growing jobs that are a close match, today and by 2032</p>
<div data-fj="paths"></div>
<p class="fj-src">Source: WEF figure 4.9.</p>
</div>

Web developers have 8 close growing jobs to move into today and 3 by 2032. Testers go from 6 to 3. The growing jobs keep adding special skills, so the distance widens. Office assistants see the opposite, because their work is picking up thinking skills that growing jobs need.

**If your main work is web pages or manual testing, the cheapest time to move is now.**

## 8. India, Ireland and the world

I moved from India to Ireland to study, so I compared the two.

<div class="fj">
<h4>Figure 21. India is betting harder on AI, Ireland is hiring more broadly</h4>
<p class="fj-sub">Answers from employers with operations in each country</p>
<div data-fj="place"></div>
<p class="fj-src">Source: WEF economy profiles, pages 153 to 158.</p>
</div>

In India, 82% of employers name AI as a top force, and AI specialist jobs are expected to grow 60%. In Ireland more employers plan to add staff (53% against 45%), and AI specialist jobs still grow 44%. Two details stand out for Ireland. Data engineer jobs grow only 9%, against 23% worldwide. And remote work across borders is the most popular way to find talent there, chosen by 43% of employers, twice the world average.

## 9. Where to put the next year

<div class="fj">
<h4>Figure 22. Start from what fills your day</h4>
<p class="fj-sub">My suggestions, built from the figures above</p>
<div class="fj-tree">
<div class="root">What fills most of your day?</div>
<div class="stem"></div>
<div class="arms">
<div class="arm"><div class="n first"><b>Web pages or testing</b>−22% and −16%</div><div class="n go"><b>Move towards</b>Evals, security testing, full stack work (+32%)</div><div class="n"><b>First proof</b>Turn your test skills on an AI feature and publish the score</div></div>
<div class="arm"><div class="n first"><b>Backend or data</b>+8% to +35%</div><div class="n go"><b>Move towards</b>Data platforms, agent integration, cloud security</div><div class="n"><b>First proof</b>One pipeline with quality checks, live and watched</div></div>
<div class="arm"><div class="n first"><b>Requirements and process</b>+4.5%</div><div class="n go"><b>Move towards</b>Process automation (+43%), AI governance, BI (+19%)</div><div class="n"><b>First proof</b>One process redesigned, with time and errors measured</div></div>
<div class="arm"><div class="n first"><b>Studying or starting out</b>49% of employers say early career talent matters more now</div><div class="n go"><b>Move towards</b>One language, SQL, then applied AI in one industry</div><div class="n"><b>First proof</b>A small tool that a real person uses every week</div></div>
</div>
</div>
</div>

If I had to put it in order:

1. **Learn first:** reading and checking code, SQL and data modelling, how to write a clear spec, security basics.
2. **Learn next:** evals, connecting agents to real systems, process mapping and automation, one industry in depth.
3. **Let AI do:** routine screens, first drafts, simple test cases, status reports. Know enough to spot when it is wrong.

University degrees matter less in this edition too. Only 23% of employers list a degree among the most useful ways to judge skill, down from 43% two years ago. Work experience (64%) and the company's own tests (52%) lead. Proof you can show beats a line on a CV.

## What this report cannot tell you

- **These are expectations.** Employers said what they plan. Nobody has measured 2032.
- **Large employers only.** Every company has 500 or more staff. Small firms, start-ups and informal work are missing.
- **About half the world's jobs.** The job numbers cover 48% of employment. They should not be stretched to the rest.
- **Some country results are small.** A country needs only 20 responses to appear. Treat single country figures as hints.
- **Plans change quickly.** Software developers went from 4th to about 89th in one edition. The next one could surprise us again.
- **My own numbers are simple.** Measured bars can be off by up to half a point. The tests compare job titles, not people, and they show patterns, not causes.

## What I take from it

The report's own headline is about more jobs. Mine is about *where the value moved*. It moved from making the thing to deciding what the thing should be, checking that it is right, and answering for it when it is not.

Those are old skills. In this data, they are also among the hardest to hire.

*Sources: [WEF Future of Jobs Report 2027](https://www.weforum.org/publications/the-future-of-jobs-report-2027); [WEF Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025); [JetBrains survey, via SD Times](https://sdtimes.com/softwaredev/state-of-developer-ecosystem-report-2026/); [BairesDev Dev Barometer, via VentureBeat](https://venturebeat.com/data/the-share-of-developers-using-ai-to-write-half-or-more-code-jumped-from-12-to-42-yoy-in-latest-bairesdev-survey); [Sonar State of Code 2026](https://community.sonarsource.com/t/results-from-the-2026-state-of-code-developer-survey-are-here/172502). All charts are redrawn by me from the published figures.*

<script defer src="{{ '/assets/js/future-of-jobs-2027.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
