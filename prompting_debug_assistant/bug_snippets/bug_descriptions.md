Bug Snippet Descriptions

These intentionally flawed code examples are designed for debugging practice. Each example contains an error that should be identified and corrected.

Bug 1 – bug1.py

Intended behavior: Calculate and return the average of a list of numbers. If the list is empty, return 0.

Issue type: Syntax error

Notes: The function definition and control structures have incorrect indentation or missing syntax elements.

Bug 2 – bug2.js

Intended behavior: Apply a 10% discount when the purchase amount is $100 or more. Purchases below $100 should remain unchanged.

Issue type: Logical error

Notes: The conditional statement uses the wrong comparison operator, causing the discount to be applied to the wrong purchases.

Bug 3 – bug3.py

Intended behavior: Look up a username in the users dictionary and return the associated email address.

Issue type: Runtime exception

Notes: The requested username may not exist in the dictionary, which can cause a KeyError. The function call also contains a syntax issue.

Bug 4 – bug4.java

Intended behavior: Print every task in the list, including the final item.

Issue type: Off-by-one error

Notes: The loop condition stops iteration before reaching the final element of the list.

Bug 5 – bug5.js

Intended behavior: Add all item prices and return a numeric total of 24.75.

Issue type: Misuse of data types / library

Notes: The reduce() method starts with an empty string, causing string concatenation instead of numeric addition. The code also contains syntax and spelling errors.