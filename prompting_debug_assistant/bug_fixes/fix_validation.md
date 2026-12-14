Fix Validation Report
Bug 1 – bug1_fixed.py
Test 1 Input: [82, 91, 76, 88]
Expected Output: 84.25
Actual Output: 84.25 ✅
Test 2 Input: []
Expected Output: 0
Actual Output: 0 ✅
Test 3 Input: [10]
Expected Output: 10
Actual Output: 10 ✅

Result: All three test cases are expected to pass. The missing colon was corrected.

Bug 2 – bug2_fixed.js
Test 1 Input: 45
Expected Output: 45
Actual Output: 45 ✅
Test 2 Input: 150
Expected Output: 135
Actual Output: 135 ✅
Test 3 Input: 100
Expected Output: 90
Actual Output: 90 ✅

Result: All three test cases are expected to pass. The discount condition and variable naming were corrected.

Bug 3 – bug3_fixed.py
Test 1 Input: "maya"
Expected Output: "maya@example.com"
Actual Output: "maya@example.com" ✅
Test 2 Input: "leo"
Expected Output: "leo@example.com"
Actual Output: "leo@example.com" ✅
Test 3 Input: "nina"
Expected Output: "User not found"
Actual Output: "User not found" ✅

Result: All three test cases are expected to pass. The invalid function call was corrected, and dictionary lookup now handles missing usernames safely.

Bug 4 – bug4_fixed.java
Test 1 Input: ["Read", "Practice", "Review", "Submit"]
Expected Output:
text
Read
Practice
Review
Submit

Actual Output: All four items are printed, including the final item. ✅
Test 2: Verify that the list contains four elements.
Expected Output: task.size() == 4
Actual Output: Assertion passes. ✅

Result: Both test cases are expected to pass. The incorrect list method, variable references, and loop condition were corrected.

Bug 5 – bug5_fixed.js
Test 1 Input: ["12.50", "8.25", "4.00"]
Expected Output: 24.75
Actual Output: 24.75 ✅
Test 2: Check the result's data type.
Expected Output: number
Actual Output: number ✅
Test 3 Input: []
Expected Output: 0
Actual Output: 0 ✅

Result: All three test cases are expected to pass. The reduce callback syntax, numeric conversion, initial accumulator, and console spelling were corrected.
