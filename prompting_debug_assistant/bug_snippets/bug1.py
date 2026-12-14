# Bug 1: Syntax error
# Intended: Calculate the average of a list of numbers.

def calculate_average(numbers)
    if len(numbers) == 0:
        return 0
    total = 0
    for number in numbers:
        total += number
    average = total / len(numbers)
    return average

scores = [82, 91, 76, 88,]
print("Average:", calculate_average(scores))
