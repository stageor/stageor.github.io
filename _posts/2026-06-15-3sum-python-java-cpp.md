---
title: "Python vs Java vs C++ on two LeetCode problems: code size, syntax and speed"
tags: [python, java, cpp, algorithms]
excerpt: "3Sum compared in Python, Java and C++ for code size and syntax, then Container With Most Water compared for speed and memory, with the algorithm and Big-O identical in each language."
---

I compared Python, Java and C++ using two LeetCode problems, keeping the algorithm the same in every language so the differences come only from the language itself.

- **3Sum** is used for **code size and syntax**: how much you type and how the code looks.
- **Container With Most Water** is used for **speed and memory**: how fast and how heavy the result is.

The two problems are kept in separate sections below, so no number is mixed between them.

## Problem 1: 3Sum

This is LeetCode 15, 3Sum. You get an integer array `nums`. Return every triplet of values `nums[i]`, `nums[j]`, `nums[k]` that adds up to 0, where the three positions `i`, `j` and `k` are all different. The answer must not contain duplicate triplets, and the order of the triplets (or of the numbers inside them) does not matter.

**Examples**

- `nums = [-1,0,1,2,-1,-4]` gives `[[-1,-1,2],[-1,0,1]]`. Both triplets sum to 0, and the two different `-1` values are used in different positions.
- `nums = [0,1,1]` gives `[]`, because the only possible triplet sums to 2, not 0.
- `nums = [0,0,0]` gives `[[0,0,0]]`, the only possible triplet, and it sums to 0.

**Constraints:** `3 <= nums.length <= 3000`, and each value is between `-10^5` and `10^5`.

**The idea.** Trying every triplet would take O(n³), which is too slow for 3000 numbers. Instead:

1. **Sort** the array.
2. **Fix** one number at position `i`, and skip it if it equals the previous one, so the same triplet is not found twice.
3. Place a **left pointer** just after `i` and a **right pointer** at the end, and look at the sum of the three numbers.
4. If the sum is **too small**, move the left pointer right. If it is **too big**, move the right pointer left.
5. If the sum is **0**, record the triplet, move both pointers inward, and skip over repeated values.

Sorting is what makes step 4 work: it tells you which pointer to move. Each fixed number costs one pass of the two pointers, so the total time is **O(n²)**, with **O(1)** extra space apart from the output.

## 3Sum: the algorithm (same in every language)

| | All three |
|---|---|
| Algorithm | sort, fix one number, two pointers, skip duplicates |
| Time complexity | **O(n²)** |
| Extra space | **O(1)** (not counting the output) |

## 3Sum: code size (measured)

| Measure | Python | Java | C++ |
|---|---|---|---|
| Lines of code | **25** | 33 | 34 |
| Characters (not counting spaces) | **889** | 988 | 1038 |
| Code pieces (words, symbols) | **196** | 267 | 276 |
| Similarity to Java | ~68% | 100% | ~89% |
| Similarity to C++ | ~68% | ~89% | 100% |

Python is the shortest on every measure. Java and C++ are close to each other, about 89% alike, while Python is about 68% similar to either.

## 3Sum: syntax, side by side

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

## Problem 2: Container With Most Water

This is LeetCode 11. I used it for the speed and memory comparison because its algorithm is a clean O(n) two-pointer pass, identical in all three languages.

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

## Container With Most Water: speed and memory

Measured on Container With Most Water (not 3Sum), with the same O(n) algorithm in all three languages.

| | Python | Java | C++ |
|---|---|---|---|
| Runtime | 85 ms | 5 ms | **2 ms** |
| Memory | **20.52 MB** | 76.65 MB | 62.70 MB |
| Speed vs Python | 1x | ~17x faster | ~43x faster |

## In one line

Python is the **shortest to write** (3Sum), C++ is the **fastest to run** (Container With Most Water), and Java sits **in between**, looking about 89% like C++. The logic and the Big-O are identical across all three languages, so the choice comes down to what you want to optimise: writing time, running time, or memory.
