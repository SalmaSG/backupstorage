#include <stdio.h>

// Global variable: accessible from any function in this file.
// It has program lifetime and file scope.
int globalCounter = 0;

// Another global variable used to demonstrate file scope.
int globalLimit = 5;

// Function that uses a local variable and modifies the global variable.
void incrementCounter(void) {
    // Local variable: only exists while this function runs.
    // It is not visible outside incrementCounter().
    int localIncrement = 1;

    printf("Inside incrementCounter():\n");
    printf("  localIncrement = %d\n", localIncrement);
    printf("  globalCounter before = %d\n", globalCounter);

    globalCounter += localIncrement;

    printf("  globalCounter after = %d\n\n", globalCounter);
}

// Helper function to return the global counter value.
int getGlobalCounter(void) {
    return globalCounter;
}

// Function that declares its own local variable with the same name as a global one.
// This demonstrates how local scope can shadow a global variable.
void shadowExample(void) {
    int globalCounter = 100; // This local variable shadows the global variable.

    printf("Inside shadowExample():\n");
    printf("  local globalCounter = %d\n", globalCounter);
    printf("  actual globalCounter = %d\n\n", getGlobalCounter());
}

int main(void) {
    printf("Global vs Local Scope Example\n");
    printf("-------------------------------\n\n");

    printf("Initial globalCounter = %d\n", globalCounter);
    printf("globalLimit = %d\n\n", globalLimit);

    incrementCounter();
    incrementCounter();

    printf("After two calls, globalCounter = %d\n\n", globalCounter);

    // Local variable in main()
    int mainLocal = 42;
    printf("main() local variable mainLocal = %d\n\n", mainLocal);

    // Call shadowExample() to demonstrate variable shadowing.
    shadowExample();

    printf("Final globalCounter = %d\n", globalCounter);
    printf("main() cannot access mainLocal outside main() because it is local to main()\n");

    return 0;
}
