"""python_functions_demo.py

A beginner-friendly introduction to Python functions.
This file demonstrates:
- simple function definitions
- arguments and return values
- default values
- keyword arguments
- variable-length arguments
- lambdas
- nested functions
- docstrings and comments
"""

# A simple function with no arguments and no return value
# This function prints a greeting message.
def greet():
    """Print a greeting message to the user."""
    print("Hello! Welcome to Python functions.")


# A function with parameters and a return value
# Parameters allow the function to accept input values.
def add_numbers(x, y):
    """Return the sum of two numbers."""
    return x + y


# A function with a default argument value
# If the caller omits the second value, the function uses the default.
def power(base, exponent=2):
    """Return base raised to the exponent (default is square)."""
    return base ** exponent


# A function that accepts keyword-only arguments and variable arguments
# *args collects extra positional values, **kwargs collects extra named values.
def describe_person(name, age, *hobbies, city="Unknown", **additional_info):
    """Print a description of a person with optional hobbies and extra details."""
    print(f"Name: {name}")
    print(f"Age: {age}")
    print(f"City: {city}")
    if hobbies:
        print("Hobbies:")
        for hobby in hobbies:
            print(f" - {hobby}")
    if additional_info:
        print("Additional info:")
        for key, value in additional_info.items():
            print(f" - {key}: {value}")


# Function demonstrating a lambda expression
# Lambdas are small anonymous functions used for simple operations.
square = lambda x: x * x


# Nested function example (closure)
# The inner function uses a value from the outer function.
def make_multiplier(factor):
    """Return a function that multiplies its input by the given factor."""
    def multiplier(number):
        return number * factor
    return multiplier


# Example usage in a main block
# The __name__ check makes the code safe to import from other files.
if __name__ == "__main__":
    greet()

    result = add_numbers(5, 7)
    print(f"5 + 7 = {result}")

    squared_value = power(4)
    print(f"4 squared = {squared_value}")

    cubed_value = power(4, exponent=3)
    print(f"4 cubed = {cubed_value}")

    describe_person(
        "Ava",
        28,
        "painting",
        "cycling",
        city="Seattle",
        profession="Designer",
        pet="cat"
    )

    print(f"Square of 6 using lambda = {square(6)}")

    triple = make_multiplier(3)
    print(f"3 times 7 = {triple(7)}")
