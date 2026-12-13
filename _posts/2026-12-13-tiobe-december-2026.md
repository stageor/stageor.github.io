---
title: "TIOBE index, December 2026: C# slips below 3% and the top five becomes a top four"
tags: [programming-languages, industry]
excerpt: "What stood out in this month's TIOBE index: C# falling out of the leading pack, Rust and PHP back in the top 10, and Dart settling into the top 20."
---

I read through the December 2026 [TIOBE Index](https://www.tiobe.com/tiobe-index/) and pulled out the points that stood out to me. TIOBE's own headline is that C# is losing ground, but the numbers behind it say a bit more than that.

A note on what the index is. It estimates the popularity of programming languages from the number of skilled engineers worldwide, courses, and third-party vendors, counted through search engines and popular sites. TIOBE is explicit that it does not measure the *best* language, or the one with the most lines of code written. It is a popularity signal, so read it that way.

## The top 10 this month

| Rank | Language | Rating | Change vs Dec 2025 |
|---|---|---|---|
| 1 | Python | 22.49% | -1.15% |
| 2 | C | 12.13% | +2.03% |
| 3 | Java | 9.39% | +0.69% |
| 4 | C++ | 8.04% | -0.91% |
| 5 | C# | 2.99% | -4.27% |
| 6 | JavaScript | 2.72% | -0.24% |
| 7 | R | 2.08% | +0.11% |
| 8 | SQL | 1.77% | -0.33% |
| 9 | Rust | 1.69% | +0.39% |
| 10 | PHP | 1.65% | +0.29% |

## 1. C# dropped below 3%

C# is still ranked fifth, but its rating fell by 4.27 percentage points in a year, to 2.99%. TIOBE says this is the first time it has been below 3% since February 2019, and that it has happened only three times in 20 years.

The size of the fall is the part I found striking. A rating of 2.99% after a 4.27 point drop means C# stood at roughly 7.3% a year ago. It is now only 0.27 points ahead of JavaScript in sixth place.

It is also worth remembering that C# was TIOBE's Programming Language of the Year for 2025, so this is a sharp reversal within a single year.

## 2. A top four, not a top five

The four leaders are Python, C, Java and C++. Together they account for about 52% of the index (22.49 + 12.13 + 9.39 + 8.04). The gap from C++ in fourth place (8.04%) to C# in fifth (2.99%) is over five points, which is larger than C#'s entire rating.

TIOBE's suggestion is that we stop saying "top five" and start saying "top four". The numbers support that.

TIOBE says there is no obvious explanation for C#'s slide. Its tentative idea is a gradual shift in development from Windows to Linux, with developers who once leaned on Visual Studio moving toward GCC and Clang for C++. C# and .NET are fully supported on Linux, but TIOBE argues it is not the most natural choice there. This is a hypothesis from the index's authors, not something the data proves.

## 3. C is the quiet winner

C gained 2.03 points, the biggest gain among the leaders, and sits at 12.13%. Java also gained (+0.69) and overtook C++ for third place. Python, the clear number one at 22.49%, lost 1.15 points but remains almost double the next language.

TIOBE announces its Programming Language of the Year next month and says C is currently in the strongest position, followed by Java and Rust.

## 4. Rust and PHP are back in the top 10

Rust has reached number 9, its highest position ever, up from 17 a year ago. PHP is also back in the top 10, up from 16. TIOBE says the PHP return may be related to the attention around the recently discovered PHP2Shell security vulnerability, which again is their reading rather than a confirmed cause.

## 5. Movers outside the top 10

- **Dart** is at 18th place (up from 26th) and has now stayed in the top 20 for a second consecutive month.
- **Scratch** climbed from 18th to 12th.
- **R** moved from 10th to 7th.
- **Visual Basic** fell from 7th to 11th, **Perl** from 9th to 15th, **Fortran** from 12th to 17th, and **Delphi/Object Pascal** from 11th to 20th.

## What I take from it

Python staying on top by such a wide margin fits what I see in the data and AI work I am studying. The C# fall is the one I will keep watching, since I use it myself for game development in Unity. A language can slip in a popularity index and still be a perfectly good tool, so I would not read this as a reason to drop it. It is more a reminder that language rankings move, and that the fundamentals (C, C++, Java, Python) hold their ground better than the rest.

Source: [TIOBE Index for December 2026](https://www.tiobe.com/tiobe-index/).
