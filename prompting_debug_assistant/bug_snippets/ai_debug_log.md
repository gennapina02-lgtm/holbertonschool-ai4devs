AI Debugging Log
Bug 1 – Syntax Error (Python)

AI Diagnosis:

The function definition is missing a colon (:) after def calculate_average(numbers). Python requires a colon at the end of function definitions to begin the function body.

Suggested Fix:

Add a colon after the function parameters.

python
def calculate_average(numbers):
    if len(numbers) == 0:
        return 0
    total = 0
    for number in numbers:
        total += number
    average = total / len(numbers)
    return average

scores = [82, 91, 76, 88]
print("Average:", calculate_average(scores))


Alternative Fixes Tested: None.

Result: Fix works as expected. The program calculates and prints the average: 84.25.

Bug 2 – Logical Error (JavaScript)

AI Diagnosis:

The discount condition is reversed. The intended behavior is to apply a 10% discount when the purchase is at least $100. However, the condition price < 100 applies the discount to smaller purchases instead.

There is also a variable naming typo: largeOrfer is declared, but largeOrder is used in the console statement. This causes a ReferenceError.

Suggested Fix:

Change the condition to price >= 100 and correct the variable name.

javascript
function calculateTotal(price) {
    let total = price;

    if (price >= 100) {
        total = price * 0.90;
    }
    return total;
}

const smallOrder = calculateTotal(45);
const largeOrder = calculateTotal(150);

console.log("Small order:", smallOrder);
console.log("Large order:", largeOrder);


Alternative Fixes Tested: None.

Result: Fix works as expected. The small order remains $45, and the large order receives a 10% discount, resulting in $135.

Bug 3 – Runtime Exception (Python)

AI Diagnosis:

There are two issues in this snippet.

The function call get email(requested_user) is invalid Python syntax. The function is named get_email, so the underscore must be included.
The requested username "nina" does not exist in the users dictionary. Accessing users["nina"] raises a KeyError.

Suggested Fix:

Use the dictionary's .get() method to safely retrieve the email and provide a fallback message when the username does not exist.

python
users = {
    "maya": "maya@example.com",
    "leo": "leo@example.com",
    "sam": "sam@example.com",
}

def get_email(username):
    email = users.get(username)
    if email is None:
        return "User not found"
    return email

requested_user = "nina"

print("Email:", get_email(requested_user))


Alternative Fixes Tested: None.

Result: Fix works as expected. The program no longer raises a KeyError and prints Email: User not found.

Bug 4 – Off-by-One Loop Error (Java)

AI Diagnosis:

The loop condition i < tasks.size() - 1 stops the loop before reaching the final list element. To print every item, the loop must continue while i is less than the list size.

There are also two additional errors:

Arrays.asLit() is misspelled. The correct method is Arrays.asList().
The list is declared as task, but the loop references tasks. The variable names must match.

Suggested Fix:

Correct the method name, use a consistent list variable name, and change the loop condition to i < task.size().

java
import java.util.Arrays;
import java.util.List;

public class Bug4 {
    public static void main(String[] args) {
        List<String> task = Arrays.asList(
            "Read", "Practice", "Review", "Submit"
        );

        for (int i = 0; i < task.size(); i++) {
            System.out.println(task.get(i));
        }
    }
}


Alternative Fixes Tested: None.

Result: Fix works as expected. The program prints all four items, including the final item, Submit.

Bug 5 – Misuse of Data Types / Library (JavaScript)

AI Diagnosis:

There are three issues in this snippet.

The reduce() callback has invalid syntax because the arrow function operator (=>) is missing.
The initial value of reduce() is an empty string (""). Since the prices are also strings, the + operator performs string concatenation instead of numeric addition.
concole.log is misspelled. The correct method is console.log.

Suggested Fix:

Use an arrow function with reduce(), convert each price into a number using Number(), and initialize the accumulator with numeric zero.

javascript
const prices = ["12.50", "8.25", "4.00"];

function calculateTotal(items) {
    const total = items.reduce((sum, price) => {
        return sum + Number(price);
    }, 0);

    return total;
}

const total = calculateTotal(prices);

console.log("Total:", total);
console.log("Is total a number?", typeof total === "number");


Alternative Fixes Tested: None.

Result: Fix works as expected. The program calculates the numeric total as 24.75 and confirms that the result is a number (true).

