# week2: Assignments covered basic JavaScript concepts

## Day1:

# breakOutAssignment 1: To print duplicates in an array

- Used nested for loops to find duplicate numbers in an array
- Used num.length in loop condition to control when the loop stops
- Used j = i + 1 to start comparing from the next index instead of the same index
- Used num[i] to print the duplicate value, num[j] would also return the same value when both are equal

# breakOutAssignment 2: reverse a String

- Initialized the reverse variable with an empty string ("")
- Used string.length - 1 to get the last index ("Testleaf" is 7)
- used condition i >= 0 to continue the loop until index 0 is reached
- used (--) decrement to decrease the index by 1 and move backwards through the string
- used reverse = reverse + string[i] to add each character to the new string in reverse order.

# Home Assignments 1: Write JavaScript programs using different array methods instead of loops.

- Used set of array methods to access, check, add, remove, and manipulate array elements without using loops

# Home Assignment 2: To find the total sum of all numbers present in an array

- Declared the variable to store the sum
- Used for loop to iterate through the array
- Used the addition (+) operator to calculate the sum of all numbers

# Home Assignment 3: String Anagram

- Need assistance for string keyword manipulation 



# Home Assignment 4: Reverse a string and check for palindromes

- created a function to reverse the string
- used reverse = reverse + string[i] to add each character to the new string in reverse order
- checked if the reverse string and original string are the same
- Using checkPalindrome function with two different string values to check whether each one is a palindrome

## Day2: Functions

# Home Assignment: use callbacks to handle asynchronous tasks

- Declared a global variable browser using const and assigned the value "Chrome" Since const is used so the variable cannot be reassigned
- Created function as printBrowserVersion() to display the browser version using console.log()
- Created function as checkBrowserVersion() that accepts callback function as an argument
- Used setTimeout() to simulate a 2sec delay
- Invoked the callback function using callback(browser) and passed the browser value to it
- Called checkBrowserVersion() by passing printBrowserVersion as a callback function


## Tech stack

- JavaScript
- Node.js
- Visual Studio Code
