// Simple console "form" demonstrating use of references in C++
#include <iostream>
#include <string>
#include <limits>

void inputString(const std::string& prompt, std::string& out) {
    std::cout << prompt;
    std::getline(std::cin, out);
}

void inputInt(const std::string& prompt, int& out) {
    std::cout << prompt;
    while (!(std::cin >> out)) {
        std::cin.clear();
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
        std::cout << "Invalid number. " << prompt;
    }
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
}

void printForm(const std::string& name, int age, const std::string& email) {
    std::cout << "\n--- Form Summary ---\n";
    std::cout << "Name: " << name << "\n";
    std::cout << "Age: " << age << "\n";
    std::cout << "Email: " << email << "\n";
}

int main() {
    std::string name;
    int age = 0;
    std::string email;

    // `prompt` is passed by const reference, `out` is an output reference
    inputString("Enter your name: ", name);
    inputInt("Enter your age: ", age);
    inputString("Enter your email: ", email);

    printForm(name, age, email);
    return 0;
}
