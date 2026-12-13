---
title: "3Sum in Python, Java and C++: code size, syntax and speed compared"
tags: [python, java, cpp, algorithms]
excerpt: "The same 3Sum solution written in Python, Java and C++, compared on length, syntax, speed and memory, with the algorithm and Big-O identical in all three."
---

I wrote the same **3Sum** solution in Python, Java and C++ and compared them side by side. The logic is the same in all three, so the differences come only from the language: how much you type, how the syntax looks, and how fast and heavy the result is.

## The algorithm (same in every language)

| | All three |
|---|---|
| Algorithm | sort, fix one number, two pointers, skip duplicates |
| Time complexity | **O(n²)** |
| Extra space | **O(1)** (not counting the output) |

## Code size (measured)

| Measure | Python | Java | C++ |
|---|---|---|---|
| Lines of code | **25** | 33 | 34 |
| Characters (not counting spaces) | **889** | 988 | 1038 |
| Code pieces (words, symbols) | **196** | 267 | 276 |
| Similarity to Java | ~68% | 100% | ~89% |
| Similarity to C++ | ~68% | ~89% | 100% |

Python is the shortest on every measure. Java and C++ are close to each other, about 89% alike, while Python is about 68% similar to either.

## Syntax, side by side

| What | Python | Java | C++ |
|---|---|---|---|
| Class | `class Solution(object):` | `class Solution {` ... `}` | `class Solution {` ... `};` |
| Access level | none | `public` on each method | `public:` section |
| Method | `def threeSum(self, nums):` | `public List<List<Integer>> threeSum(int[] nums)` | `vector<vector<int>> threeSum(vector<int>& nums)` |
| Input type | not written | `int[]` (array) | `vector<int>&` (`&` = no copy) |
| Result type | not written | `List<List<Integer>>` | `vector<vector<int>>` |
| Empty result list | `all_triplets = []` | `new ArrayList<>()` | `vector<vector<int>> all_triplets;` |
| Whole number | `x = 0` | `int x = 0;` | `int x = 0;` |
| True/false | `x = (...)` | `boolean x = (...);` | `bool x = (...);` |
| Sort | `nums.sort()` | `Arrays.sort(nums);` | `sort(nums.begin(), nums.end());` |
| Length | `len(nums)` | `nums.length` | `nums.size()` |
| `for` loop | `for i in range(n):` | `for (int i = 0; i < n; i++) {` | `for (int i = 0; i < n; i++) {` |
| `while` loop | `while a < b:` | `while (a < b) {` | `while (a < b) {` |
| if / else if / else | `if:` `elif:` `else:` | `if ( ) { } else if ( ) { } else { }` | same as Java |
| And / Not | `and` / `not` | `&&` / `!` | `&&` / `!` |
| Skip a loop round | `continue` | `continue;` | `continue;` |
| Add a triplet | `.append([a, b, c])` | `.add(Arrays.asList(a, b, c))` | `.push_back({a, b, c})` |
| Return | `return x` | `return x;` | `return x;` |
| Comment | `# text` | `// text` | `// text` |
| Blocks | indentation + `:` | `{ }` | `{ }` |
| End of statement | nothing | `;` | `;` |
| Naming style | `snake_case` | `camelCase` | `snake_case` or `camelCase` |

The big difference is that Python leaves the types out and uses indentation instead of braces and semicolons. Java and C++ spell out every type, which is where most of the extra length comes from.

## The problem behind the speed numbers: Container With Most Water

The speed and memory numbers below come from a second problem, LeetCode 11, Container With Most Water. I used it because its algorithm is a clean O(n) two-pointer pass.

**The problem.** You get an array `height` where each value is the height of a vertical line, drawn at positions 0, 1, 2 and so on. Pick any two lines. Together with the x-axis they form a container, and the water it holds is the shorter of the two heights times the distance between them. Return the largest amount of water any container can hold. The container cannot be slanted.

For `height = [1,8,6,2,5,4,8,3,7]` the answer is `49`: the lines at positions 1 and 8 have heights 8 and 7, so the water is 7 x 7 = 49.

**The idea.** Start with the widest container, one pointer at each end. Work out its water, then move the pointer on the *shorter* line inward. Moving the taller line can never help, because the width shrinks and the shorter line still limits the height. Repeat until the pointers meet. Each position is visited once, so the time is **O(n)** and the extra space is **O(1)**.

**My Python solution.**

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

## Speed and memory

These numbers were measured on Container With Most Water, with the same O(n) algorithm in all three languages.

| | Python | Java | C++ |
|---|---|---|---|
| Runtime | 85 ms | 5 ms | **2 ms** |
| Memory | **20.52 MB** | 76.65 MB | 62.70 MB |
| Speed vs Python | 1x | ~17x faster | ~40x faster |

## In one line

Python is the **shortest to write**, C++ is the **fastest to run**, and Java sits **in between**, looking about 89% like C++. The logic and the Big-O are identical across all three, so the choice comes down to what you want to optimise: writing time, running time, or memory.
