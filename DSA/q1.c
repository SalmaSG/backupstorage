// Algorithm: Insertion Sort
// Start.
// Read 10 integers into an array A.
// Set i = 1.
// Repeat while i < 10:
// Store A[i] in key.
// Set j = i - 1.
// While j >= 0 and A[j] > key:
// Move A[j] to A[j + 1].
// Decrement j by 1.
// Insert key at position A[j + 1].
// Increment i by 1.
// Display the sorted array.
// Stop.

#include <stdio.h>

int main()
{
    int a[10], i, j, key;

    printf("Enter 10 integers:\n");
    for(i = 0; i < 10; i++)
    {
        scanf("%d", &a[i]);
    }

    // Insertion Sort
    for(i = 1; i < 10; i++)
    {
        key = a[i];
        j = i - 1;

        while(j >= 0 && a[j] > key)
        {
            a[j + 1] = a[j];
            j--;
        }

        a[j + 1] = key;
    }

    printf("\nSorted array in ascending order:\n");
    for(i = 0; i < 10; i++)
    {
        printf("%d ", a[i]);
    }

    return 0;
}