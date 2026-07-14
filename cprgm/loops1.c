// (b)	1, 2, 4, 7, 11 Write the programs in C to display the first ten terms of the following series: 
#include <stdio.h>
int main()
{
    int i, n = 10;
    int sum = 0;

    printf("Series of numbers using for loop:\n");
    for (i = 1; i <= n; i++)
    {
        sum += (i - 1);
        printf("%d ", sum + 1);
    }

    return 0;
}