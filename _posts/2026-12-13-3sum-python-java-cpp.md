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

## Speed and memory

These numbers were measured on Container With Most Water, which uses the same O(n) algorithm in all three languages.

| | Python | Java | C++ |
|---|---|---|---|
| Runtime | 85 ms | 5 ms | **2 ms** |
| Memory | **20.52 MB** | 76.65 MB | 62.70 MB |
| Speed vs Python | 1x | ~17x faster | ~40x faster |

## In one line

Python is the **shortest to write**, C++ is the **fastest to run**, and Java sits **in between**, looking about 89% like C++. The logic and the Big-O are identical across all three, so the choice comes down to what you want to optimise: writing time, running time, or memory.
