"""demofile.py

Python demo showing common operations for:
- list
- tuple
- set
- dictionary
"""


def demo_lists():
    print("--- Lists ---")
    numbers = [10, 20, 30, 40, 50]
    print("Original list:", numbers)

    numbers.append(60)
    print("After append(60):", numbers)

    numbers.remove(20)
    print("After remove(20):", numbers)

    print("First element:", numbers[0])
    print("Last element:", numbers[-1])
    print("Slice [1:4]:", numbers[1:4])

    numbers[2] = 35
    print("After change index 2 to 35:", numbers)

    print("Iterate over list:")
    for value in numbers:
        print(value, end=" ")
    print("\n")


def demo_tuples():
    print("--- Tuples ---")
    point = (3, 5)
    print("Tuple:", point)

    colors = ("red", "green", "blue")
    print("Colors tuple:", colors)
    print("First color:", colors[0])
    print("Tuple length:", len(colors))

    # Tuples are immutable - this would raise an error if uncommented
    # colors[1] = "yellow"

    print("Count of 'red' in colors:", colors.count("red"))
    print("Index of 'blue':", colors.index("blue"))
    print()


def demo_sets():
    print("--- Sets ---")
    unique_numbers = {1, 2, 3, 2, 1}
    print("Set with duplicates removed:", unique_numbers)

    unique_numbers.add(4)
    print("After add(4):", unique_numbers)

    unique_numbers.discard(2)
    print("After discard(2):", unique_numbers)

    other_set = {3, 4, 5, 6}
    print("Other set:", other_set)
    print("Union:", unique_numbers | other_set)
    print("Intersection:", unique_numbers & other_set)
    print("Difference (unique_numbers - other_set):", unique_numbers - other_set)
    print("Is 3 in unique_numbers?", 3 in unique_numbers)
    print()


def demo_dictionary():
    print("--- Dictionary ---")
    student = {
        "name": "Alice",
        "age": 22,
        "major": "Computer Science",
    }
    print("Dictionary:", student)
    print("Name:", student["name"])
    print("Major:", student.get("major"))

    student["age"] = 23
    student["country"] = "USA"
    print("After update:", student)

    print("Keys:", list(student.keys()))
    print("Values:", list(student.values()))
    print("Items:", list(student.items()))

    print("Iterate over dictionary items:")
    for key, value in student.items():
        print(f"{key}: {value}")
    print()


if __name__ == "__main__":
    demo_lists()
    demo_tuples()
    demo_sets()
    demo_dictionary()
