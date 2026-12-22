Task 1 – CRUD API Endpoint
Estimated Time: 25 minutes

Requirements
Implement a REST API endpoint that creates a new user.

Use the HTTP POST method.
Accept user information in JSON format.
Validate required fields.
Generate a unique user ID.
Return appropriate HTTP status codes.
Inputs

json
{
  "name": "John Doe",
  "email": "john@example.com"
}
Outputs

json
{
  "id": "12345",
  "name": "John Doe",
  "email": "john@example.com"
}
Acceptance Criteria
Returns HTTP 201 when a user is successfully created.
Returns HTTP 400 when required fields are missing.
Rejects invalid email addresses.
Generates a unique ID for each user.
Returns the created user as JSON.
Task 2 – Input Validation Function
Estimated Time: 15 minutes

Requirements
Create a function that validates registration information.

The function must:

Check that the username is not empty.
Verify that the email has a valid format.
Ensure the password contains at least 8 characters.
Return clear validation messages.
Inputs

json
{
  "username": "developer01",
  "email": "developer@example.com",
  "password": "secure123"
}
Outputs

json
{
  "valid": true,
  "errors": []
}
For invalid information:


json
{
  "valid": false,
  "errors": [
    "Password must contain at least 8 characters"
  ]
}
Acceptance Criteria
Accepts valid registration information.
Rejects empty usernames.
Rejects incorrectly formatted email addresses.
Rejects passwords shorter than 8 characters.
Returns a structured JSON-compatible result.
Handles multiple validation errors in one request.
Task 3 – Debugging and Error Handling
Estimated Time: 20 minutes

Requirements
Create or repair a function that calculates the average of a list of numbers.

The function must:

Accept a list of numeric values.
Calculate the arithmetic average.
Handle empty lists.
Reject invalid input values.
Prevent division-by-zero errors.
Inputs

json
{
  "numbers": [10, 20, 30, 40, 50]
}
Outputs

json
{
  "average": 30
}
For an empty list:


json
{
  "error": "Cannot calculate average of an empty list"
}
Acceptance Criteria
Correctly calculates the average.
Returns 30 for the example input.
Handles empty lists without crashing.
Rejects non-numeric values.
Provides meaningful error messages.
Task 4 – Unit Testing
Estimated Time: 20 minutes

Requirements
Write unit tests for a function that determines whether a number is even or odd.

The function must return:

Even when the number is divisible by 2.
Odd when the number is not divisible by 2.
An appropriate error for invalid input.
Use Python and the unittest framework.

Inputs

python
is_even(10)
is_even(7)
is_even(0)
Outputs

text
Even
Odd
Even
Acceptance Criteria
Tests positive even numbers.
Tests positive odd numbers.
Tests zero.
Tests negative numbers.
Tests invalid input.
All valid unit tests pass.
