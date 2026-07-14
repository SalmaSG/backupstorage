#include<stdio.h>
int main(){

    int a = 10;
    char arr[] = "Hello"; // Array of characters (string)

    int *ptr = &a; // Pointer to the variable 'a'
    char *ptr2 = arr; // Pointer to the first element of the array

    for(int i = 0; i < 5; i++) {
        printf("Value at arr[%d]: %c\n", i, *(ptr2 + i)); // Accessing array elements using pointer arithmetic
    }
}