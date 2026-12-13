---
title: "What interviewers are actually looking for in a coding interview"
tags: [interviews, algorithms, career]
excerpt: "In my Python, Java and C++ comparison the logic and Big-O came out identical across all three. That is the point: interviewers mostly score your thinking, not your language."
---

In my [Python vs Java vs C++ comparison](/blog/) I solved the same problems in three languages. The code size, the syntax and the speed all differed, but the logic and the Big-O were identical in every language. That result says something useful about coding interviews: the part that carries over from one language to another is also the part interviewers care about most.

A note first. Rubrics differ between companies, and what follows is based on a published guide to coding interview scoring, not on inside knowledge of any one employer. Treat it as a general picture.

## What gets scored

The [Tech Interview Handbook](https://techinterviewhandbook.org/coding-signals) describes four things interviewers typically score.

**1. Communication.** Do you ask clarifying questions before you start? Do you explain your approach and its trade-offs, keep talking while you code, and stay clear and organised? Silence while you work gives the interviewer nothing to score.

**2. Problem solving.** Do you understand the problem quickly, reason in a structured way, and reach an optimised solution? Do you state the time and space complexity correctly? Stronger candidates also offer more than one solution, compare them, and handle follow-up questions.

**3. Technical competence.** Does your discussed solution turn into working code with few bugs? Is it clean, with no needless repetition and sensible structure? Knowing your language's constructs well counts in your favour, and using them badly counts against you.

**4. Testing.** Do you check normal cases and corner cases, find your own bugs, and fix them, ideally by walking through the code step by step?

## Where my comparison fits

Take 3Sum. In all three languages the idea was the same: sort, fix one number, use two pointers, skip duplicates. That is **O(n²)** time and **O(1)** extra space. The interviewer is mostly listening for that reasoning:

- Why is brute force O(n³) too slow for 3000 numbers?
- Why does sorting let you decide which pointer to move?
- Why do you skip duplicates, and where exactly?
- What happens with `[0,0,0]`, or with no valid triplet at all?

None of those answers change if you write the solution in Python, Java or C++. Only the typing changes, and my measurements showed how much: Python was shortest, Java and C++ were close to each other.

So the language is a tool for showing the thinking. The Handbook's rubric does not reward a particular language. It rewards using whichever language you chose properly.

## What this means for how I would prepare

- **Pick one language and know it well,** including its standard library, because fluent code leaves more time and attention for the actual problem. Python's short syntax helps here, since there is less to type and less to get wrong.
- **Practise saying the complexity out loud** for every solution, and explain why, not just the result.
- **Learn the pattern, not the problem.** Two pointers on a sorted array solves 3Sum, and the same idea solves Container With Most Water. Recognising the pattern is the transferable skill.
- **Always test on paper before you say "done".** Edge cases such as empty input, duplicates and the smallest allowed size are where hidden bugs live.
- **Speak while you work.** A correct answer reached in silence scores worse on communication than the same answer explained.

## One caution

Speed and memory, the numbers where C++ beat Python by a wide margin in my measurements, are a different question from what an interview scores. The Handbook's problem-solving signal asks for correct time and space complexity, so in my view the answer to a performance question is the Big-O and the trade-off, not a stopwatch reading. Language speed matters in real systems, but the interview is testing whether you can reason about the work the code does.

Source: [Tech Interview Handbook, "Coding signals"](https://techinterviewhandbook.org/coding-signals).
