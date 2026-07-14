"""
python_classes_demo.py

A simple Python class/object demonstration.
Shows class definition, instance methods, class attributes,
inheritance, and object interaction.
"""

class Person:
    """A basic class representing a person."""

    species = "Homo sapiens"  # class attribute shared by all instances

    def __init__(self, name: str, age: int):
        self.name = name  # instance attribute
        self.age = age    # instance attribute

    def greet(self) -> str:
        """Return a greeting from the person."""
        return f"Hello, my name is {self.name}."

    def celebrate_birthday(self) -> None:
        """Increase age by one and print a birthday message."""
        self.age += 1
        print(f"Happy birthday, {self.name}! You are now {self.age}.")

    def info(self) -> str:
        """Return a formatted string with basic info."""
        return f"{self.name} is {self.age} years old and belongs to {Person.species}."


class Student(Person):
    """A student is a person with a school and grades."""

    def __init__(self, name: str, age: int, school: str):
        super().__init__(name, age)
        self.school = school
        self.grades = []

    def add_grade(self, grade: float) -> None:
        """Add a grade to the student's grade list."""
        self.grades.append(grade)

    def average_grade(self) -> float:
        """Return the average grade or 0.0 when there are no grades."""
        return sum(self.grades) / len(self.grades) if self.grades else 0.0

    def info(self) -> str:
        """Return a formatted string with student-specific info."""
        average = self.average_grade()
        return (
            f"{self.name} is {self.age} years old, attends {self.school}, "
            f"and has an average grade of {average:.2f}."
        )


class Rectangle:
    """A simple shape class for rectangles."""

    def __init__(self, width: float, height: float):
        self.width = width
        self.height = height

    def area(self) -> float:
        """Return the rectangle area."""
        return self.width * self.height

    def perimeter(self) -> float:
        """Return the rectangle perimeter."""
        return 2 * (self.width + self.height)

    def __str__(self) -> str:
        return f"Rectangle(width={self.width}, height={self.height})"


def demonstrate_classes() -> None:
    """Demonstrate creating and using class instances."""
    print("--- Person example ---")
    alice = Person("Alice", 30)
    print(alice.greet())
    print(alice.info())
    alice.celebrate_birthday()
    print()

    print("--- Student example ---")
    bob = Student("Bob", 20, "Greenwood University")
    bob.add_grade(88.5)
    bob.add_grade(91.0)
    bob.add_grade(79.5)
    print(bob.greet())
    print(bob.info())
    print(f"Grades: {bob.grades}")
    print()

    print("--- Rectangle example ---")
    rect = Rectangle(4.0, 6.5)
    print(rect)
    print(f"Area: {rect.area()}")
    print(f"Perimeter: {rect.perimeter()}")


if __name__ == "__main__":
    demonstrate_classes()
