"""
Python Operators Demo
Demonstrates various types of operators in Python
"""

# ============================================================================
# 1. ARITHMETIC OPERATORS
# ============================================================================
print("=" * 70)
print("1. ARITHMETIC OPERATORS")
print("=" * 70)

a = 10
b = 3

print(f"a = {a}, b = {b}")
print(f"Addition (a + b): {a + b}")
print(f"Subtraction (a - b): {a - b}")
print(f"Multiplication (a * b): {a * b}")
print(f"Division (a / b): {a / b}")
print(f"Floor Division (a // b): {a // b}")
print(f"Modulus (a % b): {a % b}")
print(f"Exponentiation (a ** b): {a ** b}")

# ============================================================================
# 2. COMPARISON OPERATORS
# ============================================================================
print("\n" + "=" * 70)
print("2. COMPARISON OPERATORS")
print("=" * 70)

x = 15
y = 15
z = 10

print(f"x = {x}, y = {y}, z = {z}")
print(f"Equal (x == y): {x == y}")
print(f"Not Equal (x != z): {x != z}")
print(f"Greater Than (x > z): {x > z}")
print(f"Less Than (z < x): {z < x}")
print(f"Greater or Equal (x >= y): {x >= y}")
print(f"Less or Equal (z <= x): {z <= x}")

# ============================================================================
# 3. LOGICAL OPERATORS
# ============================================================================
print("\n" + "=" * 70)
print("3. LOGICAL OPERATORS")
print("=" * 70)

condition1 = True
condition2 = False

print(f"condition1 = {condition1}, condition2 = {condition2}")
print(f"AND (condition1 and condition2): {condition1 and condition2}")
print(f"OR (condition1 or condition2): {condition1 or condition2}")
print(f"NOT (not condition1): {not condition1}")
print(f"NOT (not condition2): {not condition2}")

# Example with numbers
print("\nWith numeric conditions:")
num1 = 20
num2 = 5
print(f"num1 = {num1}, num2 = {num2}")
print(f"(num1 > 15) and (num2 < 10): {(num1 > 15) and (num2 < 10)}")
print(f"(num1 > 25) or (num2 < 10): {(num1 > 25) or (num2 < 10)}")

# ============================================================================
# 4. ASSIGNMENT OPERATORS
# ============================================================================
print("\n" + "=" * 70)
print("4. ASSIGNMENT OPERATORS")
print("=" * 70)

# Basic assignment
value = 50
print(f"Basic assignment: value = {value}")

# Addition assignment
value += 10
print(f"After += 10: value = {value}")

# Subtraction assignment
value -= 5
print(f"After -= 5: value = {value}")

# Multiplication assignment
value *= 2
print(f"After *= 2: value = {value}")

# Division assignment
value /= 5
print(f"After /= 5: value = {value}")

# Floor division assignment
value //= 2
print(f"After //= 2: value = {value}")

# Modulus assignment
value %= 3
print(f"After %= 3: value = {value}")

# Exponentiation assignment
value = 2
value **= 3
print(f"After **= 3 (with value=2): value = {value}")

# ============================================================================
# 5. IDENTITY OPERATORS
# ============================================================================
print("\n" + "=" * 70)
print("5. IDENTITY OPERATORS")
print("=" * 70)

list1 = [1, 2, 3]
list2 = [1, 2, 3]
list3 = list1

print(f"list1 = {list1}")
print(f"list2 = {list2}")
print(f"list3 = list1")
print(f"list1 is list2: {list1 is list2}")  # Different objects
print(f"list1 is list3: {list1 is list3}")  # Same object
print(f"list1 is not list2: {list1 is not list2}")
print(f"list1 == list2: {list1 == list2}")  # Equal values

# With None
x = None
print(f"\nx = None")
print(f"x is None: {x is None}")
print(f"x is not None: {x is not None}")

# ============================================================================
# 6. MEMBERSHIP OPERATORS
# ============================================================================
print("\n" + "=" * 70)
print("6. MEMBERSHIP OPERATORS")
print("=" * 70)

fruits = ["apple", "banana", "cherry"]
number = 5
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

print(f"fruits = {fruits}")
print(f"number = {number}")
print(f"numbers = {numbers}")
print(f"'apple' in fruits: {'apple' in fruits}")
print(f"'orange' in fruits: {'orange' in fruits}")
print(f"'apple' not in fruits: {'apple' not in fruits}")
print(f"{number} in numbers: {number in numbers}")
print(f"15 not in numbers: {15 not in numbers}")

