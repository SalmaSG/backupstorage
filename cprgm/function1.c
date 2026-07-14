#include<stdio.h>
int add (int a, int b)
{
    char op = '-';
    switch (op)
    {
    case '+':
        return a + b;
        break;
    case '-':
        return a - b;
        break;
    case '*':
        return a * b;
        break;
    default:
        break;
    }
    
}
void swap (int *a, int *b)
{
    int temp;
    temp = *a;
    *a = *b;
    *b = temp;
    printf("Inside swap function: a = %d, b = %d\n", *a, *b);

}

int main ()
{
    int x = 10, y = 20;
    printf("Before swapping: x = %d, y = %d\n", x, y);
    swap(&x, &y); //pass by reference
    int result=add(x, y);
    printf ("Result of substraction: %d\n", result);
    printf("After swapping: x = %d, y = %d\n", x, y);
    return 0;
}