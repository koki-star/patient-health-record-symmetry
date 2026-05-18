# Patient Health Record Symmetry

## What the problem is asking

Check if the linked list looks the same forward and backward.

Example: `120 -> 130 -> 140 -> 130 -> 120` is `true`.

## Clarifying questions

- Can the health metric values repeat?
- Should an empty record count as symmetric?
- Are the values always numbers?
- Do I need to restore the list after checking?

## My approach

My steps:

1. Find the middle with slow and fast pointers.
2. Reverse the second half.
3. Compare both halves.
4. Return `true` or `false`.

## How to run tests

```bash
npm install
npm test
```

## Test cases

- odd same
- even same
- not symmetric list
- empty list
- one node
- two different nodes

## Time and space complexity

- Time: `O(n)`
- Space: `O(1)`

## Diagram note

I added a small flowchart in `diagrams/flowchart.png`.