# With strings
text = "hello world"
print(f"\ntext = '{text}'")
print(f"'world' in text: {'world' in text}")
print(f"'xyz' in text: {'xyz' in text}")

# ============================================================================
# 7. BITWISE OPERATORS
# ============================================================================
print("\n" + "=" * 70)
print("7. BITWISE OPERATORS")
print("=" * 70)

m = 12  # Binary: 1100
n = 10  # Binary: 1010

print(f"m = {m} (binary: {bin(m)})")
print(f"n = {n} (binary: {bin(n)})")
print(f"Bitwise AND (m & n): {m & n} (binary: {bin(m & n)})")
print(f"Bitwise OR (m | n): {m | n} (binary: {bin(m | n)})")
print(f"Bitwise XOR (m ^ n): {m ^ n} (binary: {bin(m ^ n)})")
print(f"Bitwise NOT (~m): {~m}")
print(f"Left Shift (m << 2): {m << 2} (binary: {bin(m << 2)})")
print(f"Right Shift (m >> 2): {m >> 2} (binary: {bin(m >> 2)})")

# ============================================================================
# 8. OPERATOR PRECEDENCE
# ============================================================================
print("\n" + "=" * 70)
print("8. OPERATOR PRECEDENCE")
print("=" * 70)

result1 = 2 + 3 * 4
result2 = (2 + 3) * 4
result3 = 10 - 5 - 2
result4 = 2 ** 3 ** 2  # Right associative

print(f"2 + 3 * 4 = {result1}  (multiplication first)")
print(f"(2 + 3) * 4 = {result2}  (parentheses first)")
print(f"10 - 5 - 2 = {result3}  (left to right)")
print(f"2 ** 3 ** 2 = {result4}  (right associative)")

# Order of precedence (highest to lowest)
print("\nOperator Precedence (Highest to Lowest):")
print("1. **           (Exponentiation)")
print("2. ~            (Bitwise NOT)")
print("3. * / // %     (Multiplication, Division, Floor Division, Modulus)")
print("4. + -          (Addition, Subtraction)")
print("5. << >>        (Bitwise shifts)")
print("6. &            (Bitwise AND)")
print("7. ^            (Bitwise XOR)")
print("8. |            (Bitwise OR)")
print("9. == != < > <= >= is in  (Comparison, Identity, Membership)")
print("10. not         (Logical NOT)")
print("11. and         (Logical AND)")
print("12. or          (Logical OR)")

# ============================================================================
# 9. CHAINED COMPARISONS
# ============================================================================
print("\n" + "=" * 70)
print("9. CHAINED COMPARISONS")
print("=" * 70)

age = 25

print(f"age = {age}")
print(f"18 < age < 65: {18 < age < 65}")
print(f"10 <= age <= 20: {10 <= age <= 20}")
print(f"age > 21 and age < 30: {age > 21 and age < 30}")

# ============================================================================
# 10. PRACTICAL EXAMPLES
# ============================================================================
print("\n" + "=" * 70)
print("10. PRACTICAL EXAMPLES")
print("=" * 70)

# Example 1: Temperature range check
temperature = 22
print(f"\nTemperature: {temperature}°C")
print(f"Is comfortable? (18 <= temp <= 25): {18 <= temperature <= 25}")

# Example 2: Discount calculation
price = 100
discount_rate = 0.15
final_price = price * (1 - discount_rate)
print(f"\nOriginal price: ${price}")
print(f"Discount rate: {discount_rate * 100}%")
print(f"Final price: ${final_price}")

# Example 3: Validation
username = "john_doe"
is_valid = len(username) >= 3 and len(username) <= 20
print(f"\nUsername: {username}")
print(f"Is valid (3-20 chars)? {is_valid}")

# Example 4: Bitwise operations for flags
READ = 4      # 100
WRITE = 2     # 010
EXECUTE = 1   # 001

permissions = READ | WRITE  # User can read and write
print(f"\nPermissions = READ | WRITE = {permissions}")
print(f"Can read? {(permissions & READ) != 0}")
print(f"Can write? {(permissions & WRITE) != 0}")
print(f"Can execute? {(permissions & EXECUTE) != 0}")

print("\n" + "=" * 70)
print("END OF OPERATORS DEMO")
print("=" * 70)
