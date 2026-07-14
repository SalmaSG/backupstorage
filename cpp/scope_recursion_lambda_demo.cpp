#include <iostream>
#include <functional>

// Global variable
int globalCounter = 0;

void demonstrateScope() {
    int localCounter = 5;
    std::cout << "Inside demonstrateScope():\n";
    std::cout << "  globalCounter = " << globalCounter << "\n";
    std::cout << "  localCounter = " << localCounter << "\n";

    {
        int blockCounter = 10; // block scope
        std::cout << "  blockCounter = " << blockCounter << "\n";
    }

    // blockCounter is not visible here
    std::cout << "  Leaving demonstrateScope()...\n\n";
}

int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main() {
    std::cout << "=== Scope, Recursion, and Lambda Demo ===\n\n";

    std::cout << "Global variable before function call: " << globalCounter << "\n";
    demonstrateScope();
    globalCounter += 3;
    std::cout << "Global variable after function call: " << globalCounter << "\n\n";

    int number = 6;
    std::cout << "factorial(" << number << ") = " << factorial(number) << "\n\n";

    auto printValue = [](int value) {
        std::cout << "Lambda received value: " << value << "\n";
    };

    auto addAndPrint = [number](int x) {
        int result = x + number;
        std::cout << "Lambda addAndPrint(" << x << ") = " << result << "\n";
    };

    printValue(42);
    addAndPrint(8);

    return 0;
}
