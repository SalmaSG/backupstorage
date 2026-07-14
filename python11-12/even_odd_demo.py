"""even_odd_demo.py

Simple Python demo showing how to check whether numbers are even or odd.
This file includes functions for single values, a list of numbers, and
interactive input behavior for a real-time demonstration.
"""


def is_even(number):
    """Return True if the number is even, otherwise False."""
    return number % 2 == 0


def is_odd(number):
    """Return True if the number is odd, otherwise False."""
    return number % 2 != 0


def classify_number(number):
    """Return a string classification for a number."""
    if is_even(number):
        return f"{number} is even"
    return f"{number} is odd"


def classify_numbers(numbers):
    """Classify a list of numbers as even or odd."""
    return [classify_number(n) for n in numbers]


def run_demo():
    print("--- Even/Odd Demo ---")

    sample_numbers = [1, 2, 3, 10, 15, 24]
    classifications = classify_numbers(sample_numbers)
    for result in classifications:
        print(result)

    test_value = 42
    print(f"\nSingle test: {classify_number(test_value)}")

    user_input = input("Enter a number to classify (or press Enter to skip): ")
    if user_input.strip():
        try:
            value = int(user_input)
            print(classify_number(value))
        except ValueError:
            print("Please enter a valid integer.")
    else:
        print("No number entered. Demo complete.")


if __name__ == "__main__":
    run_demo()
