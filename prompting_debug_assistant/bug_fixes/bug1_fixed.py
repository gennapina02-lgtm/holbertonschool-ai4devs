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

assert calculate_average([82, 91, 76, 88]) == 84.25
assert calculate_average([]) == 0
assert calculate_average([10]) == 10
