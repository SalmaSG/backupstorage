#include <stdio.h>

int main()
{
    int arr[] = {5, 4, 3, 2, 1};
    int n = 5;
    int i, j, temp;

    printf("Original Array:\n");
    for(i = 0; i < n; i++)
    {
        printf("%d ", arr[i]);
    }

    printf("\n");

    // Bubble Sort
    for(i = 0; i < n - 1; i++)
    {
        for(j = 0; j < n - i - 1; j++)
        {
            if(arr[j] > arr[j + 1])
            {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }

        printf("\nPass %d:\n", i + 1);

        for(j = 0; j < n; j++)
        {
            printf("%d ", arr[j]);
        }
    }

    return 0;
}