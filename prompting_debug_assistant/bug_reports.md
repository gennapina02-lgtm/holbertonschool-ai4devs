Bug Reports – AI Debugging Project
Bug Report 1 – bug1.py

File Name: bug1.py
Programming Language: Python
Bug Category: Syntax Error

Bug Summary:

The program was designed to calculate the average of a list of numbers but could not execute because of a syntax error in the function definition.

Root Cause:

The function definition was missing a colon (:) after its parameters.

Original code:

python
def calculate_average(numbers)


Python requires a colon after function definitions to indicate the beginning of the function body.

Resolution:

AI Suggestion: Add a colon after calculate_average(numbers) to correct the syntax.
Manual Edits: Added assertion tests for a normal list, an empty list, and a single-element list to verify the calculation.

Corrected code:

python
def calculate_average(numbers):
    if len(numbers) == 0:
        return 0

    total = 0
    for number in numbers:
        total += number

    average = total / len(numbers)
    return average


Lessons Learned:

Python function definitions must end with a colon.
Small syntax errors can prevent an entire program from running.
Testing empty lists and single-element lists helps identify edge cases.
Bug Report 2 – bug2.js

File Name: bug2.js
Programming Language: JavaScript
Bug Category: Logical Error

Bug Summary:

The program was intended to apply a 10% discount to purchases of $100 or more. However, the discount was applied to purchases below $100 instead.

Root Cause:

The conditional statement used the wrong comparison operator.

Original code:

javascript
if (price < 100) {
    total = price * 0.90;
}


The condition was reversed. Additionally, the variable largeOrfer was misspelled, while the console statement referenced largeOrder.

Resolution:

AI Suggestion: Change the condition from price < 100 to price >= 100.
Manual Edits: Corrected the variable name and added tests for purchases below, above, and exactly at the $100 threshold.

Corrected code:

javascript
function calculateTotal(price) {
    let total = price;

    if (price >= 100) {
        total = price * 0.90;
    }

    return total;
}


Lessons Learned:

Conditional statements must accurately represent the intended business logic.
Comparison operators such as < and >= can significantly change program behavior.
Boundary testing is important when working with numerical conditions.
Consistent variable naming prevents reference errors.
Bug Report 3 – bug3.py

File Name: bug3.py
Programming Language: Python
Bug Category: Runtime Exception

Bug Summary:

The program was intended to retrieve a user's email address using their username. However, it failed when the requested username did not exist in the dictionary.

Root Cause:

There were two issues:

The function call used get email() instead of the correct function name get_email().
The dictionary lookup attempted to access "nina", which was not present in the dictionary, resulting in a KeyError.

Resolution:

AI Suggestion: Use the dictionary .get() method to safely retrieve values without raising a KeyError.
Manual Edits: Added a fallback message ("User not found") and assertions to test existing and nonexistent usernames.

Corrected code:

python
def get_email(username):
    email = users.get(username)

    if email is None:
        return "User not found"

    return email


Lessons Learned:

Dictionary lookups should account for missing keys.
The .get() method provides a safer alternative to direct dictionary access.
Function names must be referenced consistently.
Programs should handle unexpected or invalid user input gracefully.
Bug Report 4 – bug4.java

File Name: bug4.java
Programming Language: Java
Bug Category: Off-by-One Loop Error

Bug Summary:

The program was intended to print every item in a list, including the final element. However, the loop stopped one position too early.

Root Cause:

The loop condition used:

java
i < task.size() - 1


Subtracting one from the list size caused the loop to skip the final element.

There were also additional naming errors:

Arrays.asLit() should be Arrays.asList().
The list variable was declared as task but referenced elsewhere as tasks.

Resolution:

AI Suggestion: Change the loop condition to i < task.size() so that every element is processed.
Manual Edits: Corrected the method spelling, standardized the list variable name, and added assertions to verify the list size and final element.

Corrected code:

java
List<String> task = Arrays.asList(
    "Read", "Practice", "Review", "Submit"
);

for (int i = 0; i < task.size(); i++) {
    System.out.println(task.get(i));
}


Lessons Learned:

Array and list indexes begin at zero.
Loop conditions must account for the complete collection size.
Off-by-one errors frequently cause missing elements.
Assertions can help verify collection boundaries.
Correct spelling and consistent variable names are essential in Java.
Bug Report 5 – bug5.js

File Name: bug5.js
Programming Language: JavaScript
Bug Category: Data Type and Library Misuse

Bug Summary:

The program was intended to add several item prices and return a numeric total. Instead, the original implementation contained invalid syntax and used string concatenation instead of numerical addition.

Root Cause:

There were three main problems:

The reduce() callback was missing the arrow function operator (=>).
The initial accumulator was an empty string (""), causing the + operator to concatenate strings instead of adding numbers.
The final console statement contained a spelling error: concole.log instead of console.log.

Resolution:

AI Suggestion: Correct the arrow function syntax, initialize reduce() with numeric zero, and convert each price using Number().
Manual Edits: Added assertions to verify the numeric total, the returned data type, and the behavior with an empty array.

Corrected code:

javascript
function calculateTotal(items) {
    const total = items.reduce((sum, price) => {
        return sum + Number(price);
    }, 0);

    return total;
}


Lessons Learned:

JavaScript distinguishes between strings and numbers.
The + operator can perform concatenation instead of arithmetic.
The Number() function can convert numeric strings into numbers.

AI Contributions

The AI assistant helped identify the root causes of the errors and suggested corrections for each buggy snippet.

Manual Contributions

Additional improvements included:

Correcting spelling and variable naming mistakes.
Adding assertions and edge-case tests.
Checking numerical boundaries.
Improving error handling for missing dictionary entries.
Verifying expected data types.
Final Conclusion

The project demonstrated how AI-assisted debugging can help identify programming errors, explain their causes, and suggest practical solutions.

Combining AI-generated suggestions with manual corrections and testing provides a more reliable debugging process. It also reinforces the importance of understanding code rather than simply applying suggested fixes.

All five bugs have corresponding corrected implementations and documented validation cases.