#include <stdio.h>

int main()
{
    int arr[] = {45, 12, 89, 34, 21};
    int n = 5;
    int i, j, temp;
    int comparisons = 0;

    // Bubble Sort
    for(i = 0; i < n - 1; i++)
    {
        for(j = 0; j < n - i - 1; j++)
        {
            comparisons++;

            if(arr[j] > arr[j + 1])
            {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    printf("Sorted Array:\n");

    for(i = 0; i < n; i++)
    {
        printf("%d ", arr[i]);
    }

    printf("\n\nTotal Comparisons = %d", comparisons);

    return 0;
}
