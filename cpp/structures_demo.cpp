#include <iostream>
#include <string>
#include <vector>

struct Person {
    std::string name;
    int age;
};

struct Rectangle {
    double width;
    double height;

    double area() const {
        return width * height;
    }
};

void printPerson(const Person& person) {
    std::cout << "Name: " << person.name << ", Age: " << person.age << '\n';
}

const Person& findOldestPerson(const std::vector<Person>& people) {
    size_t oldestIndex = 0;
    for (size_t i = 1; i < people.size(); ++i) {
        if (people[i].age > people[oldestIndex].age) {
            oldestIndex = i;
        }
    }
    return people[oldestIndex];
}

int main() {
    std::vector<Person> team = {
        {"Alice", 28},
        {"Bob", 34},
        {"Charlie", 22}
    };

    std::cout << "Team members:\n";
    for (const auto& person : team) {
        printPerson(person);
    }

    const Person& oldest = findOldestPerson(team);
    std::cout << "\nOldest team member:\n";
    printPerson(oldest);

    Rectangle rect{4.5, 3.2};
    std::cout << "\nRectangle width=" << rect.width
              << ", height=" << rect.height
              << ", area=" << rect.area() << '\n';

    return 0;
}
