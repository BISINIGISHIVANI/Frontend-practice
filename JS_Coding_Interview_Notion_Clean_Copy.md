# JavaScript Coding Interview Questions

This document is prepared for interview revision. Each answer contains a simple explanation, clean JavaScript code, and the main talking points you can say in an interview.

---

## 1. FizzBuzz

### Question
Write a function that prints "Fizz" for multiples of 3, "Buzz" for multiples of 5, and "FizzBuzz" for multiples of both.

### Answer
In this problem, we need to iterate from 1 to a given number and check divisibility. The important point is that we should check divisibility by both 3 and 5 first, because numbers like 15 are divisible by both. If we check only 3 first, then 15 will print only `Fizz`, which is wrong.

```javascript
function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

fizzBuzz(15);
```

### Interview Talking Points
**Time Complexity:** `O(n)` because we loop from 1 to n.  
**Space Complexity:** `O(1)` because we are not using extra data structures.

---

## 2. Find the Longest Word in a String

### Question
Write a function to find the longest word in a string.

### Answer
To solve this, we split the string into words using `split(" ")`, then compare each word length. We keep one variable to store the longest word found so far. If the current word is longer than the stored word, we update it.

```javascript
function findLongestWord(sentence) {
  const words = sentence.split(" ");
  let longest = "";

  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

console.log(findLongestWord("JavaScript is a powerful programming language"));
```

### Interview Talking Points
This solution is simple and readable. It checks each word only once, so it is efficient for normal interview use.

**Time Complexity:** `O(n)` where n is the number of characters or words.  
**Space Complexity:** `O(n)` because `split()` creates an array of words.

---

## 3. Sum of All Even Numbers in an Array

### Question
Write a function to find the sum of all even numbers in an array.

### Answer
We need to iterate through the array and check whether each number is even using `num % 2 === 0`. If it is even, we add it to the sum variable.

```javascript
function sumEvenNumbers(arr) {
  let sum = 0;

  for (let num of arr) {
    if (num % 2 === 0) {
      sum += num;
    }
  }

  return sum;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));
```

### Interview Talking Points
I use modulo operator to identify even numbers. The array is traversed only once.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)`

---

## 4. Count the Number of Words in a String

### Question
Write a function to count the number of words in a string.

### Answer
First, we trim the string to remove extra spaces at the beginning and end. Then we split by one or more spaces using a regular expression. This handles multiple spaces between words also.

```javascript
function countWords(sentence) {
  if (sentence.trim() === "") {
    return 0;
  }

  return sentence.trim().split(/\s+/).length;
}

console.log(countWords("JavaScript is very useful"));
console.log(countWords("   Hello     world   "));
```

### Interview Talking Points
Using `trim()` avoids counting empty spaces as words. The regex `/\s+/` handles multiple spaces, tabs, or new lines.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(n)`

---

## 5. Find the Minimum Value in an Array

### Question
Write a function to find the minimum value in an array of numbers.

### Answer
We assume the first element is the minimum, then compare every element with it. If we find a smaller value, we update the minimum.

```javascript
function findMinimum(arr) {
  if (arr.length === 0) {
    return null;
  }

  let min = arr[0];

  for (let num of arr) {
    if (num < min) {
      min = num;
    }
  }

  return min;
}

console.log(findMinimum([10, 5, 8, 2, 15]));
```

### Interview Talking Points
This is a linear search approach. It works even if the array is unsorted.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)`

---

## 6. Binary Search on a Sorted Array

### Question
Write a function to perform binary search on a sorted array.

### Answer
Binary search works only on a sorted array. Instead of checking every element, we repeatedly check the middle element. If the target is smaller, we search the left half. If the target is larger, we search the right half.

```javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9], 7));
```

### Interview Talking Points
Binary search is better than linear search for sorted data because it reduces the search space by half each time.

**Time Complexity:** `O(log n)`  
**Space Complexity:** `O(1)`

---

## 7. Find the Missing Number from 1 to n

### Question
Write a function to find the missing number in an array of 1 to n.

### Answer
The expected sum of numbers from 1 to n is `n * (n + 1) / 2`. We subtract the actual sum of the array from the expected sum. The difference is the missing number.

```javascript
function findMissingNumber(arr, n) {
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((sum, num) => sum + num, 0);

  return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 4, 5], 5));
```

### Interview Talking Points
This is an optimized mathematical approach. We do not need sorting or nested loops.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)`

---

## 8. Group Anagrams

### Question
Write a function to group anagrams from a list of strings.

### Answer
Anagrams are words that contain the same characters in a different order. To group them, we sort the characters of each word and use the sorted string as a key in a map.

