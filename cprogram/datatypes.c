#include <stdio.h>

int main(void)
{
    int a = 12;
    int b = 5;

    int sum = a + b;
    int diff = a - b;
    int prod = a * b;
    int quot = a / b;
    int rem = a % b;

    printf("a = %d, b = %d\n", a, b);
    printf("Addition: %d + %d = %d\n", a, b, sum);
    printf("Subtraction: %d - %d = %d\n", a, b, diff);
    printf("Multiplication: %d * %d = %d\n", a, b, prod);
    printf("Division: %d / %d = %d\n", a, b, quot);
    printf("Modulus: %d %% %d = %d\n", a, b, rem);

    return 0;
}