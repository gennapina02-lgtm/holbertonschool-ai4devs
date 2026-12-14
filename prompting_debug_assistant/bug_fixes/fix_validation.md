Fix Validation Report

All five corrected programs were tested using their respective language runtimes.

Bug 1 – bug1_fixed.py

Test 1: Normal input

Input: [82, 91, 76, 88]
Expected: 84.25
Actual: 84.25
Status: PASS

Test 2: Empty list

Input: []
Expected: 0
Actual: 0
Status: PASS

Test 3: Single element

Input: [10]
Expected: 10
Actual: 10
Status: PASS

Execution command: python3 bug1_fixed.py

Result: All assertions passed. The program executed without errors.

Bug 2 – bug2_fixed.js

Test 1: Purchase below $100

Input: 45
Expected: 45
Actual: 45
Status: PASS

Test 2: Purchase above $100

Input: 150
Expected: 135
Actual: 135
Status: PASS

Test 3: Purchase exactly $100

Input: 100
Expected: 90
Actual: 90
Status: PASS

Execution command: node bug2_fixed.js

Result: All console assertions passed. The discount is correctly applied only when the purchase is at least $100.

Bug 3 – bug3_fixed.py

Test 1: Existing username

Input: "maya"
Expected: "maya@example.com"
Actual: "maya@example.com"
Status: PASS

Test 2: Another existing username

Input: "leo"
Expected: "leo@example.com"
Actual: "leo@example.com"
Status: PASS

Test 3: Missing username

Input: "nina"
Expected: "User not found"
Actual: "User not found"
Status: PASS

Execution command: python3 bug3_fixed.py

Result: All assertions passed. Missing usernames are handled without raising a KeyError.

Bug 4 – bug4_fixed.java

Test 1: Print all list elements

Input: ["Read", "Practice", "Review", "Submit"]
Expected:
Read
Practice
Review
Submit

Actual:
Read
Practice
Review
Submit

Status: PASS

Test 2: Verify list size

Expected: task.size() == 4
Actual: Assertion passed.
Status: PASS

Execution commands:

javac bug4_fixed.java
java -ea Bug4

Result: Both assertions passed. The final list element is included.

Bug 5 – bug5_fixed.js

Test 1: Calculate numeric total

Input: ["12.50", "8.25", "4.00"]
Expected: 24.75
Actual: 24.75
Status: PASS

Test 2: Verify numeric data type

Expected: number
Actual: number
Status: PASS

Test 3: Empty array

Input: []
Expected: 0
Actual: 0
Status: PASS

Execution command: node bug5_fixed.js

Result: All console assertions passed. The prices are converted into numbers before addition.
