#include <iostream>
#include <string>

// Function declaration (prototype)
int add(int a, int b);

// Function with default parameter
int multiply(int a, int b = 2);

// Function overloading
std::string makeGreeting();
std::string makeGreeting(const std::string &name);

// Pass-by-reference example
void swapValues(int &x, int &y);

// Recursive function
int factorial(int n);

int main() {
    std::cout << "=== C++ Functions Demo ===\n\n";

    int sum = add(5, 7);
    std::cout << "add(5, 7) = " << sum << "\n";

    int product1 = multiply(6);
    int product2 = multiply(6, 4);
    std::cout << "multiply(6) = " << product1 << " (uses default b = 2)\n";
    std::cout << "multiply(6, 4) = " << product2 << "\n";

    std::cout << makeGreeting() << "\n";
    std::cout << makeGreeting("Alice") << "\n";

    int a = 10;
    int b = 20;
    std::cout << "Before swap: a = " << a << ", b = " << b << "\n";
    swapValues(a, b);
    std::cout << "After swap:  a = " << a << ", b = " << b << "\n";

    int value = 5;
    std::cout << "factorial(" << value << ") = " << factorial(value) << "\n";

    // Inline lambda function example
    auto divide = [](double x, double y) {
        if (y == 0) {
            std::cerr << "Error: division by zero\n";
            return 0.0;
        }
        return x / y;
    };
    std::cout << "divide(9.0, 3.0) = " << divide(9.0, 3.0) << "\n";

    return 0;
}

int add(int a, int b) {
    return a + b;
}

int multiply(int a, int b) {
    return a * b;
}

std::string makeGreeting() {
    return "Hello!";
}

std::string makeGreeting(const std::string &name) {
    return "Hello, " + name + "!";
}

void swapValues(int &x, int &y) {
    int temp = x;
    x = y;
    y = temp;
}

int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