```javascript
function groupAnagrams(words) {
  const map = new Map();

  for (let word of words) {
    const key = word.split("").sort().join("");

    if (!map.has(key)) {
      map.set(key, []);
    }

    map.get(key).push(word);
  }

  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
```

### Interview Talking Points
The sorted version of each word acts as a common signature for anagrams.

**Time Complexity:** `O(n * k log k)` where n is number of words and k is average word length.  
**Space Complexity:** `O(n)`

---

## 9. Rotate an Array to the Right by k Steps

### Question
Write a function to rotate an array to the right by k steps.

### Answer
To rotate right by k steps, the last k elements should come to the front. We use modulo because if k is greater than the array length, extra rotations repeat the same result.

```javascript
function rotateArray(arr, k) {
  const n = arr.length;
  k = k % n;

  return arr.slice(n - k).concat(arr.slice(0, n - k));
}

console.log(rotateArray([1, 2, 3, 4, 5], 2));
```

### Interview Talking Points
For example, rotating `[1,2,3,4,5]` by 2 gives `[4,5,1,2,3]`.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(n)`

---

## 10. Longest Substring Without Repeating Characters

### Question
Write a function to find the length of the longest substring without repeating characters.

### Answer
This is a sliding window problem. We use two pointers and a set. The right pointer expands the window, and if we find a duplicate, we move the left pointer until the duplicate is removed.

```javascript
function lengthOfLongestSubstring(str) {
  let left = 0;
  let maxLength = 0;
  const set = new Set();

  for (let right = 0; right < str.length; right++) {
    while (set.has(str[right])) {
      set.delete(str[left]);
      left++;
    }

    set.add(str[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

console.log(lengthOfLongestSubstring("abcabcbb"));
```

### Interview Talking Points
Sliding window is useful when we need to find a substring or subarray satisfying a condition.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(n)`

---

## 11. Reverse a Singly Linked List

### Question
Write a function to reverse a singly linked list.

### Answer
To reverse a linked list, we change the direction of each node’s `next` pointer. We maintain three pointers: previous, current, and next.

```javascript
function reverseList(head) {
  let prev = null;
  let current = head;

  while (current !== null) {
    let nextNode = current.next;
    current.next = prev;
    prev = current;
    current = nextNode;
  }

  return prev;
}
```

### Interview Talking Points
At the end, `prev` becomes the new head of the reversed linked list.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)`

---

## 12. Find the Middle Element of a Singly Linked List

### Question
Write a function to find the middle element of a singly linked list.

### Answer
We use the slow and fast pointer technique. The slow pointer moves one step at a time, while the fast pointer moves two steps. When the fast pointer reaches the end, the slow pointer will be at the middle.

```javascript
function findMiddle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

### Interview Talking Points
This avoids counting the length first and then traversing again.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)`

---

## 13. Implement a Queue Using Two Stacks

### Question
Implement a queue using two stacks.

### Answer
A queue follows FIFO, but a stack follows LIFO. To implement a queue using two stacks, we push elements into the first stack. For dequeue, we move elements to the second stack only when the second stack is empty.

```javascript
class QueueUsingStacks {
  constructor() {
    this.stack1 = [];
    this.stack2 = [];
  }

  enqueue(value) {
    this.stack1.push(value);
  }

  dequeue() {
    if (this.stack2.length === 0) {
      while (this.stack1.length > 0) {
        this.stack2.push(this.stack1.pop());
      }
    }

    return this.stack2.pop();
  }

  peek() {
    if (this.stack2.length === 0) {
      while (this.stack1.length > 0) {
        this.stack2.push(this.stack1.pop());
      }
    }

    return this.stack2[this.stack2.length - 1];
  }
}

const queue = new QueueUsingStacks();
queue.enqueue(10);
queue.enqueue(20);
console.log(queue.dequeue());
```

### Interview Talking Points
The average time for enqueue and dequeue is efficient because elements are moved only when required.

**Time Complexity:** Amortized `O(1)` for dequeue.  
**Space Complexity:** `O(n)`

---

## 14. Inorder Traversal of a Binary Tree

### Question
Write a function for inorder traversal of a binary tree.

### Answer
In inorder traversal, we visit the left subtree first, then the root node, and finally the right subtree. For binary search trees, inorder traversal gives values in sorted order.

```javascript
function inorderTraversal(root) {
  const result = [];

  function traverse(node) {
    if (node === null) {
      return;
    }

    traverse(node.left);
    result.push(node.value);
    traverse(node.right);
  }

  traverse(root);
  return result;
}
```

### Interview Talking Points
The traversal order is **Left, Root, Right**.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(h)` because of recursion stack, where h is tree height.

---

## 15. Check Balanced Parentheses

### Question
Write a function to check if the parentheses in a given expression are balanced.

### Answer
We use a stack. Whenever we see an opening bracket, we push it into the stack. When we see a closing bracket, we check if the top of the stack has the matching opening bracket.

```javascript
function isBalanced(expression) {
  const stack = [];
  const pairs = {
    ")": "(",
    "}": "{",
    "]": "["
  };

  for (let char of expression) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else if (char === ")" || char === "}" || char === "]") {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(isBalanced("{[()]}"));
console.log(isBalanced("{[(])}"));
```

### Interview Talking Points
Stack is suitable because the last opened bracket should be closed first.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(n)`

---

## 16. Find a Duplicate Number

### Question
Write a function to find a duplicate number in an array containing n + 1 integers where each integer is between 1 and n inclusive.

### Answer
One simple approach is to use a set. While traversing the array, if a number is already present in the set, that number is duplicate.

```javascript
function findDuplicate(nums) {
  const seen = new Set();

  for (let num of nums) {
    if (seen.has(num)) {
      return num;
    }

    seen.add(num);
  }

  return -1;
}

console.log(findDuplicate([1, 3, 4, 2, 2]));
```

### Interview Talking Points
This is easy to understand and works well. If the interviewer asks for constant space, we can discuss Floyd’s cycle detection approach.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(n)`

---

## 17. Merge Overlapping Intervals

### Question
Write a function to merge overlapping intervals.

### Answer
First, we sort intervals by their start value. Then we compare each interval with the last interval in the result array. If they overlap, we merge them by updating the end value.

```javascript
function mergeIntervals(intervals) {
  if (intervals.length === 0) {
    return [];
  }

  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const last = result[result.length - 1];

    if (current[0] <= last[1]) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      result.push(current);
    }
  }

  return result;
}

console.log(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]));
```

### Interview Talking Points
Sorting makes it easy to compare only the current interval with the last merged interval.

**Time Complexity:** `O(n log n)` due to sorting.  
**Space Complexity:** `O(n)`

---

## 18. Find the kth Largest Element in an Array

### Question
Write a function to find the kth largest element in an array.

### Answer
A simple solution is to sort the array in descending order and return the element at index `k - 1`.

```javascript
function kthLargest(arr, k) {
  arr.sort((a, b) => b - a);
  return arr[k - 1];
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2));
```

### Interview Talking Points
This approach is simple and good for small to medium arrays. For better performance, we can use a min heap of size k.

**Time Complexity:** `O(n log n)`  
**Space Complexity:** Depends on sorting implementation, usually `O(1)` or `O(n)`.

---

## 19. Detect a Cycle in a Singly Linked List

### Question
Write a function to detect a cycle in a singly linked list.

### Answer
We use Floyd’s cycle detection algorithm. It uses two pointers: slow and fast. The slow pointer moves one step, and the fast pointer moves two steps. If there is a cycle, they will eventually meet.

```javascript
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}
```

### Interview Talking Points
This is better than using a set because it uses constant space.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)`

---

## 20. Product of Array Except Self

### Question
Write a function to find an array such that each element at index i is the product of all the numbers in the original array except the one at i.

### Answer
We can solve this without division by using prefix and suffix products. First, we store the product of all elements before each index. Then we multiply it by the product of all elements after that index.

```javascript
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));
```

### Interview Talking Points
This avoids division and handles zero values better than direct total product division.

**Time Complexity:** `O(n)`  
**Space Complexity:** `O(1)` extra space if we do not count the output array.

---

# Quick Revision Notes

## Common Patterns Used

### 1. Looping
Used in FizzBuzz, sum of even numbers, minimum value, and word count.

### 2. Two Pointers
Used in linked list middle element and cycle detection.

### 3. Sliding Window
Used in longest substring without repeating characters.

### 4. Stack
Used in balanced parentheses and queue using two stacks.

### 5. HashMap or Set
Used in group anagrams and duplicate detection.

### 6. Sorting
Used in merge intervals and kth largest element.

### 7. Recursion
Used in binary tree traversal.

---

# How to Explain in Interview

When answering coding questions, follow this order:

1. Explain the problem in simple words.
2. Mention the approach.
3. Write clean code.
4. Explain the important lines.
5. Mention time complexity and space complexity.
6. Discuss edge cases.

Example:

**For this problem, I will use a hash set because I need fast lookup. I will iterate through the array once, and for every element, I will check whether it is already present in the set. If it is present, I will return it as duplicate. Otherwise, I will add it to the set. This gives O(n) time complexity.**
