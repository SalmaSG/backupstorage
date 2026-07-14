# loops_demo.py
# This file explains how to use loops in Python.
# It covers for loops, while loops, and common loop patterns.

# 1. For loop: iterate over a sequence (like a list or string)
print("1. For loop over a list:")
numbers = [1, 2, 3, 4, 5]
for number in numbers:
    print(number)

print("\n2. For loop over a string:")
message = "hello"
for letter in message:
    print(letter)

# 2. Using range() with for loops
print("\n3. For loop with range():")
for i in range(5):
    print(i)

# range(start, stop, step)
print("\n4. For loop with range(start, stop, step):")
for i in range(1, 10, 2):
    print(i)

# 3. While loop: repeat while a condition is True
print("\n5. While loop example:")
count = 0
while count < 5:
    print(count)
    count += 1

# 4. Loop control statements: break, continue, and else
print("\n6. Using break in a loop:")
for number in numbers:
    if number == 3:
        print("Found 3, stopping the loop")
        break
    print(number)

print("\n7. Using continue in a loop:")
for number in numbers:
    if number % 2 == 0:
        continue
    print(number)

print("\n8. Loop else clause:")
for number in numbers:
    print(number)
else:
    print("Loop finished normally")

# 5. Nested loops
print("\n9. Nested loops example:")
for i in range(1, 4):
    for j in range(1, 4):
        print(f"i={i}, j={j}")

# 6. Practical loop example: summing values
print("\n10. Sum numbers with a loop:")
total = 0
for number in numbers:
    total += number
print("Total:", total)

# 7. Practical loop example: building a new list
print("\n11. Create a new list using a loop:")
squares = []
for number in numbers:
    squares.append(number * number)
print(squares)

# 8. Looping with enumerate and zip
print("\n12. Looping with enumerate:")
for index, value in enumerate(numbers):
    print(index, value)

print("\n13. Looping with zip:")
letters = ['a', 'b', 'c']
for number, letter in zip(numbers, letters):
    print(number, letter)

print("\nEnd of loop examples.")
