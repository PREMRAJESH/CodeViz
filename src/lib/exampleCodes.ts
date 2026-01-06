export const EXAMPLE_CODES = {
    bubbleSort: {
        javascript: `// Bubble Sort Algorithm
function bubbleSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  
  return arr;
}

// Test the algorithm
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log("Original:", numbers);
const sorted = bubbleSort(numbers);
console.log("Sorted:", sorted);`,
        python: `# Bubble Sort Algorithm
def bubble_sort(arr):
    n = len(arr)
    
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                # Swap elements
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    
    return arr

# Test the algorithm
numbers = [64, 34, 25, 12, 22, 11, 90]
print("Original:", numbers)
sorted_arr = bubble_sort(numbers)
print("Sorted:", sorted_arr)`,
        java: `// Bubble Sort Algorithm
public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap elements
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        bubbleSort(numbers);
    }
}`,
        c: `#include <stdio.h>

// Bubble Sort Algorithm
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

int main() {
    int numbers[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(numbers) / sizeof(numbers[0]);
    
    bubbleSort(numbers, n);
    
    return 0;
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

// Bubble Sort Algorithm
void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(numbers);
    
    return 0;
}`
    },

    quickSort: {
        javascript: `// Quick Sort Algorithm
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log("Original:", numbers);
const sorted = quickSort([...numbers]);
console.log("Sorted:", sorted);`,
        python: `# Quick Sort Algorithm
def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

numbers = [64, 34, 25, 12, 22, 11, 90]
print("Original:", numbers)
sorted_arr = quick_sort(numbers[:])
print("Sorted:", sorted_arr)`
    },

    binarySearch: {
        javascript: `// Binary Search Algorithm
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid;
    }
    
    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}

const sortedArray = [11, 12, 22, 25, 34, 64, 90];
const target = 25;
console.log("Array:", sortedArray);
console.log("Target:", target);
const result = binarySearch(sortedArray, target);
console.log("Found at index:", result);`,
        python: `# Binary Search Algorithm
def binary_search(arr, target):
    left = 0
    right = len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

sorted_array = [11, 12, 22, 25, 34, 64, 90]
target = 25
print("Array:", sorted_array)
print("Target:", target)
result = binary_search(sorted_array, target)
print("Found at index:", result)`
    },

    fibonacci: {
        javascript: `// Fibonacci Sequence
function fibonacci(n) {
  if (n <= 1) {
    return n;
  }
  
  let a = 0, b = 1;
  const sequence = [a, b];
  
  for (let i = 2; i < n; i++) {
    const next = a + b;
    sequence.push(next);
    a = b;
    b = next;
  }
  
  return sequence;
}

const n = 10;
console.log("Fibonacci of", n);
const result = fibonacci(n);
console.log("Result:", result);`,
        python: `# Fibonacci Sequence
def fibonacci(n):
    if n <= 1:
        return [0] if n == 0 else [0, 1]
    
    a, b = 0, 1
    sequence = [a, b]
    
    for i in range(2, n):
        next_val = a + b
        sequence.append(next_val)
        a, b = b, next_val
    
    return sequence

n = 10
print(f"Fibonacci of {n}")
result = fibonacci(n)
print("Result:", result)`
    },

    factorial: {
        javascript: `// Factorial - Recursive and Iterative
function factorialRecursive(n) {
  if (n <= 1) {
    return 1;
  }
  return n * factorialRecursive(n - 1);
}

function factorialIterative(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

const num = 5;
console.log("Number:", num);
console.log("Recursive:", factorialRecursive(num));
console.log("Iterative:", factorialIterative(num));`,
        python: `# Factorial - Recursive and Iterative
def factorial_recursive(n):
    if n <= 1:
        return 1
    return n * factorial_recursive(n - 1)

def factorial_iterative(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

num = 5
print(f"Number: {num}")
print(f"Recursive: {factorial_recursive(num)}")
print(f"Iterative: {factorial_iterative(num)}")`
    }
};

export type ExampleKey = keyof typeof EXAMPLE_CODES;
export type LanguageKey = "javascript" | "python" | "java" | "c" | "cpp";
