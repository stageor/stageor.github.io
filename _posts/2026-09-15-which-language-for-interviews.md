---
title: "Which language to use in coding interviews: why I would pick Python"
tags: [interviews, python, algorithms]
excerpt: "If the rubric scores communication, problem solving, clean code and testing, the best language is the one that leaves the most time and attention for those. Worked through with 3Sum and Container With Most Water."
---

If you can choose any language for a coding interview, which should it be? I looked at it using two things: what interviewers typically score, and measurements from solving the same problems in Python, Java and C++.

A note on sources. The scoring criteria come from the [Tech Interview Handbook](https://techinterviewhandbook.org/coding-signals), and rubrics differ between companies. The measurements are from my own 3Sum and Container With Most Water comparison. This is a reasoned recommendation, not a guarantee.

## What the interview scores

The Handbook describes four things interviewers typically look at:

1. **Communication:** clarifying questions, explaining your approach and trade-offs, talking while you code.
2. **Problem solving:** a structured route to an optimised solution, with the correct time and space complexity.
3. **Technical competence:** the discussed solution becomes clean, working code with few bugs.
4. **Testing:** checking normal and corner cases, and finding and fixing your own bugs.

Notice what is not on the list: raw execution speed, or the cost of a language's boilerplate. So the best language is the one that costs you the least time and the fewest mistakes on those four points.

## What the measurements say

Same algorithm, same Big-O, three languages:

| Measure (3Sum) | Python | Java | C++ |
|---|---|---|---|
| Lines of code | **25** | 33 | 34 |
| Code pieces (words, symbols) | **196** | 267 | 276 |

| Measure (Container With Most Water) | Python | Java | C++ |
|---|---|---|---|
| Runtime | 85 ms | 5 ms | **2 ms** |
| Memory | **20.52 MB** | 76.65 MB | 62.70 MB |

Two things stand out. First, Python needs noticeably less code to say the same thing. Second, C++ is much faster to run, but that gap is not something the rubric above rewards. An interviewer asks for the Big-O, and the Big-O is the same in all three.

The type declarations are where the extra length comes from. Compare how a method starts:

- Python: `def threeSum(self, nums):`
- Java: `public List<List<Integer>> threeSum(int[] nums)`
- C++: `vector<vector<int>> threeSum(vector<int>& nums)`

Every extra symbol is something to type, explain or get wrong under time pressure.

## Example 1: 3Sum

**Problem.** Given an array `nums`, return all unique triplets that sum to 0, with no duplicates. For `[-1,0,1,2,-1,-4]` the answer is `[[-1,-1,2],[-1,0,1]]`.

**Idea.** Sort, fix one number, then use two pointers on the rest. If the sum is too small move the left pointer right, if too big move the right pointer left. Skip repeated values so no triplet appears twice. Time **O(n²)**, extra space **O(1)**.

```python
class Solution(object):
    def threeSum(self, nums):
        nums.sort()
        all_triplets = []
        total_numbers = len(nums)

        for fixed_index in range(total_numbers - 2):
            if fixed_index > 0 and nums[fixed_index] == nums[fixed_index - 1]:
                continue

            left_index = fixed_index + 1
            right_index = total_numbers - 1

            while left_index < right_index:
                current_sum = nums[fixed_index] + nums[left_index] + nums[right_index]

                if current_sum < 0:
                    left_index = left_index + 1
                elif current_sum > 0:
                    right_index = right_index - 1
                else:
                    all_triplets.append([nums[fixed_index], nums[left_index], nums[right_index]])
                    left_index = left_index + 1
                    right_index = right_index - 1
                    while left_index < right_index and nums[left_index] == nums[left_index - 1]:
                        left_index = left_index + 1

        return all_triplets
```

This is the kind of code that reads almost like the explanation you would give out loud, which helps the communication score. I checked it against the three LeetCode examples and against brute force on thousands of small random arrays.

**What to test before saying "done":** `[0,0,0]` (should give one triplet), `[0,1,1]` (should give none), and an array with many repeated values.

## Example 2: Container With Most Water

**Problem.** Given an array `height` of vertical line heights, pick two lines that, with the x-axis, hold the most water. The water is the shorter height times the distance between the lines. For `[1,8,6,2,5,4,8,3,7]` the answer is `49`.

**Idea.** Start with the widest container, one pointer at each end. Work out its water, then move the pointer on the shorter line inward, because moving the taller one can never help. Repeat until the pointers meet. Time **O(n)**, extra space **O(1)**.

```python
class Solution(object):
    def maxArea(self, height):
        left_position = 0
        right_position = len(height) - 1
        most_water_found = 0

        while left_position < right_position:
            left_line_height = height[left_position]
            right_line_height = height[right_position]

            shorter_line_height = min(left_line_height, right_line_height)
            width_between_lines = right_position - left_position
            water_in_this_container = shorter_line_height * width_between_lines

            if water_in_this_container > most_water_found:
                most_water_found = water_in_this_container

            left_line_is_shorter = (left_line_height < right_line_height)
            if left_line_is_shorter:
                left_position = left_position + 1
            else:
                right_position = right_position - 1

        return most_water_found
```

**What to test:** `[1,1]` (the smallest input, answer 1), and a case where the tallest lines are in the middle.

## The pattern is the real lesson

Both problems use **two pointers**. In 3Sum the array is sorted, so the sum tells you which pointer to move. In Container With Most Water, the shorter line tells you which pointer to move. If you recognise that pattern, the language only decides how much you type.

## So which language?

**Python**, for these reasons:

- **Less code means more time** to explain, walk through and test, which are the communication and testing signals.
- **Less boilerplate means fewer small mistakes,** which helps the clean, working code signal.
- **Problem solving is unchanged,** since the algorithm and Big-O are the same in every language.
- **C++'s speed advantage does not score** in a rubric that asks for complexity, not a stopwatch time.

There is one clear exception. If the interview or the role names a specific language, use that one. And in real systems where performance matters, Java or C++ can be the right call. For the interview itself, I would pick the language that leaves the most room for the thinking.

Source: [Tech Interview Handbook, "Coding signals"](https://techinterviewhandbook.org/coding-signals).
