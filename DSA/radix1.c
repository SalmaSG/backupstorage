#include <stdio.h>
#include <stdlib.h>
//explain the code line by lineSure! Let's go through the code line by line and explain what each part does.

#define SIZE 8
// This line defines a constant SIZE with a value of 8. It is used to specify the size of the array that will be sorted.
void radix_sort(int arr[], int size) {
    // This line defines a function called radix_sort that takes an array of integers (arr) and its size (size) as parameters. The function implements the Radix Sort algorithm to sort the array.
    int max_val = arr[0];
    for(int i = 1; i < size; i++) {
        if(arr[i] > max_val) {
            max_val = arr[i];
        }
    }

    int exp = 1;
    int *radix_array[10];
    for(int i = 0; i < 10; i++) {
        radix_array[i] = (int *)malloc(sizeof(int) * size);
    }
    int counts[10] = {0};

    while (max_val / exp > 0) {
        for(int i = 0; i < size; i++) {
            int radix_index = (arr[i] / exp) % 10;
            radix_array[radix_index][counts[radix_index]] = arr[i];
            counts[radix_index]++;
        }

        int pos = 0;
        for(int i = 0; i < 10; i++) {
            for(int j = 0; j < counts[i]; j++) {
                arr[pos] = radix_array[i][j];
                pos++;
            }
            counts[i] = 0;
        }

        exp *= 10;
    }

    for(int i = 0; i < 10; i++) {
        free(radix_array[i]);
    }
}

int main() {
    int arr[SIZE] = {170, 45, 75, 90, 802, 24, 2, 66};
    printf("Original array: ");
    for(int i = 0; i < SIZE; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    radix_sort(arr, SIZE);

    printf("Sorted array: ");
    for(int i = 0; i < SIZE; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    return 0;
}

//C